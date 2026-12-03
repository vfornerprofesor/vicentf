// «Plans prohibits» (S7, A8). Cinc fotogrames amb una (o dues) dades
// personals amagades. L'alumne fa clic damunt de la dada, llig el risc i
// tria com ho arreglaria. Les zones van en % de la imatge (800 × 450).
// Formatiu: no es guarda res.
(function () {
    'use strict';

    var IMG = 'assets/unitats/ordinadors/el-que-publiques-et-defineix/plans/';
    var FOTOGRAMES = [
        {
            img: 'pla-1.svg', titol: 'Entrevista al passadís',
            desc: 'Dues alumnes parlen a càmera.',
            zones: [{ x: 67, y: 9, w: 28, h: 18, nom: 'El cartell «Institut Píxel · 1r B» del fons' }],
            risc: 'Diu el centre i el grup: es pot saber on són cada dia.',
            opcions: [
                { t: 'Canviar l\'angle o gravar davant d\'una paret neutra.', ok: true, e: 'El cartell desapareix del pla i l\'entrevista funciona igual.' },
                { t: 'Gravar igual: ningú es fixa en el fons.', e: 'Qualsevol pot parar el vídeo i llegir el cartell.' },
                { t: 'Parlar més fort perquè l\'atenció vaja a la veu.', e: 'El cartell continua visible en tota l\'escena.' }
            ]
        },
        {
            img: 'pla-2.svg', titol: 'Pla de mans amb el mòbil',
            desc: 'Unes mans ensenyen una app en el mòbil del Pau.',
            zones: [{ x: 34, y: 15, w: 32, h: 19, nom: 'La notificació: «Mama: Pau, hui torne a les 21 h, sopa sense mi»' }],
            risc: 'Diu el seu nom i que estarà sol a casa fins a les 21 h.',
            opcions: [
                { t: 'Posar el mòbil en mode avió o «no molestar» abans de gravar la pantalla.', ok: true, e: 'Cap notificació pot aparéixer mentre graveu.' },
                { t: 'Gravar més ràpid perquè la notificació dure poc.', e: 'Un fotograma basta: algú pot parar el vídeo.' },
                { t: 'Apujar la brillantor de la pantalla.', e: 'La notificació es veuria encara millor.' }
            ]
        },
        {
            img: 'pla-3.svg', titol: 'Presentació a l\'exterior',
            desc: 'El presentador parla davant d\'un portal.',
            zones: [
                { x: 68, y: 21, w: 10.5, h: 16, nom: 'El número 27 del portal' },
                { x: 75, y: 4, w: 23.5, h: 14, nom: 'La placa «C/ dels Tarongers»' }
            ],
            risc: 'Número i carrer junts: és l\'adreça de casa.',
            opcions: [
                { t: 'Gravar en un lloc neutre o reenquadrar perquè no isquen ni el número ni la placa.', ok: true, e: 'Sense portal ni carrer, ningú pot saber on viu.' },
                { t: 'Tapar només el número amb la mà.', e: 'La placa del carrer continua visible, i la façana també es pot reconéixer.' },
                { t: 'Posar un filtre en blanc i negre.', e: 'El número i la placa es llegirien igual.' }
            ]
        },
        {
            img: 'pla-4.svg', titol: 'Tutorial de Galaxy Clash',
            desc: 'Noa_Gamer grava la pantalla mentre juga.',
            zones: [
                { x: 80, y: 51, w: 15.5, h: 24, nom: 'El pòsit amb la contrasenya enganxat al monitor' },
                { x: 37, y: 11, w: 33, h: 9.5, nom: 'La pestanya del correu amb el nom complet' }
            ],
            risc: 'La contrasenya dona accés al compte, i el correu diu el nom complet.',
            opcions: [
                { t: 'Llevar el pòsit, tancar les pestanyes i gravar només la finestra del joc.', ok: true, e: 'Així només es veu el que voleu ensenyar.' },
                { t: 'Canviar la contrasenya després de publicar el vídeo.', e: 'El nom complet continuaria visible, i fins que la canvies el compte està obert.' },
                { t: 'Retallar només el pòsit.', e: 'La pestanya del correu continuaria dient el nom complet.' }
            ]
        },
        {
            img: 'pla-5.svg', titol: 'Pla general al pati',
            desc: 'El grup grava una escena.',
            zones: [{ x: 75, y: 25, w: 16, h: 33, nom: 'Un alumne del fons que no forma part del vídeo i mira a càmera' }],
            risc: 'Publicar algú sense el seu consentiment.',
            opcions: [
                { t: 'Repetir el pla quan no hi haja ningú o reenquadrar.', ok: true, e: 'Només apareix qui ha acceptat aparéixer.' },
                { t: 'Deixar-ho: només és el fons.', e: 'És una persona reconeixible que no ha donat permís.' },
                { t: 'Posar-li un emoji damunt de la cara i publicar-ho igual.', e: 'Millor que res, però sense permís el millor és que no isca: es pot reconéixer per la roba o pel lloc.' }
            ]
        }
    ];

    var root, idx, errors, found;

    function el(tag, cls, html) {
        var e = document.createElement(tag);
        if (cls) {
            e.className = cls;
        }
        if (html !== undefined) {
            e.innerHTML = html;
        }
        return e;
    }

    function start() {
        idx = 0;
        errors = 0;
        show();
    }

    function head() {
        var h = el('div', 'pp-head');
        h.appendChild(el('span', 'pp-title', '<i class="fas fa-video" aria-hidden="true"></i> Plans prohibits'));
        var dots = el('span', 'pp-dots');
        FOTOGRAMES.forEach(function (f, i) {
            dots.appendChild(el('span', 'pp-dot' + (i < idx ? ' pp-dot-done' : i === idx ? ' pp-dot-now' : '')));
        });
        h.appendChild(dots);
        return h;
    }

    function show() {
        var f = FOTOGRAMES[idx];
        found = [];
        root.innerHTML = '';
        root.appendChild(head());
        root.appendChild(el('p', 'pp-counter', 'Fotograma ' + (idx + 1) + ' de ' + FOTOGRAMES.length + ': <strong>' + f.titol + '</strong>. ' + f.desc));
        var need = f.zones.length;
        var ask = el('p', 'pp-ask', '<i class="fas fa-search" aria-hidden="true"></i> Fes clic damunt ' + (need > 1 ? 'de les <strong>' + need + ' dades personals amagades</strong>' : 'de la <strong>dada personal amagada</strong>') + '.');
        root.appendChild(ask);

        var frame = el('div', 'pp-frame');
        var img = el('img');
        img.src = IMG + f.img;
        img.alt = 'Fotograma ' + (idx + 1) + ': ' + f.desc;
        frame.appendChild(img);
        var fb = el('div', 'pp-feedback');
        fb.setAttribute('aria-live', 'polite');

        frame.addEventListener('click', function (ev) {
            if (ev.target.closest('.pp-zone') || found.length === need) {
                return;
            }
            errors++;
            fb.className = 'pp-feedback pp-ko';
            fb.innerHTML = '<i class="fas fa-times-circle" aria-hidden="true"></i> Ací no hi ha cap dada. Mira el fons: pantalles, cartells, roba, portals i persones.';
            frame.classList.remove('pp-shake');
            void frame.offsetWidth;
            frame.classList.add('pp-shake');
        });

        f.zones.forEach(function (z, zi) {
            var b = el('button', 'pp-zone');
            b.type = 'button';
            b.style.left = z.x + '%';
            b.style.top = z.y + '%';
            b.style.width = z.w + '%';
            b.style.height = z.h + '%';
            b.setAttribute('aria-label', 'Zona ' + (zi + 1) + ' del fotograma');
            b.addEventListener('click', function () {
                if (found.indexOf(zi) >= 0) {
                    return;
                }
                found.push(zi);
                b.classList.add('pp-zone-found');
                b.disabled = true;
                fb.className = 'pp-feedback pp-ok';
                fb.innerHTML = '<i class="fas fa-check-circle" aria-hidden="true"></i> <strong>Trobada:</strong> ' + z.nom + '.' +
                    (found.length < need ? ' En queda ' + (need - found.length) + '.' : '');
                if (found.length === need) {
                    fix(f, fb);
                }
            });
            frame.appendChild(b);
        });
        root.appendChild(frame);
        root.appendChild(fb);

        var tools = el('div', 'pp-tools');
        var hint = el('button', 'btn btn-primary btn-primary-inverse btn-short', '<i class="fas fa-lightbulb" aria-hidden="true"></i> No la trobe');
        hint.type = 'button';
        hint.addEventListener('click', function () {
            frame.querySelectorAll('.pp-zone:not(.pp-zone-found)').forEach(function (z) {
                z.classList.add('pp-zone-hint');
            });
        });
        tools.appendChild(hint);
        root.appendChild(tools);
    }

    function fix(f, fb) {
        var box = el('div', 'pp-fix');
        box.appendChild(el('p', '', '<strong>Risc:</strong> ' + f.risc));
        box.appendChild(el('p', 'pp-fix-q', 'Com ho arreglaríeu abans de gravar?'));
        var list = el('div', 'pp-fix-opts');
        var btns = f.opcions.map(function (o) {
            var b = el('button', 'pp-opt', o.t);
            b.type = 'button';
            b.addEventListener('click', function () {
                btns.forEach(function (x, k) {
                    x.disabled = true;
                    if (f.opcions[k].ok) {
                        x.classList.add('pp-opt-ok');
                    }
                });
                if (!o.ok) {
                    b.classList.add('pp-opt-ko');
                }
                var r = el('p', o.ok ? 'pp-res pp-ok' : 'pp-res pp-ko', (o.ok ? '<strong>Correcte!</strong> ' : '<strong>No del tot.</strong> ') + o.e);
                box.appendChild(r);
                var last = idx === FOTOGRAMES.length - 1;
                var next = el('button', 'btn btn-primary btn-short', last ? 'Acaba <i class="fas fa-flag-checkered" aria-hidden="true"></i>' : 'Següent fotograma <i class="fas fa-arrow-right" aria-hidden="true"></i>');
                next.type = 'button';
                next.addEventListener('click', function () {
                    idx++;
                    if (last) {
                        end();
                    } else {
                        show();
                    }
                });
                box.appendChild(next);
                next.focus({ preventScroll: true });
            });
            list.appendChild(b);
            return b;
        });
        box.appendChild(list);
        fb.after(box);
    }

    function end() {
        root.innerHTML = '';
        root.appendChild(head());
        var e = el('div', 'pp-end');
        e.appendChild(el('div', 'pp-trophy', '🎬'));
        e.appendChild(el('p', 'pp-end-big', 'Els 5 plans revisats!'));
        e.appendChild(el('p', '', 'Clics fora de lloc: <strong>' + errors + '</strong>' + (errors === 0 ? ' · Ull d\'agent!' : '')));
        e.appendChild(el('p', 'pp-end-rule', '<i class="fas fa-eye" aria-hidden="true"></i> Abans de cada pla, mireu el fons: <strong>pantalles, cartells, roba, portals i persones</strong>.'));
        var again = el('button', 'btn btn-primary btn-primary-inverse btn-short', '<i class="fas fa-redo" aria-hidden="true"></i> Torna a començar');
        again.type = 'button';
        again.addEventListener('click', start);
        e.appendChild(again);
        root.appendChild(e);
    }

    function init() {
        root = document.getElementById('joc-plans');
        if (!root) {
            return;
        }
        root.classList.add('pp-game');
        start();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
