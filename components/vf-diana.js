// vf-diana: diana d'autoavaluació. Cada eix es puntua de 1 a 4 i es dibuixa
// un gràfic de radar en SVG. Formativa: no es guarda enlloc.
//
//   <vf-diana axes="Participe|Cuide el que publique|Contraste el que llig|Respecte en línia"></vf-diana>
//
// Atributs: axes (obligatori, separats per «|»), max (per defecte 4),
// styles, classes.
class VFDiana extends VFElement {

    render() {
        const axes = (this.getAttribute('axes') || '').split('|').map((a) => a.trim()).filter((a) => a);
        if (axes.length < 3) {
            console.warn('vf-diana: l\'atribut "axes" necessita almenys 3 eixos');
            return;
        }
        const max = parseInt(this.getAttribute('max'), 10) || 4;
        const values = axes.map(() => 0);

        const box = document.createElement('div');
        box.classList.add('vf-diana');

        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '-130 -130 260 260');
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', 'Diana d\'autoavaluació');
        svg.classList.add('vf-diana-svg');
        const R = 90;
        const pt = (i, r) => {
            const ang = -Math.PI / 2 + i * 2 * Math.PI / axes.length;
            return [Math.cos(ang) * r, Math.sin(ang) * r];
        };
        for (let ring = 1; ring <= max; ring++) {
            const c = document.createElementNS(ns, 'polygon');
            c.setAttribute('points', axes.map((a, i) => pt(i, R * ring / max).join(',')).join(' '));
            c.classList.add('vf-diana-ring');
            svg.appendChild(c);
        }
        axes.forEach((a, i) => {
            const l = document.createElementNS(ns, 'line');
            const p = pt(i, R);
            l.setAttribute('x1', 0);
            l.setAttribute('y1', 0);
            l.setAttribute('x2', p[0]);
            l.setAttribute('y2', p[1]);
            l.classList.add('vf-diana-axis');
            svg.appendChild(l);
            const tx = document.createElementNS(ns, 'text');
            const q = pt(i, R + 22);
            tx.setAttribute('x', q[0]);
            tx.setAttribute('y', q[1]);
            tx.setAttribute('text-anchor', Math.abs(q[0]) < 5 ? 'middle' : (q[0] > 0 ? 'start' : 'end'));
            tx.setAttribute('dominant-baseline', 'middle');
            tx.classList.add('vf-diana-text');
            tx.textContent = (i + 1);
            svg.appendChild(tx);
        });
        const shape = document.createElementNS(ns, 'polygon');
        shape.classList.add('vf-diana-shape');
        svg.appendChild(shape);

        const draw = () => {
            shape.setAttribute('points', values.map((v, i) => pt(i, R * v / max).join(',')).join(' '));
        };

        const list = document.createElement('div');
        list.classList.add('vf-diana-list');
        axes.forEach((a, i) => {
            const row = document.createElement('div');
            row.classList.add('vf-diana-row');
            const name = document.createElement('span');
            name.classList.add('vf-diana-name');
            name.textContent = (i + 1) + '. ' + a;
            const stars = document.createElement('span');
            stars.classList.add('vf-diana-stars');
            stars.setAttribute('role', 'radiogroup');
            stars.setAttribute('aria-label', a);
            for (let s = 1; s <= max; s++) {
                const b = document.createElement('button');
                b.type = 'button';
                b.classList.add('vf-icon-btn');
                b.setAttribute('role', 'radio');
                b.setAttribute('aria-label', s + ' de ' + max);
                b.innerHTML = '<i class="far fa-star" aria-hidden="true"></i>';
                b.addEventListener('click', () => {
                    values[i] = s;
                    stars.querySelectorAll('button').forEach((x, k) => {
                        x.innerHTML = '<i class="' + (k < s ? 'fas' : 'far') + ' fa-star" aria-hidden="true"></i>';
                        x.setAttribute('aria-checked', k === s - 1 ? 'true' : 'false');
                    });
                    draw();
                });
                stars.appendChild(b);
            }
            row.append(name, stars);
            list.appendChild(row);
        });

        // Descàrrega en PNG: es dibuixa en un llenç (l'SVG de la pàgina depén
        // del CSS i en exportar-lo perdria els colors).
        const png = document.createElement('button');
        png.type = 'button';
        png.className = 'btn btn-primary btn-short vf-diana-png';
        png.innerHTML = '<i class="fas fa-download" aria-hidden="true"></i> Descarrega la diana';
        png.addEventListener('click', () => {
            if (values.some((v) => !v)) {
                vfAlert('Puntua tots els sectors abans de descarregar la diana.');
                return;
            }
            const canvas = document.createElement('canvas');
            canvas.width = 700;
            canvas.height = 620 + axes.length * 34;
            const c = canvas.getContext('2d');
            c.fillStyle = '#fff';
            c.fillRect(0, 0, canvas.width, canvas.height);
            c.textAlign = 'center';
            c.fillStyle = '#222';
            c.font = 'bold 30px sans-serif';
            c.fillText('La meua diana d\'agent', 350, 45);
            const k = 2.4;
            const path = (radius) => {
                c.beginPath();
                axes.forEach((a, i) => {
                    const p = pt(i, radius(i));
                    c.lineTo(350 + p[0] * k, 320 + p[1] * k);
                });
                c.closePath();
            };
            c.strokeStyle = '#ccc';
            c.lineWidth = 2;
            for (let ring = 1; ring <= max; ring++) {
                path(() => R * ring / max);
                c.stroke();
            }
            path((i) => R * values[i] / max);
            c.fillStyle = 'rgba(109, 95, 179, .45)';
            c.fill();
            c.strokeStyle = '#6d5fb3';
            c.lineWidth = 4;
            c.stroke();
            c.fillStyle = '#222';
            c.font = 'bold 24px sans-serif';
            axes.forEach((a, i) => {
                const p = pt(i, R + 14);
                c.fillText(i + 1, 350 + p[0] * k, 328 + p[1] * k);
            });
            c.textAlign = 'left';
            c.font = '22px sans-serif';
            axes.forEach((a, i) => c.fillText((i + 1) + '. ' + a + ': ' + values[i] + ' de ' + max, 150, 610 + i * 34));
            const link = document.createElement('a');
            link.download = 'la-meua-diana.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        });

        box.append(svg, list, png);
        draw();
        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
    }

}

customElements.define('vf-diana', VFDiana);
