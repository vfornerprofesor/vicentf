// vf-stamp: segell (o casella de missió) de l'Agència de Ciberagents.
//
//   <vf-stamp key="ds-guardia-claus" icon="fa-key" session="S2"
//             condition="Crea una contrasenya forta i la recorda al final de la classe.">
//       Guardià de claus
//   </vf-stamp>
//
//   <vf-stamp key="ds-s1" kind="missio" session="S1">Missió complida</vf-stamp>
//
// L'alumne el marca quan el professorat li l'ha donat; es guarda en el
// localStorage del navegador (vfAgenciaSet, scripts/utils.js) i el lligen
// també vf-levels i el carnet digital. Atributs: key (obligatori, únic en
// tot el lloc: prefixa'l amb la unitat, p. ex. «ds-»), icon (FontAwesome),
// session, condition, kind («segell» per defecte o «missio»), styles,
// classes.
class VFStamp extends VFElement {

    render() {
        const key = this.getAttribute('key');
        if (!key) {
            console.warn('vf-stamp: falta el atributo "key"');
            return;
        }
        const kind = this.getAttribute('kind') === 'missio' ? 'missio' : 'segell';
        const icon = this.getAttribute('icon') || (kind === 'missio' ? 'fa-check' : 'fa-certificate');
        const session = this.getAttribute('session') || '';
        const condition = this.getAttribute('condition') || '';
        const name = this.textContent.trim() || (kind === 'missio' ? 'Missió complida' : 'Segell');

        const box = document.createElement('div');
        box.classList.add('vf-stamp', 'vf-stamp-' + kind);

        const badge = document.createElement('div');
        badge.classList.add('vf-stamp-badge');
        badge.setAttribute('aria-hidden', 'true');
        badge.innerHTML = '<i class="fas ' + icon + '"></i>';

        const info = document.createElement('div');
        info.classList.add('vf-stamp-info');
        const label = document.createElement('p');
        label.classList.add('vf-stamp-label');
        label.textContent = (kind === 'missio' ? 'Casella de missió' : 'Segell') + (session ? ' · ' + session : '');
        const title = document.createElement('p');
        title.classList.add('vf-stamp-name');
        title.textContent = name;
        info.append(label, title);
        if (condition) {
            const c = document.createElement('p');
            c.classList.add('vf-stamp-condition');
            c.innerHTML = processTextBoldAndLinks(condition);
            info.appendChild(c);
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.classList.add('btn', 'btn-short', 'vf-stamp-btn');
        info.appendChild(btn);

        const paint = () => {
            const got = !!vfAgenciaGet()[key];
            box.classList.toggle('vf-stamp-got', got);
            btn.setAttribute('aria-pressed', got ? 'true' : 'false');
            btn.innerHTML = got
                ? '<i class="fas fa-check-circle" aria-hidden="true"></i> Aconseguit! (desmarca)'
                : '<i class="far fa-circle" aria-hidden="true"></i> El professorat me l\'ha donat';
        };
        btn.addEventListener('click', () => {
            const got = !!vfAgenciaGet()[key];
            vfAgenciaSet(key, !got);
            if (!got) {
                box.classList.add('vf-stamp-pop');
                setTimeout(() => box.classList.remove('vf-stamp-pop'), 700);
            }
        });
        document.addEventListener('vf-agencia-change', paint);
        paint();

        box.append(badge, info);
        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(box);
    }

}

customElements.define('vf-stamp', VFStamp);
