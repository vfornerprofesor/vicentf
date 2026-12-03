// «El que publiques et defineix»: utilitats comunes de les pàgines de
// l'alumnat. No depén del bundle de components.
//
//  - eqPrint(node, copies): imprimix només `node` (o `copies` còpies seguides).
//  - <div data-eq-crono="300"></div>: compte enrere (segons). Amb
//    data-eq-crono="0" és un cronòmetre que compta cap amunt; amb
//    data-eq-objectiu="120-180" pinta en verd quan el temps cau dins.
//  - <div data-eq-credits></div>: generador del text de crèdits.
(function () {
    'use strict';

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

    function esc(s) {
        var d = document.createElement('div');
        d.textContent = s;
        return d.innerHTML;
    }

    // ---------------------------------------------------------- IMPRESSIÓ
    window.eqPrint = function (node, copies) {
        var area = document.getElementById('eq-print-area');
        if (area) {
            area.remove();
        }
        area = el('div');
        area.id = 'eq-print-area';
        for (var i = 0; i < (copies || 1); i++) {
            var c = node.cloneNode(true);
            // Copia els valors actuals dels camps (cloneNode no ho fa).
            var src = node.querySelectorAll('input, textarea, select');
            var dst = c.querySelectorAll('input, textarea, select');
            src.forEach(function (s, k) {
                if (s.type === 'checkbox' || s.type === 'radio') {
                    dst[k].checked = s.checked;
                    if (s.checked) {
                        dst[k].setAttribute('checked', '');
                    }
                } else {
                    dst[k].value = s.value;
                    dst[k].setAttribute('value', s.value);
                    if (s.tagName === 'TEXTAREA') {
                        dst[k].textContent = s.value;
                    }
                }
                // Que els radios de la còpia no «roben» la selecció de l'original.
                if (dst[k].name) {
                    dst[k].name = dst[k].name + '-print' + i;
                }
            });
            area.appendChild(c);
        }
        document.body.appendChild(area);
        document.body.classList.add('eq-printing');
        var done = function () {
            document.body.classList.remove('eq-printing');
            area.remove();
            window.removeEventListener('afterprint', done);
        };
        window.addEventListener('afterprint', done);
        window.print();
    };

    // ---------------------------------------------------------- CRONÒMETRE
    function fmt(s) {
        var m = Math.floor(s / 60);
        var r = s % 60;
        return m + ':' + (r < 10 ? '0' : '') + r;
    }

    function crono(root) {
        var total = parseInt(root.getAttribute('data-eq-crono'), 10) || 0;
        var up = total === 0;
        var obj = (root.getAttribute('data-eq-objectiu') || '').split('-').map(Number);
        var t = up ? 0 : total;
        var timer = null;
        root.classList.add('eq-crono');
        var face = el('span', 'eq-crono-face', fmt(t));
        face.setAttribute('role', 'timer');
        face.setAttribute('aria-live', 'off');
        var go = el('button', 'btn btn-primary btn-short', '<i class="fas fa-play" aria-hidden="true"></i> Comença');
        go.type = 'button';
        var reset = el('button', 'btn btn-primary btn-primary-inverse btn-short', '<i class="fas fa-redo" aria-hidden="true"></i> Reinicia');
        reset.type = 'button';
        var msg = el('span', 'eq-crono-msg');
        msg.setAttribute('aria-live', 'polite');
        root.append(face, go, reset, msg);

        var paint = function () {
            face.textContent = fmt(t);
            root.classList.toggle('eq-crono-low', !up && t <= 30 && t > 0);
            root.classList.toggle('eq-crono-end', !up && t === 0);
            if (up && obj.length === 2) {
                root.classList.toggle('eq-crono-ok', t >= obj[0] && t <= obj[1]);
            }
        };
        var stop = function () {
            clearInterval(timer);
            timer = null;
            go.innerHTML = '<i class="fas fa-play" aria-hidden="true"></i> Continua';
        };
        go.addEventListener('click', function () {
            if (timer) {
                stop();
                if (up && obj.length === 2) {
                    msg.textContent = t < obj[0] ? 'Massa curt: cal ampliar el guió.' : t > obj[1] ? 'Massa llarg: cal retallar.' : 'Durada correcta!';
                }
                return;
            }
            msg.textContent = '';
            go.innerHTML = '<i class="fas fa-pause" aria-hidden="true"></i> Para';
            timer = setInterval(function () {
                t += up ? 1 : -1;
                if (!up && t <= 0) {
                    t = 0;
                    stop();
                    msg.textContent = 'Temps!';
                }
                paint();
            }, 1000);
        });
        reset.addEventListener('click', function () {
            stop();
            go.innerHTML = '<i class="fas fa-play" aria-hidden="true"></i> Comença';
            t = up ? 0 : total;
            msg.textContent = '';
            paint();
        });
    }

    // ---------------------------------------------------- GENERADOR DE CRÈDITS
    var LLICENCIES = ['CC0', 'CC BY 4.0', 'CC BY-SA 4.0', 'CC BY-NC 4.0', 'CC BY-NC-SA 4.0', 'CC BY-ND 4.0', 'Llicència de contingut de Pixabay'];
    var BANCS = ['Openverse', 'Pixabay', 'Freesound', 'Wikimedia Commons'];

    function credits(root) {
        root.classList.add('eq-credits');
        var form = el('div', 'eq-credits-form');
        var mk = function (label, type, opts, ph) {
            var l = el('label', 'ag-field');
            l.appendChild(el('span', '', label));
            var i;
            if (type === 'select') {
                i = el('select', 'form-control');
                opts.forEach(function (o) {
                    var op = el('option', '', esc(o));
                    op.value = o;
                    i.appendChild(op);
                });
            } else {
                i = el('input', 'form-control');
                i.type = 'text';
                i.placeholder = ph || '';
            }
            l.appendChild(i);
            form.appendChild(l);
            return i;
        };
        var tit = mk('Títol del recurs', 'text', null, 'p. ex. Mòbil sobre la taula');
        var aut = mk('Autor/a (o usuari)', 'text', null, 'p. ex. A. Ferrer');
        var lic = mk('Llicència', 'select', LLICENCIES);
        var banc = mk('On l\'has trobat', 'select', BANCS);
        root.appendChild(form);
        var out = el('p', 'eq-credits-out');
        out.setAttribute('aria-live', 'polite');
        var warn = el('p', 'eq-credits-warn');
        var copy = el('button', 'btn btn-primary btn-short', '<i class="far fa-copy" aria-hidden="true"></i> Copia el crèdit');
        copy.type = 'button';
        root.append(out, warn, copy);
        var text = function () {
            var t = tit.value.trim() || 'Títol';
            var a = aut.value.trim();
            return '«' + t + '»' + (a ? ' de ' + a : '') + ', ' + lic.value + ', via ' + banc.value;
        };
        var paint = function () {
            out.textContent = text();
            var w = '';
            if (/ND/.test(lic.value)) {
                w = 'ND: sense obres derivades. Usa-la sencera i sense canvis (ni retallar ni posar text damunt).';
            } else if (/SA/.test(lic.value)) {
                w = 'SA: si la modifiques, el resultat s\'ha de compartir amb la mateixa llicència.';
            } else if (lic.value === 'CC0' || /Pixabay/.test(lic.value)) {
                w = 'Citar no és obligatori, però és bona pràctica: posa-ho igualment en els crèdits.';
            } else if (!aut.value.trim()) {
                w = 'Amb esta llicència cal posar el nom de l\'autor/a.';
            }
            warn.textContent = w;
        };
        [tit, aut, lic, banc].forEach(function (i) {
            i.addEventListener('input', paint);
            i.addEventListener('change', paint);
        });
        copy.addEventListener('click', function () {
            if (navigator.clipboard) {
                navigator.clipboard.writeText(text()).then(function () {
                    copy.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Copiat!';
                    setTimeout(function () {
                        copy.innerHTML = '<i class="far fa-copy" aria-hidden="true"></i> Copia el crèdit';
                    }, 1500);
                }, function () { /* sense permís: no passa res */ });
            }
        });
        paint();
    }

    function init() {
        document.querySelectorAll('[data-eq-crono]').forEach(crono);
        document.querySelectorAll('[data-eq-credits]').forEach(credits);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
