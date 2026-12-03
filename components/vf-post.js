// vf-post: publicació simulada de xarxa social (Píxel Notícies, perfils
// de l'Institut Píxel, fòrums...). Tot és fictici.
//
//   <vf-post author="Píxel Notícies" handle="@pixel_noticies"
//            avatar="assets/unitats/ordinadors/agencia-ciberagents/pixel-noticies.svg"
//            time="fa 2 h" likes="2.341" shares="518"
//            photo="Foto d'un pavelló buit amb una marca d'aigua d'un altre torneig"
//            comments="Sabia que era així!!|Ho passe al grup 😱">
//       Text de la publicació (*negreta*, [enllaç](url)...)
//   </vf-post>
//
// Atributs: author (obligatori), handle, avatar (imatge) o initials (si no
// hi ha imatge), time, likes, shares, photo (descripció d'una imatge que no
// existeix: es dibuixa un requadre amb la descripció), img (imatge real),
// video (vídeo curt sense so, amb img com a caràtula),
// location (etiqueta de lloc), comments (separats per «|»; «Nom: text» per
// a posar autor), network (nom de la xarxa simulada, p. ex. FotoNova),
// label (etiqueta curta a dalt, p. ex. «P2»), styles, classes.
class VFPost extends VFElement {

    render() {
        const author = this.getAttribute('author');
        if (!author) {
            console.warn('vf-post: falta el atributo "author"');
            return;
        }
        const html = processTextBoldAndLinks(this.innerHTML.trim());
        const get = (a) => this.getAttribute(a) || '';

        const card = document.createElement('article');
        card.classList.add('vf-post');

        if (get('label') || get('network')) {
            const top = document.createElement('div');
            top.classList.add('vf-post-top');
            if (get('label')) {
                const l = document.createElement('span');
                l.classList.add('vf-post-label');
                l.textContent = get('label');
                top.appendChild(l);
            }
            if (get('network')) {
                const n = document.createElement('span');
                n.classList.add('vf-post-network');
                n.textContent = get('network');
                top.appendChild(n);
            }
            card.appendChild(top);
        }

        const head = document.createElement('header');
        head.classList.add('vf-post-head');
        let av;
        if (get('avatar')) {
            av = document.createElement('img');
            av.src = get('avatar');
            av.alt = '';
        } else {
            av = document.createElement('span');
            av.textContent = get('initials') || author.charAt(0).toUpperCase();
            av.setAttribute('aria-hidden', 'true');
        }
        av.classList.add('vf-post-avatar');
        const who = document.createElement('div');
        const a = document.createElement('p');
        a.classList.add('vf-post-author');
        a.textContent = author;
        who.appendChild(a);
        const meta = [get('handle'), get('time')].filter((x) => x).join(' · ');
        if (meta) {
            const m = document.createElement('p');
            m.classList.add('vf-post-meta');
            m.textContent = meta;
            who.appendChild(m);
        }
        if (get('location')) {
            const loc = document.createElement('p');
            loc.classList.add('vf-post-location');
            loc.innerHTML = '<i class="fas fa-map-marker-alt" aria-hidden="true"></i> ';
            loc.appendChild(document.createTextNode(get('location')));
            who.appendChild(loc);
        }
        head.append(av, who);
        card.appendChild(head);

        if (html) {
            const body = document.createElement('div');
            body.classList.add('vf-post-body');
            body.innerHTML = html;
            card.appendChild(body);
        }

        if (get('video')) {
            // Vídeo curt en bucle i sempre sense so; «img» fa de caràtula.
            const v = document.createElement('video');
            v.muted = true;
            v.loop = true;
            v.autoplay = true;
            v.controls = true;
            v.setAttribute('muted', '');
            v.setAttribute('playsinline', '');
            v.setAttribute('aria-label', get('photo'));
            v.poster = get('img');
            v.src = get('video');
            v.classList.add('vf-post-img');
            card.appendChild(v);
        } else if (get('img')) {
            const im = document.createElement('img');
            im.src = get('img');
            im.alt = get('photo') || '';
            im.loading = 'lazy';
            im.classList.add('vf-post-img');
            // En tocar la foto s'amplia en una finestra emergent.
            const zoom = document.createElement('button');
            zoom.type = 'button';
            zoom.classList.add('vf-post-zoom');
            zoom.setAttribute('aria-label', 'Amplia la foto');
            zoom.appendChild(im);
            zoom.addEventListener('click', () => {
                const { d, body, button } = vfDialog(get('label') || author);
                d.classList.add('vf-modal-photo');
                body.appendChild(im.cloneNode());
                button('Tanca', '');
                d.addEventListener('close', () => d.remove());
                document.body.appendChild(d);
                d.showModal();
            });
            card.appendChild(zoom);
        } else if (get('photo')) {
            const ph = document.createElement('div');
            ph.classList.add('vf-post-photo');
            ph.innerHTML = '<i class="fas fa-camera" aria-hidden="true"></i>';
            const t = document.createElement('span');
            t.textContent = get('photo');
            ph.appendChild(t);
            card.appendChild(ph);
        }

        if (get('likes') || get('shares')) {
            const bar = document.createElement('div');
            bar.classList.add('vf-post-bar');
            if (get('likes')) {
                bar.insertAdjacentHTML('beforeend', '<span><i class="fas fa-heart" aria-hidden="true"></i> ' + VFPost.esc(get('likes')) + '</span>');
            }
            if (get('shares')) {
                bar.insertAdjacentHTML('beforeend', '<span><i class="fas fa-share" aria-hidden="true"></i> ' + VFPost.esc(get('shares')) + '</span>');
            }
            card.appendChild(bar);
        }

        if (get('comments')) {
            const list = document.createElement('ul');
            list.classList.add('vf-post-comments');
            get('comments').split('|').forEach((c) => {
                c = c.trim();
                if (!c) {
                    return;
                }
                const li = document.createElement('li');
                const m = /^([^:]{1,30}):\s(.*)$/.exec(c);
                if (m) {
                    const b = document.createElement('strong');
                    b.textContent = m[1] + ' ';
                    li.appendChild(b);
                    li.appendChild(document.createTextNode(m[2]));
                } else {
                    li.textContent = c;
                }
                list.appendChild(li);
            });
            card.appendChild(list);
        }

        processClasses(card, this.getAttribute('classes'));
        processStyles(card, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(card);
    }

    static esc(s) {
        const d = document.createElement('div');
        d.textContent = s;
        return d.innerHTML;
    }

}

customElements.define('vf-post', VFPost);
