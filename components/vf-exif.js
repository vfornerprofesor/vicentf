// vf-exif: visor de metadades EXIF d'una foto JPG, i (amb l'atribut
// `clean`) eina «Neteja la foto» que en genera una còpia sense metadades.
// TOT passa dins del navegador: la foto no es puja a cap servidor.
//
//   <vf-exif sample="assets/.../bruno_al_parc.jpg" clean></vf-exif>
//
// Atributs: sample (foto d'exemple: afig un botó per a descarregar-la i un
// altre per a obrir-la directament en el visor), clean (mostra l'eina de
// neteja), styles, classes.
class VFExif extends VFElement {

    render() {
        const sample = this.getAttribute('sample');
        const withClean = this.hasAttribute('clean');

        const box = document.createElement('div');
        box.classList.add('vf-exif');

        const head = document.createElement('div');
        head.classList.add('vf-exif-head');
        head.innerHTML = '<i class="fas fa-search-location" aria-hidden="true"></i> <span>Visor de metadades</span>'
            + '<small><i class="fas fa-lock" aria-hidden="true"></i> La foto no ix del teu ordinador</small>';
        box.appendChild(head);

        const controls = document.createElement('div');
        controls.classList.add('vf-exif-controls');

        const fileLabel = document.createElement('label');
        fileLabel.classList.add('btn', 'btn-primary', 'btn-short', 'vf-exif-file');
        fileLabel.innerHTML = '<i class="fas fa-folder-open" aria-hidden="true"></i> Tria una foto';
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/jpeg,image/*';
        input.classList.add('vf-exif-input');
        fileLabel.appendChild(input);
        controls.appendChild(fileLabel);

        if (sample) {
            const dl = document.createElement('a');
            dl.classList.add('btn', 'btn-primary', 'btn-primary-inverse', 'btn-short');
            dl.href = sample;
            dl.setAttribute('download', '');
            dl.innerHTML = '<i class="fas fa-download" aria-hidden="true"></i> Descarrega la foto';
            controls.appendChild(dl);

            const direct = document.createElement('button');
            direct.type = 'button';
            direct.classList.add('btn', 'btn-primary', 'btn-primary-inverse', 'btn-short');
            direct.innerHTML = '<i class="fas fa-bolt" aria-hidden="true"></i> Obri-la directament';
            direct.addEventListener('click', () => {
                fetch(sample)
                    .then((r) => {
                        if (!r.ok) {
                            throw new Error(r.status);
                        }
                        return r.blob();
                    })
                    .then((b) => this.load(b, sample.split('/').pop()))
                    .catch(() => this.showError('No s\'ha pogut obrir la foto d\'exemple.'));
            });
            controls.appendChild(direct);
        }
        box.appendChild(controls);

        // Arrossegar i deixar anar damunt del visor.
        box.addEventListener('dragover', (e) => {
            e.preventDefault();
            box.classList.add('vf-exif-drag');
        });
        box.addEventListener('dragleave', () => box.classList.remove('vf-exif-drag'));
        box.addEventListener('drop', (e) => {
            e.preventDefault();
            box.classList.remove('vf-exif-drag');
            if (e.dataTransfer.files[0]) {
                this.load(e.dataTransfer.files[0], e.dataTransfer.files[0].name);
            }
        });

        input.addEventListener('change', () => {
            if (input.files[0]) {
                this.load(input.files[0], input.files[0].name);
            }
            input.value = '';
        });

        this.result = document.createElement('div');
        this.result.classList.add('vf-exif-result');
        this.result.setAttribute('aria-live', 'polite');
        this.result.innerHTML = '<p class="vf-exif-hint">Tria una foto JPG (o arrossega-la ací) i mira què diu sense que ningú ho sàpia.</p>';
        box.appendChild(this.result);

        if (withClean) {
            this.cleanBox = document.createElement('div');
            this.cleanBox.classList.add('vf-exif-clean');
            this.cleanBox.hidden = true;
            box.appendChild(this.cleanBox);
        }

        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
    }

    showError(msg) {
        this.result.innerHTML = '';
        const p = document.createElement('p');
        p.classList.add('vf-exif-error');
        p.innerHTML = '<i class="fas fa-exclamation-triangle" aria-hidden="true"></i> ';
        p.appendChild(document.createTextNode(msg));
        this.result.appendChild(p);
    }

    load(blob, name, isClean) {
        blob.arrayBuffer().then((buf) => {
            let tags = null;
            let unsupported = false;
            try {
                tags = VFExif.parse(new DataView(buf));
            } catch (e) {
                unsupported = true;
            }
            this.show(blob, name, tags, unsupported, isClean);
        });
    }

    show(blob, name, tags, unsupported, isClean) {
        const url = URL.createObjectURL(blob);
        this.result.innerHTML = '';

        const wrap = document.createElement('div');
        wrap.classList.add('vf-exif-grid');

        const img = document.createElement('img');
        img.src = url;
        img.alt = 'Foto oberta en el visor: ' + name;
        img.classList.add('vf-exif-thumb');
        wrap.appendChild(img);

        const data = document.createElement('div');
        const fname = document.createElement('p');
        fname.classList.add('vf-exif-name');
        fname.innerHTML = '<i class="far fa-file-image" aria-hidden="true"></i> ';
        fname.appendChild(document.createTextNode(name));
        data.appendChild(fname);

        const rows = tags ? VFExif.rows(tags) : [];
        if (rows.length === 0) {
            const ok = document.createElement('p');
            ok.classList.add('vf-exif-empty');
            ok.innerHTML = unsupported
                ? '<i class="fas fa-question-circle" aria-hidden="true"></i> Aquest visor només llig fotos JPG. Prova amb una foto .jpg.'
                : '<i class="fas fa-shield-alt" aria-hidden="true"></i> <strong>Aquesta foto no porta metadades. Bona feina!</strong>';
            data.appendChild(ok);
        } else {
            const table = document.createElement('table');
            table.classList.add('vf-exif-table');
            rows.forEach((r) => {
                const tr = document.createElement('tr');
                const th = document.createElement('th');
                th.innerHTML = '<i class="fas ' + r.icon + '" aria-hidden="true"></i> ';
                th.appendChild(document.createTextNode(r.label));
                const td = document.createElement('td');
                td.textContent = r.value;
                if (r.map) {
                    const a = document.createElement('a');
                    a.href = r.map;
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                    a.classList.add('btn', 'btn-primary', 'btn-short', 'vf-exif-map');
                    a.innerHTML = '<i class="fas fa-map-marked-alt" aria-hidden="true"></i> Obri en el mapa';
                    td.appendChild(document.createElement('br'));
                    td.appendChild(a);
                }
                tr.append(th, td);
                table.appendChild(tr);
            });
            data.appendChild(table);
            const warn = document.createElement('p');
            warn.classList.add('vf-exif-warn');
            warn.innerHTML = '<i class="fas fa-eye" aria-hidden="true"></i> Tot açò viatja amagat dins de la foto si l\'envies o la penges tal com està.';
            data.appendChild(warn);
        }
        wrap.appendChild(data);
        this.result.appendChild(wrap);

        if (this.cleanBox) {
            this.renderClean(img, name, rows.length > 0 && !isClean);
        }
    }

    renderClean(img, name, hasMeta) {
        this.cleanBox.innerHTML = '';
        this.cleanBox.hidden = !hasMeta;
        if (!hasMeta) {
            return;
        }
        const p = document.createElement('p');
        p.innerHTML = '<i class="fas fa-broom" aria-hidden="true"></i> <strong>Neteja la foto</strong>: fes-ne una còpia sense metadades (es crea en el teu navegador).';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.classList.add('btn', 'btn-primary', 'btn-short');
        btn.innerHTML = '<i class="fas fa-magic" aria-hidden="true"></i> Neteja la foto';
        btn.addEventListener('click', () => {
            const draw = () => {
                const canvas = document.createElement('canvas');
                canvas.width = img.naturalWidth;
                canvas.height = img.naturalHeight;
                canvas.getContext('2d').drawImage(img, 0, 0);
                canvas.toBlob((blob) => {
                    if (!blob) {
                        this.showError('No s\'ha pogut netejar la foto.');
                        return;
                    }
                    const cleanName = name.replace(/\.(jpe?g|png|webp)$/i, '') + '_neta.jpg';
                    const a = document.createElement('a');
                    a.href = URL.createObjectURL(blob);
                    a.download = cleanName;
                    a.classList.add('btn', 'btn-primary', 'btn-short');
                    a.innerHTML = '<i class="fas fa-download" aria-hidden="true"></i> Descarrega ' + cleanName;
                    // Comprovem la còpia amb el mateix visor: ha de dir que
                    // ja no porta metadades.
                    this.load(blob, cleanName, true);
                    this.cleanBox.hidden = false;
                    this.cleanBox.innerHTML = '<p><i class="fas fa-check-circle" aria-hidden="true"></i> Còpia neta creada i comprovada amb el visor (mira dalt). Descarrega-la:</p>';
                    this.cleanBox.appendChild(a);
                }, 'image/jpeg', 0.92);
            };
            if (img.complete) {
                draw();
            } else {
                img.addEventListener('load', draw, { once: true });
            }
        });
        this.cleanBox.append(p, btn);
    }

    // ---- Lectura de l'EXIF -------------------------------------------------
    static parse(view) {
        if (view.getUint16(0) !== 0xFFD8) {
            throw new Error('no-jpeg');
        }
        let offset = 2;
        while (offset + 4 < view.byteLength) {
            if (view.getUint8(offset) !== 0xFF) {
                return null;
            }
            const marker = view.getUint8(offset + 1);
            const size = view.getUint16(offset + 2);
            // APP1 amb capçalera «Exif\0\0»
            if (marker === 0xE1 && view.getUint32(offset + 4) === 0x45786966 && view.getUint16(offset + 8) === 0) {
                return VFExif.readTiff(view, offset + 10);
            }
            if (marker === 0xDA) {
                return null;
            }
            offset += 2 + size;
        }
        return null;
    }

    static readTiff(view, start) {
        const little = view.getUint16(start) === 0x4949;
        const u16 = (o) => view.getUint16(start + o, little);
        const u32 = (o) => view.getUint32(start + o, little);
        const tags = {};
        const readIfd = (ifdOffset, names) => {
            const count = u16(ifdOffset);
            for (let i = 0; i < count; i++) {
                const e = ifdOffset + 2 + i * 12;
                const tag = u16(e);
                const type = u16(e + 2);
                const num = u32(e + 4);
                const sizes = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };
                const total = (sizes[type] || 1) * num;
                const valOff = total > 4 ? u32(e + 8) : e + 8;
                const name = names[tag];
                if (!name) {
                    continue;
                }
                if (type === 2) {
                    const bytes = new Uint8Array(view.buffer, view.byteOffset + start + valOff, num);
                    tags[name] = new TextDecoder('utf-8').decode(bytes).replace(/\0+$/, '').trim();
                } else if (type === 3) {
                    tags[name] = u16(valOff);
                } else if (type === 4) {
                    tags[name] = u32(valOff);
                } else if (type === 5) {
                    const vals = [];
                    for (let k = 0; k < num; k++) {
                        const den = u32(valOff + k * 8 + 4);
                        vals.push(den ? u32(valOff + k * 8) / den : 0);
                    }
                    tags[name] = vals;
                }
            }
        };
        const IFD0 = {
            0x010E: 'ImageDescription', 0x010F: 'Make', 0x0110: 'Model', 0x0131: 'Software',
            0x0132: 'DateTime', 0x013B: 'Artist', 0x8298: 'Copyright', 0x8769: 'ExifIFD', 0x8825: 'GPSIFD'
        };
        readIfd(u32(4), IFD0);
        if (tags.ExifIFD) {
            readIfd(tags.ExifIFD, { 0x9003: 'DateTimeOriginal' });
        }
        if (tags.GPSIFD) {
            readIfd(tags.GPSIFD, { 1: 'GPSLatitudeRef', 2: 'GPSLatitude', 3: 'GPSLongitudeRef', 4: 'GPSLongitude' });
        }
        return tags;
    }

    static rows(t) {
        const rows = [];
        if (t.Artist) {
            rows.push({ icon: 'fa-user', label: 'Autor/a', value: t.Artist });
        }
        const dt = t.DateTimeOriginal || t.DateTime;
        if (dt) {
            rows.push({ icon: 'fa-clock', label: 'Data i hora', value: VFExif.formatDate(dt) });
        }
        if (t.Make || t.Model) {
            const model = t.Model || '';
            const value = t.Make && model.toLowerCase().indexOf(t.Make.toLowerCase()) !== 0
                ? t.Make + ' ' + model : (model || t.Make);
            rows.push({ icon: 'fa-mobile-alt', label: 'Mòbil', value: value.trim() });
        }
        if (t.Software) {
            rows.push({ icon: 'fa-cog', label: 'Programa', value: t.Software });
        }
        if (t.ImageDescription) {
            rows.push({ icon: 'fa-comment-alt', label: 'Descripció', value: t.ImageDescription });
        }
        if (t.Copyright) {
            rows.push({ icon: 'fa-copyright', label: 'Drets', value: t.Copyright });
        }
        if (Array.isArray(t.GPSLatitude) && Array.isArray(t.GPSLongitude)) {
            const toDec = (a, ref, neg) => {
                const d = a[0] + (a[1] || 0) / 60 + (a[2] || 0) / 3600;
                return ref === neg ? -d : d;
            };
            const lat = toDec(t.GPSLatitude, t.GPSLatitudeRef, 'S');
            const lon = toDec(t.GPSLongitude, t.GPSLongitudeRef, 'W');
            const la = lat.toFixed(5);
            const lo = lon.toFixed(5);
            rows.push({
                icon: 'fa-map-marker-alt',
                label: 'Ubicació',
                value: 'Latitud ' + la + ' · Longitud ' + lo,
                map: 'https://www.openstreetmap.org/?mlat=' + la + '&mlon=' + lo + '#map=18/' + la + '/' + lo
            });
        }
        return rows;
    }

    static formatDate(s) {
        const m = /^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2})/.exec(s);
        if (!m) {
            return s;
        }
        const d = new Date(+m[1], +m[2] - 1, +m[3]);
        const days = ['diumenge', 'dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte'];
        return days[d.getDay()] + ' ' + m[3] + '/' + m[2] + '/' + m[1] + ', a les ' + m[4] + ':' + m[5];
    }

}

customElements.define('vf-exif', VFExif);
