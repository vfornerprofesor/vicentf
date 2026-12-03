// vf-classdata: dades anònimes de la classe. S'introdueix una fitxa per
// alumne (hores de son, hores de pantalla, mòbil a l'habitació) i calcula les
// mitjanes i dibuixa gràfics de columnes i de sectors, descarregables en PNG.
//
//   <vf-classdata key="ds-dades"></vf-classdata>
//
// Atributs: key (nom per a desar les dades en el navegador), styles, classes.
class VFClassdata extends VFElement {

    render() {
        this.storeKey = 'vf-classdata-' + (this.getAttribute('key') || 'classe');
        try {
            this.rows = JSON.parse(localStorage.getItem(this.storeKey)) || [];
        } catch (e) {
            this.rows = [];
        }

        const box = document.createElement('div');
        box.classList.add('vf-classdata');
        box.innerHTML =
            '<form class="vf-cd-form" autocomplete="off" novalidate>' +
            '<label>Hores que va dormir anit<input name="son" class="form-control" inputmode="decimal" placeholder="8,5"></label>' +
            '<label>Hores de pantalla ahir fora de classe<input name="pantalla" class="form-control" inputmode="decimal" placeholder="3"></label>' +
            '<label>Dorm amb el mòbil a l\'habitació?<select name="mobil" class="form-control"><option>Sí</option><option>No</option><option>No en té</option></select></label>' +
            '<button type="submit" class="btn btn-primary">Afig la fitxa</button>' +
            '</form>' +
            '<p class="vf-cd-msg" aria-live="polite"></p>' +
            '<div class="vf-cd-stats"></div>' +
            '<div class="vf-cd-charts"></div>' +
            '<details class="vf-cd-list"><summary></summary><ol></ol></details>' +
            '<button type="button" class="btn btn-link vf-cd-clear">Esborra totes les dades</button>';

        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
        this.box = box;

        const form = box.querySelector('form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const num = (v) => (v.trim() === '' ? NaN : Number(v.trim().replace(',', '.')));
            const son = num(form.elements.son.value);
            const pantalla = num(form.elements.pantalla.value);
            const msg = box.querySelector('.vf-cd-msg');
            if (!(son >= 0 && son <= 24 && pantalla >= 0 && pantalla <= 24)) {
                msg.textContent = 'Escriu les dues quantitats d\'hores (entre 0 i 24).';
                return;
            }
            msg.textContent = '';
            this.rows.push({ son: son, pantalla: pantalla, mobil: form.elements.mobil.value });
            form.reset();
            form.elements.son.focus();
            this.refresh();
        });
        box.querySelector('.vf-cd-clear').addEventListener('click', () => {
            vfConfirm('S\'esborraran totes les fitxes. Continuem?').then((si) => {
                if (si) {
                    this.rows = [];
                    this.refresh();
                }
            });
        });
        this.refresh();
    }

    refresh() {
        try {
            localStorage.setItem(this.storeKey, JSON.stringify(this.rows));
        } catch (e) {
            // Sense emmagatzematge les dades duren fins que es tanca la pàgina.
        }
        const n = this.rows.length;
        const stats = this.box.querySelector('.vf-cd-stats');
        const charts = this.box.querySelector('.vf-cd-charts');
        const list = this.box.querySelector('.vf-cd-list');
        stats.innerHTML = '';
        charts.innerHTML = '';
        list.hidden = n === 0;
        this.box.querySelector('.vf-cd-clear').hidden = n === 0;
        if (!n) {
            stats.textContent = 'Encara no hi ha cap fitxa. Afig-ne i els gràfics apareixeran sols.';
            return;
        }

        const fmt = (v) => (Math.round(v * 10) / 10).toString().replace('.', ',');
        const mean = (k) => this.rows.reduce((s, r) => s + r[k], 0) / n;
        const son = fmt(mean('son'));
        const pantalla = fmt(mean('pantalla'));
        [['Fitxes', n], ['Mitjana de son', son + ' h'], ['Mitjana de pantalla', pantalla + ' h']].forEach((s) => {
            const d = document.createElement('div');
            d.innerHTML = '<strong>' + s[1] + '</strong><span>' + s[0] + '</span>';
            stats.appendChild(d);
        });

        const count = (key) => {
            const c = {};
            this.rows.forEach((r) => {
                const h = Math.round(r[key]);
                c[h] = (c[h] || 0) + 1;
            });
            return Object.keys(c).map(Number).sort((a, b) => a - b).map((h) => [h + ' h', c[h]]);
        };
        const mobil = ['Sí', 'No', 'No en té'].map((o) => [o, this.rows.filter((r) => r.mobil === o).length]);

        this.chart(charts, 'Hores de son (mitjana: ' + son + ' h)', count('son'), 'bars', 'son');
        this.chart(charts, 'Hores de pantalla (mitjana: ' + pantalla + ' h)', count('pantalla'), 'bars', 'pantalla');
        this.chart(charts, 'Mòbil a l\'habitació', mobil, 'pie', 'mobil');

        list.querySelector('summary').textContent = 'Veure o corregir les ' + n + ' fitxes';
        const ol = list.querySelector('ol');
        ol.innerHTML = '';
        this.rows.forEach((r, i) => {
            const li = document.createElement('li');
            li.textContent = 'Son ' + fmt(r.son) + ' h · Pantalla ' + fmt(r.pantalla) + ' h · Mòbil: ' + r.mobil + ' ';
            const del = document.createElement('button');
            del.type = 'button';
            del.className = 'btn btn-link';
            del.textContent = 'Esborra';
            del.addEventListener('click', () => {
                this.rows.splice(i, 1);
                this.refresh();
            });
            li.appendChild(del);
            ol.appendChild(li);
        });
    }

    chart(parent, title, data, type, name) {
        const css = getComputedStyle(document.documentElement);
        const v = (n) => css.getPropertyValue(n).trim();
        const colors = [v('--main-color'), v('--accent-color'), v('--accent-secondary')];
        const canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 420;
        canvas.setAttribute('role', 'img');
        canvas.setAttribute('aria-label', title + ': ' + data.map((d) => d[0] + ', ' + d[1]).join('; '));
        const c = canvas.getContext('2d');
        c.fillStyle = v('--white-color');
        c.fillRect(0, 0, 640, 420);
        c.fillStyle = v('--black-color');
        c.textAlign = 'center';
        c.font = 'bold 24px sans-serif';
        c.fillText(title, 320, 36);
        c.font = '18px sans-serif';
        const total = data.reduce((s, d) => s + d[1], 0);

        if (type === 'bars') {
            const max = Math.max.apply(null, data.map((d) => d[1]));
            const step = 580 / data.length;
            data.forEach((d, i) => {
                const h = 280 * d[1] / max;
                const x = 30 + i * step;
                c.fillStyle = colors[0];
                c.fillRect(x + step * 0.15, 370 - h, step * 0.7, h);
                c.fillStyle = v('--black-color');
                c.fillText(d[1], x + step / 2, 362 - h);
                c.fillText(d[0], x + step / 2, 394);
            });
            c.fillRect(30, 370, 580, 2);
        } else {
            let a = -Math.PI / 2;
            data.forEach((d, i) => {
                const b = a + 2 * Math.PI * d[1] / total;
                c.fillStyle = colors[i];
                if (d[1]) {
                    c.beginPath();
                    c.moveTo(210, 230);
                    c.arc(210, 230, 150, a, b);
                    c.fill();
                }
                a = b;
                c.fillRect(400, 170 + i * 46, 24, 24);
                c.fillStyle = v('--black-color');
                c.textAlign = 'left';
                c.fillText(d[0] + ': ' + d[1] + ' (' + Math.round(100 * d[1] / total) + ' %)', 434, 189 + i * 46);
            });
        }

        const fig = document.createElement('figure');
        const link = document.createElement('a');
        link.className = 'btn btn-primary btn-short';
        link.innerHTML = '<i class="fas fa-download" aria-hidden="true"></i> Descarrega el gràfic';
        link.href = canvas.toDataURL('image/png');
        link.download = 'grafic-' + name + '.png';
        fig.appendChild(canvas);
        fig.appendChild(link);
        parent.appendChild(fig);
    }

}

customElements.define('vf-classdata', VFClassdata);
