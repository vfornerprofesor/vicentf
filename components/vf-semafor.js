// vf-semafor: «Semàfor de fonts» interactiu. Per a una font, l'alumne
// valora 5 aspectes (autor, data, fonts que cita, domini i to) en verd,
// groc o roig, i el semàfor li diu si se'n pot fiar.
//
//   <vf-semafor></vf-semafor>
//
// Regla: 4-5 verds, font fiable; 2-3 verds, fiable amb cautela; 0-1, no te'n
// fies. Atributs: styles, classes.
class VFSemafor extends VFElement {

    render() {
        const box = document.createElement('div');
        box.classList.add('vf-semafor');

        const head = document.createElement('div');
        head.classList.add('vf-semafor-head');
        head.innerHTML = '<span class="vf-semafor-lights" aria-hidden="true"><i></i><i></i><i></i></span> Semàfor de fonts';
        box.appendChild(head);

        const nameLabel = document.createElement('label');
        nameLabel.classList.add('vf-semafor-name');
        nameLabel.textContent = 'Font que valores (nom o adreça):';
        const name = document.createElement('input');
        name.type = 'text';
        name.classList.add('form-control');
        name.placeholder = 'p. ex. web del fabricant del mòbil';
        nameLabel.appendChild(name);
        box.appendChild(nameLabel);

        const choices = {};
        const table = document.createElement('div');
        table.classList.add('vf-semafor-rows');
        VFSemafor.ASPECTS.forEach((a, idx) => {
            const row = document.createElement('div');
            row.classList.add('vf-semafor-row');
            const q = document.createElement('p');
            q.classList.add('vf-semafor-q');
            q.innerHTML = '<i class="fas ' + a.icon + '" aria-hidden="true"></i> <strong>' + a.name + '</strong> · ' + a.q;
            row.appendChild(q);
            const opts = document.createElement('div');
            opts.classList.add('vf-semafor-opts');
            opts.setAttribute('role', 'radiogroup');
            opts.setAttribute('aria-label', a.name);
            ['verd', 'groc', 'roig'].forEach((c, k) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.classList.add('vf-semafor-opt', 'vf-semafor-' + c);
                b.setAttribute('role', 'radio');
                b.setAttribute('aria-checked', 'false');
                const icons = ['fa-check', 'fa-question', 'fa-times'];
                b.innerHTML = '<i class="fas ' + icons[k] + '" aria-hidden="true"></i> ' + a.opts[k];
                b.addEventListener('click', () => {
                    choices[idx] = c;
                    opts.querySelectorAll('button').forEach((x) => {
                        x.classList.toggle('vf-semafor-on', x === b);
                        x.setAttribute('aria-checked', x === b ? 'true' : 'false');
                    });
                    paint();
                });
                opts.appendChild(b);
            });
            row.appendChild(opts);
            table.appendChild(row);
        });
        box.appendChild(table);

        const result = document.createElement('div');
        result.classList.add('vf-semafor-result');
        result.setAttribute('aria-live', 'polite');
        box.appendChild(result);

        const reset = document.createElement('button');
        reset.type = 'button';
        reset.classList.add('btn', 'btn-primary', 'btn-primary-inverse', 'btn-short');
        reset.innerHTML = '<i class="fas fa-redo" aria-hidden="true"></i> Valora una altra font';
        reset.addEventListener('click', () => {
            Object.keys(choices).forEach((k) => delete choices[k]);
            name.value = '';
            box.querySelectorAll('.vf-semafor-opt').forEach((x) => {
                x.classList.remove('vf-semafor-on');
                x.setAttribute('aria-checked', 'false');
            });
            paint();
        });
        box.appendChild(reset);

        const paint = () => {
            const vals = Object.keys(choices).map((k) => choices[k]);
            const verds = vals.filter((v) => v === 'verd').length;
            const missing = VFSemafor.ASPECTS.length - vals.length;
            result.className = 'vf-semafor-result';
            if (vals.length === 0) {
                result.innerHTML = 'Valora els 5 aspectes per a encendre el semàfor.';
                return;
            }
            let txt = '<strong>' + verds + ' verds</strong> de 5. ';
            if (missing > 0) {
                txt += 'Et falten ' + missing + ' aspectes per valorar.';
            } else if (verds >= 4) {
                result.classList.add('vf-semafor-res-verd');
                txt = '<i class="fas fa-check-circle" aria-hidden="true"></i> ' + txt + '<strong>Font fiable.</strong> Igualment, contrasta-la amb altres fonts.';
            } else if (verds >= 2) {
                result.classList.add('vf-semafor-res-groc');
                txt = '<i class="fas fa-exclamation-circle" aria-hidden="true"></i> ' + txt + '<strong>Fiable amb cautela.</strong> Busca què diuen altres fonts.';
            } else {
                result.classList.add('vf-semafor-res-roig');
                txt = '<i class="fas fa-times-circle" aria-hidden="true"></i> ' + txt + '<strong>No te\'n fies.</strong> Busca una font millor.';
            }
            result.innerHTML = txt;
        };
        paint();

        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
    }

}

VFSemafor.ASPECTS = [
    { name: 'Autor', icon: 'fa-user-tie', q: 'Qui ho signa? Té nom i en sap del tema?', opts: ['Expert identificable', 'Signa, però no sé qui és', 'Anònim o àlies'] },
    { name: 'Data', icon: 'fa-calendar-alt', q: 'Quan es va publicar? Està al dia?', opts: ['Recent o encara vàlida', 'Antiga, però el tema canvia poc', 'Sense data o desfasada'] },
    { name: 'Fonts que cita', icon: 'fa-link', q: 'D\'on trau les dades?', opts: ['Cita fonts que puc consultar', '«Diuen els experts»', 'No cita res'] },
    { name: 'Domini', icon: 'fa-globe', q: 'De qui és la web?', opts: ['Organisme, universitat, mitjà o fabricant', 'Blog, fòrum o botiga', 'Web estranya o plena d\'anuncis'] },
    { name: 'To', icon: 'fa-comment-dots', q: 'Com ho explica?', opts: ['Neutre, amb dades', 'Una mica persuasiu', 'Alarmista: «comparteix ja!»'] }
];

customElements.define('vf-semafor', VFSemafor);
