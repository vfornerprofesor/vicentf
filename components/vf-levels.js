// vf-levels / vf-level: mapa de progrés d'una unitat com els nivells d'un
// videojoc. Cada nivell mostra quants segells (vf-stamp) s'han aconseguit
// en eixe nivell, llegint el mateix localStorage que vf-stamp.
//
//   <vf-levels>
//       <vf-level number="1" icon="fa-microscope" sessions="S1 · S2 · S3"
//                 stamps="ds-s1,ds-guardia-claus,ds-salvadispositius"
//                 link="unitats/ordinadors/digitalitzacio-saludable/1-dispositius-digitals.html">
//           Laboratori de dispositius
//       </vf-level>
//   </vf-levels>
//
// Atributs de vf-level: number, icon, sessions, stamps (claus de vf-stamp
// separades per comes), link, desc (frase curta), styles, classes. El text
// interior és el nom del nivell.
class VFLevels extends VFElement {
    render() {
        this.classList.add('vf-levels');
        processClasses(this, this.getAttribute('classes'));
        processStyles(this, this.getAttribute('styles'));
    }
}

class VFLevel extends VFElement {

    render() {
        const number = this.getAttribute('number') || '';
        const icon = this.getAttribute('icon') || 'fa-gamepad';
        const sessions = this.getAttribute('sessions') || '';
        const link = this.getAttribute('link');
        const desc = this.getAttribute('desc') || '';
        const stamps = (this.getAttribute('stamps') || '').split(',').map((s) => s.trim()).filter((s) => s);
        const name = this.textContent.trim();

        const card = document.createElement(link ? 'a' : 'div');
        card.classList.add('vf-level');
        if (link) {
            card.href = link;
        }

        const node = document.createElement('span');
        node.classList.add('vf-level-node');
        node.setAttribute('aria-hidden', 'true');
        node.innerHTML = '<i class="fas ' + icon + '"></i>';

        const body = document.createElement('span');
        body.classList.add('vf-level-body');
        const lab = document.createElement('span');
        lab.classList.add('vf-level-number');
        lab.textContent = 'Nivell ' + number;
        const t = document.createElement('span');
        t.classList.add('vf-level-name');
        t.textContent = name;
        body.append(lab, t);
        if (desc) {
            const d = document.createElement('span');
            d.classList.add('vf-level-desc');
            d.textContent = desc;
            body.appendChild(d);
        }
        if (sessions) {
            const s = document.createElement('span');
            s.classList.add('vf-level-sessions');
            s.textContent = sessions;
            body.appendChild(s);
        }

        const stars = document.createElement('span');
        stars.classList.add('vf-level-stars');
        body.appendChild(stars);

        const paint = () => {
            const data = vfAgenciaGet();
            const got = stamps.filter((k) => data[k]).length;
            removeAllChildren(stars);
            stamps.forEach((k) => {
                const st = document.createElement('i');
                st.classList.add(data[k] ? 'fas' : 'far', 'fa-star');
                st.setAttribute('aria-hidden', 'true');
                stars.appendChild(st);
            });
            if (stamps.length) {
                const txt = document.createElement('span');
                txt.classList.add('vf-level-count');
                txt.textContent = got + '/' + stamps.length;
                stars.appendChild(txt);
            }
            card.classList.toggle('vf-level-done', stamps.length > 0 && got === stamps.length);
            card.classList.toggle('vf-level-started', got > 0 && got < stamps.length);
        };
        document.addEventListener('vf-agencia-change', paint);
        paint();

        card.append(node, body);
        processClasses(card, this.getAttribute('classes'));
        processStyles(card, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(card);
    }

}

customElements.define('vf-levels', VFLevels);
customElements.define('vf-level', VFLevel);
