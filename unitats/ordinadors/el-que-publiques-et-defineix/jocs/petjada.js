// «Mesura la teua petjada» (S11, A11). Qüestionari PRIVAT de 10 preguntes
// sí/no. No es guarda ni s'envia res: en tancar o recarregar la pàgina
// desapareix.
(function () {
    'use strict';

    var PREGUNTES = [
        'Tinc algun perfil públic.',
        'El meu nom d\'usuari porta el meu nom complet o l\'any de naixement.',
        'He publicat fotos amb l\'uniforme o davant del centre.',
        'He publicat fotos on es veu on visc.',
        'Tinc la ubicació activada en apps que no la necessiten.',
        'He acceptat seguidors que no conec en persona.',
        'He compartit alguna cosa sense comprovar si era veritat.',
        'He publicat fotos d\'altres persones sense preguntar-los.',
        'Mai no he buscat el meu nom en un cercador.',
        'Use la mateixa contrasenya en més d\'un lloc.'
    ];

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

    function init() {
        var root = document.getElementById('eq-petjada');
        if (!root) {
            return;
        }
        root.classList.add('eq-petjada');
        var ans = new Array(PREGUNTES.length).fill(null);
        var list = el('ol', 'eq-petjada-list');
        var res = el('div', 'eq-petjada-res');
        res.setAttribute('aria-live', 'polite');

        var paint = function () {
            var fets = ans.filter(function (a) { return a !== null; }).length;
            if (fets < PREGUNTES.length) {
                res.className = 'eq-petjada-res';
                res.innerHTML = '<p>Has contestat ' + fets + ' de ' + PREGUNTES.length + '.</p>';
                return;
            }
            var si = ans.filter(function (a) { return a; }).length;
            var nivell = si <= 3 ? ['lleugera', 'eq-pj-1', 'Bona feina: deixes poca informació a l\'abast de desconeguts.']
                : si <= 6 ? ['mitjana', 'eq-pj-2', 'Hi ha coses fàcils de canviar: mira els «sí» i tria\'n una o dues.']
                    : ['profunda', 'eq-pj-3', 'Deixes molta informació: els teus «sí» són una llista de canvis per començar hui.'];
            res.className = 'eq-petjada-res ' + nivell[1];
            res.innerHTML = '<p class="eq-petjada-big"><i class="fas fa-shoe-prints" aria-hidden="true"></i> ' + si + ' «sí» · Petjada <strong>' + nivell[0] + '</strong></p><p>' + nivell[2] + '</p><p class="ag-small">Usa-ho en la pregunta 1 de la reflexió, sense copiar les respostes.</p>';
        };

        PREGUNTES.forEach(function (p, i) {
            var li = el('li', 'eq-petjada-item');
            li.appendChild(el('span', 'eq-petjada-q', p));
            var g = el('span', 'eq-petjada-btns');
            g.setAttribute('role', 'group');
            g.setAttribute('aria-label', 'Resposta a la pregunta ' + (i + 1));
            [['Sí', true], ['No', false]].forEach(function (o) {
                var b = el('button', 'eq-petjada-btn', o[0]);
                b.type = 'button';
                b.setAttribute('aria-pressed', 'false');
                b.addEventListener('click', function () {
                    ans[i] = o[1];
                    g.querySelectorAll('button').forEach(function (x) {
                        x.classList.remove('eq-on');
                        x.setAttribute('aria-pressed', 'false');
                    });
                    b.classList.add('eq-on');
                    b.setAttribute('aria-pressed', 'true');
                    paint();
                });
                g.appendChild(b);
            });
            li.appendChild(g);
            list.appendChild(li);
        });
        root.appendChild(list);
        root.appendChild(res);
        var reset = el('button', 'btn btn-primary btn-primary-inverse btn-short', '<i class="fas fa-eraser" aria-hidden="true"></i> Esborra les respostes');
        reset.type = 'button';
        reset.addEventListener('click', function () {
            ans.fill(null);
            root.querySelectorAll('.eq-petjada-btn').forEach(function (x) {
                x.classList.remove('eq-on');
                x.setAttribute('aria-pressed', 'false');
            });
            paint();
        });
        root.appendChild(reset);
        paint();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
