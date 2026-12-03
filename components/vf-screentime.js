// vf-screentime: el registre de 5 dies convertit en gràfic. L'alumne escriu
// les hores de pantalla i com s'ha sentit (1-5), i es descarrega el gràfic
// en PNG. Les dades només es guarden en el navegador (localStorage).
//
//   <vf-screentime key="ds-pantalla"></vf-screentime>
class VFScreentime extends VFElement {

    render() {
        const KEY = 'vf-screentime-' + (this.getAttribute('key') || 'x');
        const DAYS = 5;
        let data = null;
        try {
            data = JSON.parse(localStorage.getItem(KEY));
        } catch (e) {
            data = null;
        }
        const blank = () => Array.from({ length: DAYS }, () => ({ h: '', m: '' }));
        if (!Array.isArray(data) || data.length !== DAYS) {
            data = blank();
        }

        const box = document.createElement('div');
        box.className = 'vf-classdata vf-screentime';
        let rows = '';
        for (let i = 0; i < DAYS; i++) {
            rows += '<tr><th scope="row">Dia ' + (i + 1) + '</th>' +
                '<td><input class="form-control vf-st-h" inputmode="decimal" aria-label="Hores de pantalla del dia ' + (i + 1) + '" placeholder="p. ex. 1,5"></td>' +
                '<td><select class="form-control vf-st-m" aria-label="Com em vaig sentir el dia ' + (i + 1) + '"><option value="">—</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></td></tr>';
        }
        box.innerHTML = '<table class="table table-bordered"><thead><tr><th>Dia</th><th>Hores de pantalla</th><th>Com em sent (1-5)</th></tr></thead><tbody>' + rows + '</tbody></table>' +
            '<p class="vf-st-msg" aria-live="polite"></p><canvas width="900" height="520" role="img"></canvas>' +
            '<p><button type="button" class="btn btn-primary btn-short vf-st-png"><i class="fas fa-download" aria-hidden="true"></i> Descarrega el gràfic</button> ' +
            '<button type="button" class="btn btn-primary btn-primary-inverse btn-short vf-st-clear"><i class="fas fa-trash-alt" aria-hidden="true"></i> Esborra les dades</button></p>';

        const hours = box.querySelectorAll('.vf-st-h');
        const moods = box.querySelectorAll('.vf-st-m');
        const msg = box.querySelector('.vf-st-msg');
        const canvas = box.querySelector('canvas');
        const png = box.querySelector('.vf-st-png');
        const num = (v) => {
            const n = Number(String(v).trim().replace(',', '.'));
            return String(v).trim() !== '' && n >= 0 && n <= 24 ? n : null;
        };
        const fmt = (v) => (Math.round(v * 10) / 10).toString().replace('.', ',');

        const draw = () => {
            const vals = data.map((d) => num(d.h));
            const ok = vals.filter((v) => v !== null);
            const bad = data.some((d) => String(d.h).trim() !== '' && num(d.h) === null);
            const mean = ok.length ? ok.reduce((a, b) => a + b, 0) / ok.length : 0;
            msg.textContent = bad ? 'Escriu les hores amb un número entre 0 i 24 (1 h 30 min = 1,5).'
                : ok.length ? 'Mitjana: ' + fmt(mean) + ' hores al dia (' + ok.length + ' dies).' : 'Escriu les teues hores i el gràfic apareixerà.';
            png.disabled = !ok.length;

            const c = canvas.getContext('2d');
            c.fillStyle = '#fff';
            c.fillRect(0, 0, 900, 520);
            c.textAlign = 'center';
            c.fillStyle = '#222';
            c.font = 'bold 28px sans-serif';
            c.fillText('El meu temps de pantalla', 450, 40);
            const top = Math.max(1, Math.ceil(Math.max(0, ...ok)));
            const x0 = 80, y0 = 420, H = 320, W = 780;
            c.font = '18px sans-serif';
            const step = Math.max(1, Math.ceil(top / 6));
            for (let v = 0; v <= top; v += step) {
                const y = y0 - H * v / top;
                c.fillStyle = '#ddd';
                c.fillRect(x0, y, W, 1);
                c.fillStyle = '#555';
                c.fillText(v + ' h', x0 - 32, y + 6);
            }
            vals.forEach((v, i) => {
                const cx = x0 + W * (i + 0.5) / DAYS;
                c.fillStyle = '#222';
                c.fillText('Dia ' + (i + 1), cx, y0 + 30);
                c.fillStyle = '#555';
                c.fillText('Ànim: ' + (data[i].m || '—'), cx, y0 + 58);
                if (v === null) {
                    return;
                }
                c.fillStyle = '#6d5fb3';
                c.fillRect(cx - 45, y0 - H * v / top, 90, H * v / top);
            });
            if (ok.length) {
                c.fillStyle = '#c0392b';
                c.fillRect(x0, y0 - H * mean / top, W, 3);
                c.fillText('Línia roja: mitjana (' + fmt(mean) + ' h)', 450, 510);
                // Xifres damunt de cada columna, per davant de la línia.
                vals.forEach((v, i) => {
                    if (v === null) {
                        return;
                    }
                    const cx = x0 + W * (i + 0.5) / DAYS, y = y0 - H * v / top;
                    c.fillStyle = '#fff';
                    c.fillRect(cx - 36, y - 28, 72, 24);
                    c.fillStyle = '#222';
                    c.fillText(fmt(v) + ' h', cx, y - 9);
                });
            }
            canvas.setAttribute('aria-label', 'Gràfic de columnes de les hores de pantalla. ' + msg.textContent);
        };

        const save = () => {
            try {
                localStorage.setItem(KEY, JSON.stringify(data));
            } catch (e) {
                // Sense emmagatzematge les dades duren fins que es tanca la pàgina.
            }
            draw();
        };
        const fill = () => data.forEach((d, i) => {
            hours[i].value = d.h;
            moods[i].value = d.m;
        });
        hours.forEach((el, i) => el.addEventListener('input', () => { data[i].h = el.value; save(); }));
        moods.forEach((el, i) => el.addEventListener('change', () => { data[i].m = el.value; save(); }));
        png.addEventListener('click', () => {
            const a = document.createElement('a');
            a.download = 'el-meu-temps-de-pantalla.png';
            a.href = canvas.toDataURL('image/png');
            a.click();
        });
        box.querySelector('.vf-st-clear').addEventListener('click', () => {
            vfConfirm('S\'esborraran les teues dades. Continuem?').then((si) => {
                if (si) {
                    data = blank();
                    fill();
                    save();
                }
            });
        });

        fill();
        draw();
        this.innerHTML = '';
        this.appendChild(box);
    }
}

customElements.define('vf-screentime', VFScreentime);
