// Festival de Cinema Ciberagent (S12, A12): papereta de votació imprimible
// i generador de diplomes (premis i mencions). Usa eqPrint (jocs/comu.js).
(function () {
    'use strict';

    var CATEGORIES = ['Millor guió', 'Millor muntatge', 'Missatge més clar', 'Millor protecció de la privacitat', 'Premi del públic'];
    var MENCIONS = ['Millor inici', 'Textos més clars', 'Millor ús de l\'avatar', 'Millor música lliure', 'Millor escena de la petjada'];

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

    function papereta(root) {
        var p = el('div', 'eq-papereta');
        p.innerHTML = '<p class="eq-papereta-head"><i class="fas fa-film" aria-hidden="true"></i> Festival de Cinema Ciberagent · <strong>Papereta de votació</strong></p>' +
            '<table><thead><tr><th>Categoria</th><th>Canal que votes</th><th>Per què (una frase)</th></tr></thead><tbody>' +
            CATEGORIES.map(function (c) { return '<tr><td>' + c + '</td><td></td><td></td></tr>'; }).join('') +
            '</tbody></table><p class="eq-papereta-foot">No pots votar el teu grup. La votació no compta en la nota.</p>';
        root.appendChild(p);
        var b = el('button', 'btn btn-primary btn-short', '<i class="fas fa-print" aria-hidden="true"></i> Imprimeix les paperetes (3 per full)');
        b.type = 'button';
        b.addEventListener('click', function () { window.eqPrint(p, 3); });
        root.appendChild(b);
    }

    function diploma(root) {
        var ctr = el('div', 'ag-controls');
        var mk = function (label, input) {
            var l = el('label', 'ag-field');
            l.appendChild(el('span', '', label));
            l.appendChild(input);
            ctr.appendChild(l);
            return input;
        };
        var tipus = el('select', 'form-control');
        CATEGORIES.forEach(function (c) {
            var o = el('option', '', 'Premi: ' + esc(c));
            o.value = 'P|' + c;
            tipus.appendChild(o);
        });
        MENCIONS.concat(['Una altra menció…']).forEach(function (c) {
            var o = el('option', '', 'Menció: ' + esc(c));
            o.value = 'M|' + c;
            tipus.appendChild(o);
        });
        mk('Premi o menció', tipus);
        var altra = el('input', 'form-control');
        altra.type = 'text';
        altra.placeholder = 'Escriu la menció';
        var altraL = el('label', 'ag-field');
        altraL.appendChild(el('span', '', 'Menció personalitzada'));
        altraL.appendChild(altra);
        altraL.hidden = true;
        ctr.appendChild(altraL);
        var canal = el('input', 'form-control');
        canal.type = 'text';
        canal.placeholder = '@NomDelCanal';
        try {
            var d = JSON.parse(localStorage.getItem('vf-eqped-canal'));
            if (d && d.nom) {
                canal.value = d.nom;
            }
        } catch (e) {
            // res
        }
        mk('Canal guanyador', canal);
        var titol = el('input', 'form-control');
        titol.type = 'text';
        titol.placeholder = 'Títol del vídeo';
        mk('Títol del vídeo', titol);
        var pr = el('button', 'btn btn-primary btn-short', '<i class="fas fa-print" aria-hidden="true"></i> Imprimeix el diploma');
        pr.type = 'button';
        ctr.appendChild(pr);
        root.appendChild(ctr);

        var dip = el('div', 'ag-diploma eq-diploma');
        root.appendChild(dip);
        var paint = function () {
            var v = tipus.value.split('|');
            var premi = v[0] === 'P';
            var nom = v[1] === 'Una altra menció…' ? (altra.value || '______________') : v[1];
            altraL.hidden = v[1] !== 'Una altra menció…';
            dip.innerHTML = '';
            var logo = el('img', 'ag-logo');
            logo.src = 'assets/unitats/ordinadors/el-que-publiques-et-defineix/festival.svg';
            logo.alt = '';
            dip.appendChild(logo);
            dip.appendChild(el('p', 'ag-kicker', 'Festival de Cinema Ciberagent · Institut Píxel'));
            dip.appendChild(el('h2', 'ag-diploma-title', premi ? 'Premi' : 'Menció especial'));
            dip.appendChild(el('p', 'ag-diploma-rang', esc(nom)));
            dip.appendChild(el('p', 'ag-diploma-text', 'per al canal'));
            dip.appendChild(el('p', 'ag-diploma-name', esc(canal.value || ' ')));
            dip.appendChild(el('p', 'ag-diploma-text', titol.value ? 'pel vídeo «' + esc(titol.value) + '»' : 'pel seu vídeo'));
            dip.appendChild(el('p', 'ag-diploma-quote', premi ? '«Votat per l\'audiència del Festival.»' : '«Agents, missió complida.»'));
            var sig = el('div', 'ag-diploma-sign');
            sig.appendChild(el('span', '', 'Data: ' + new Date().toLocaleDateString('ca-ES')));
            sig.appendChild(el('span', '', 'Cap d\'agència (professorat)'));
            dip.appendChild(sig);
        };
        [tipus, canal, titol, altra].forEach(function (i) {
            i.addEventListener('input', paint);
            i.addEventListener('change', paint);
        });
        pr.addEventListener('click', function () { window.eqPrint(dip, 1); });
        paint();
    }

    function init() {
        var p = document.getElementById('eq-papereta');
        if (p) {
            papereta(p);
        }
        var d = document.getElementById('eq-diploma');
        if (d) {
            diploma(d);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
