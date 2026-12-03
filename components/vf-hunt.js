// vf-hunt: «caça de dades». Una sèrie d'elements clicables; l'alumne ha de
// trobar els bons (atribut `ok`). Els bons s'il·luminen amb una explicació;
// els altres fan un «no» suau. Quan els troba tots, missatge final.
//
//   <vf-hunt title="Troba les 4 dades de la radiografia" done="Radiografia completa!">
//       <vf-item>Color: blau nit</vf-item>
//       <vf-item ok explain="El cervell del mòbil">Processador: vuit nuclis a 2,4 GHz</vf-item>
//   </vf-hunt>
//
// vf-item NO és un component (només marcatge). Atributs de vf-hunt: title,
// done (missatge final), styles, classes. De vf-item: ok, explain (text
// que apareix en trobar-lo), no (text que apareix si no ho és).
class VFHunt extends VFElement {

    render() {
        const items = Array.from(this.querySelectorAll('vf-item'));
        if (!items.length) {
            console.warn('vf-hunt: no hi ha cap <vf-item>');
            return;
        }
        const title = this.getAttribute('title') || 'Troba les dades';
        this.removeAttribute('title');
        const done = this.getAttribute('done') || 'Les has trobat totes!';
        const total = items.filter((i) => i.hasAttribute('ok')).length;
        let found = 0;

        const box = document.createElement('div');
        box.classList.add('vf-hunt');
        const head = document.createElement('div');
        head.classList.add('vf-hunt-head');
        const t = document.createElement('span');
        t.innerHTML = '<i class="fas fa-search" aria-hidden="true"></i> ';
        t.appendChild(document.createTextNode(title));
        const count = document.createElement('span');
        count.classList.add('vf-hunt-count');
        head.append(t, count);
        box.appendChild(head);

        const grid = document.createElement('div');
        grid.classList.add('vf-hunt-items');
        const msg = document.createElement('p');
        msg.classList.add('vf-hunt-msg');
        msg.setAttribute('aria-live', 'polite');

        const paint = () => {
            count.textContent = found + ' / ' + total;
        };

        items.forEach((it) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.classList.add('vf-hunt-item');
            b.innerHTML = processTextBoldAndLinks(it.innerHTML.trim());
            const ok = it.hasAttribute('ok');
            b.addEventListener('click', () => {
                if (ok) {
                    if (b.classList.contains('vf-hunt-found')) {
                        return;
                    }
                    b.classList.add('vf-hunt-found');
                    b.insertAdjacentHTML('afterbegin', '<i class="fas fa-check-circle" aria-hidden="true"></i> ');
                    b.setAttribute('aria-pressed', 'true');
                    found++;
                    paint();
                    msg.textContent = it.getAttribute('explain') || 'Molt bé!';
                    if (found === total) {
                        box.classList.add('vf-hunt-done');
                        msg.innerHTML = '<i class="fas fa-trophy" aria-hidden="true"></i> ' + processTextBoldAndLinks(done);
                    }
                } else {
                    b.classList.remove('vf-hunt-no');
                    void b.offsetWidth;
                    b.classList.add('vf-hunt-no');
                    msg.textContent = it.getAttribute('no') || 'Aquesta no és. Busca una altra!';
                }
            });
            grid.appendChild(b);
        });
        box.append(grid, msg);
        paint();

        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
    }

}

customElements.define('vf-hunt', VFHunt);
