// «Com ens presentem?» (S6, A6) i Festival (S12): dissenyador del canal
// fictici del grup. La targeta del canal és l'acreditació de la gala.
// Avisa si el nom, la bio o els membres porten dades personals. Es guarda
// només en aquest navegador (localStorage), no s'envia enlloc.
//
//   <div id="eq-canal" data-mode="editor"></div>       (pàgina Com ens presentem)
//   <div id="eq-canal" data-mode="acreditacio"></div>  (pàgina del Festival)
(function () {
    'use strict';

    var KEY = 'vf-eqped-canal';
    var AVATARS = [
        { ic: 'fa-robot', nom: 'Robot' },
        { ic: 'fa-search', nom: 'Lupa' },
        { ic: 'fa-shield-alt', nom: 'Escut' },
        { ic: 'fa-eye-slash', nom: 'Ull tancat' },
        { ic: 'fa-user-secret', nom: 'Agent' },
        { ic: 'fa-shoe-prints', nom: 'Petjades' },
        { ic: 'fa-dragon', nom: 'Drac' },
        { ic: 'fa-film', nom: 'Pel·lícula' }
    ];
    var COLORS = ['c1', 'c2', 'c3', 'c4'];
    var VEURE = ['Públic, amb comentaris revisats', 'Només seguidors aprovats'];
    var COMENTAR = ['Comentaris revisats abans de publicar-se', 'Ningú no pot comentar', 'Tothom pot comentar sense revisió'];
    var ROLS = ['Portaveu', 'Documentalista', 'Editor/a'];
    var TEMES = ['Com detectar una notícia falsa', 'Com protegir la teua identitat digital', 'Què és la petjada digital i per què importa', 'Com evitar difondre discursos d\'odi a internet', 'Com crear un perfil digital segur i responsable'];

    function load() {
        var d = null;
        try {
            d = JSON.parse(localStorage.getItem(KEY));
        } catch (e) {
            d = null;
        }
        return d || {
            nom: '', avatar: 0, color: 'c1', bio: '', veure: 0, comentar: 0, tema: 0, titol: '',
            membres: [{ alies: '', rol: 0 }, { alies: '', rol: 1 }, { alies: '', rol: 2 }],
            normes: ['', '', '']
        };
    }

    function save(d) {
        try {
            localStorage.setItem(KEY, JSON.stringify(d));
        } catch (e) {
            // sense emmagatzematge: no passa res
        }
    }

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

    // Pistes de dades personals (no és infal·lible: és un recordatori).
    function avisos(d) {
        var out = [];
        var txt = (d.nom + ' ' + d.bio).toLowerCase();
        if (/(19|20)\d\d/.test(txt) || /\b1[0-6]\s*anys\b/.test(txt)) {
            out.push('Hi ha un any o una edat: és una dada personal.');
        }
        if (/institut|píxel|pixel|\b[1-4]r\s*[a-e]?\b|\beso\b|col·legi|cole\b/.test(txt)) {
            out.push('Apareix el centre o el curs: diu on sou cada dia.');
        }
        if (/carrer|c\/|plaça|avinguda|\bav\.|portal|número/.test(txt)) {
            out.push('Sembla una adreça o un lloc: lleva-ho.');
        }
        if (/\d{3}\s?\d{3}\s?\d{3}|@[a-z0-9.]+\.(com|es|net)/.test(txt)) {
            out.push('Sembla un telèfon o un correu: mai en un canal públic.');
        }
        if (/\d{1,2}[:h]\d{0,2}\s*(h|hores)?\b.*(dilluns|dimarts|dimecres|dijous|divendres|cada dia)|(dilluns|dimarts|dimecres|dijous|divendres)/.test(txt)) {
            out.push('Hi ha un dia o un horari: diu quan i on se us pot trobar.');
        }
        d.membres.forEach(function (m) {
            if (/^\s*[A-ZÀ-Ý][a-zà-ÿ·]+\s+[A-ZÀ-Ý][a-zà-ÿ·]+/.test(m.alies)) {
                out.push('«' + m.alies + '» sembla nom i cognom: en els crèdits, només nom de pila o àlies.');
            }
        });
        if (d.comentar === 2) {
            out.push('Comentaris oberts sense revisió: qualsevol podria escriure qualsevol cosa en el vostre canal.');
        }
        return out;
    }

    function card(d) {
        var c = el('div', 'eq-acred eq-acred-' + d.color);
        c.appendChild(el('p', 'eq-acred-kicker', '<i class="fas fa-film" aria-hidden="true"></i> Festival de Cinema Ciberagent · Acreditació'));
        var head = el('div', 'eq-acred-head');
        head.appendChild(el('span', 'eq-acred-avatar', '<i class="fas ' + AVATARS[d.avatar].ic + '" aria-hidden="true"></i>'));
        var hn = el('div', '');
        hn.appendChild(el('p', 'eq-acred-name', esc(d.nom || '@NomDelCanal')));
        hn.appendChild(el('p', 'eq-acred-bio', esc(d.bio || 'Bio de dues línies: què aporta el canal a qui el veu.')));
        head.appendChild(hn);
        c.appendChild(head);
        c.appendChild(el('p', 'eq-acred-title', '<span>Vídeo</span> ' + esc(d.titol || 'Títol del vídeo')));
        c.appendChild(el('p', 'eq-acred-tema', '<span>Tema</span> ' + esc(TEMES[d.tema])));
        var ul = el('ul', 'eq-acred-members');
        d.membres.forEach(function (m) {
            ul.appendChild(el('li', '', '<strong>' + esc(m.alies || '________') + '</strong> · ' + ROLS[m.rol]));
        });
        c.appendChild(ul);
        c.appendChild(el('p', 'eq-acred-conf', '<i class="fas fa-lock" aria-hidden="true"></i> ' + esc(VEURE[d.veure]) + ' · ' + esc(COMENTAR[d.comentar])));
        return c;
    }

    function editor(root, d) {
        var grid = el('div', 'eq-canal-grid');
        var form = el('div', 'eq-canal-form');
        var side = el('div', 'eq-canal-side');
        grid.append(form, side);
        root.appendChild(grid);

        var prev = el('div', 'eq-canal-preview');
        var warn = el('div', 'eq-canal-warn');
        warn.setAttribute('aria-live', 'polite');
        side.append(prev, warn);

        var refresh = function () {
            save(d);
            prev.innerHTML = '';
            prev.appendChild(card(d));
            var a = avisos(d);
            warn.innerHTML = a.length
                ? '<p><i class="fas fa-exclamation-triangle" aria-hidden="true"></i> <strong>Patrulla de privacitat:</strong></p><ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
                : '<p><i class="fas fa-check-circle" aria-hidden="true"></i> No veig cap dada personal. Repasseu-ho igualment en grup.</p>';
            warn.className = 'eq-canal-warn ' + (a.length ? 'eq-warn-ko' : 'eq-warn-ok');
        };

        var field = function (label, input, help) {
            var l = el('label', 'eq-field');
            l.appendChild(el('span', 'eq-field-label', label));
            l.appendChild(input);
            if (help) {
                l.appendChild(el('small', '', help));
            }
            form.appendChild(l);
        };
        var text = function (val, max, ph, on) {
            var i = el('input', 'form-control');
            i.type = 'text';
            i.maxLength = max;
            i.value = val;
            i.placeholder = ph;
            i.addEventListener('input', function () { on(i.value); refresh(); });
            return i;
        };
        var select = function (opts, val, on) {
            var s = el('select', 'form-control');
            opts.forEach(function (o, k) {
                var op = el('option', '', esc(o));
                op.value = k;
                s.appendChild(op);
            });
            s.value = val;
            s.addEventListener('change', function () { on(parseInt(s.value, 10)); refresh(); });
            return s;
        };

        form.appendChild(el('h3', '', '1. Identitat del canal'));
        field('Nom del canal (àlies de grup)', text(d.nom, 30, '@PetjadaZero', function (v) { d.nom = v; }), 'Idees: @Caçabulos3000 · @PetjadaZero · @EscutDigital. Sense noms, cursos ni anys.');

        var av = el('div', 'eq-avatars');
        av.setAttribute('role', 'radiogroup');
        av.setAttribute('aria-label', 'Avatar o logotip');
        AVATARS.forEach(function (a, k) {
            var b = el('button', 'eq-avatar' + (k === d.avatar ? ' eq-on' : ''), '<i class="fas ' + a.ic + '" aria-hidden="true"></i>');
            b.type = 'button';
            b.title = a.nom;
            b.setAttribute('aria-label', a.nom);
            b.setAttribute('role', 'radio');
            b.setAttribute('aria-checked', k === d.avatar ? 'true' : 'false');
            b.addEventListener('click', function () {
                d.avatar = k;
                av.querySelectorAll('.eq-avatar').forEach(function (x, j) {
                    x.classList.toggle('eq-on', j === k);
                    x.setAttribute('aria-checked', j === k ? 'true' : 'false');
                });
                refresh();
            });
            av.appendChild(b);
        });
        field('Avatar o logotip (sense cares)', av);

        var col = el('div', 'eq-colors');
        COLORS.forEach(function (c) {
            var b = el('button', 'eq-color eq-acred-' + c + (c === d.color ? ' eq-on' : ''));
            b.type = 'button';
            b.setAttribute('aria-label', 'Color ' + c.slice(1));
            b.addEventListener('click', function () {
                d.color = c;
                col.querySelectorAll('.eq-color').forEach(function (x) { x.classList.remove('eq-on'); });
                b.classList.add('eq-on');
                refresh();
            });
            col.appendChild(b);
        });
        field('Color de la targeta', col);

        var bio = el('textarea', 'form-control');
        bio.rows = 2;
        bio.maxLength = 110;
        bio.value = d.bio;
        bio.placeholder = 'T\'expliquem en 3 minuts com…';
        bio.addEventListener('input', function () { d.bio = bio.value; refresh(); });
        field('Bio (dues línies, màxim 110 caràcters)', bio, 'Què aporta el canal a qui el veu? No on sou ni qui sou.');

        form.appendChild(el('h3', '', '2. Configuració'));
        field('Qui pot veure el canal?', select(VEURE, d.veure, function (v) { d.veure = v; }));
        field('Qui pot comentar?', select(COMENTAR, d.comentar, function (v) { d.comentar = v; }));

        form.appendChild(el('h3', '', '3. El vídeo i el grup'));
        field('Títol del vídeo', text(d.titol, 50, 'p. ex. Deu segons', function (v) { d.titol = v; }));
        field('Tema', select(TEMES, d.tema, function (v) { d.tema = v; }));
        d.membres.forEach(function (m, k) {
            var row = el('div', 'eq-member');
            row.appendChild(text(m.alies, 20, 'Nom de pila o àlies', function (v) { m.alies = v; }));
            row.appendChild(select(ROLS, m.rol, function (v) { m.rol = v; }));
            field('Membre ' + (k + 1), row);
        });

        var det = el('details', 'eq-normes');
        det.appendChild(el('summary', '', 'Ampliació: tres normes de comentaris del canal'));
        d.normes.forEach(function (n, k) {
            det.appendChild(text(n, 80, 'Norma ' + (k + 1), function (v) { d.normes[k] = v; }));
        });
        form.appendChild(det);

        var tools = el('div', 'eq-tools');
        var pr = el('button', 'btn btn-primary btn-short', '<i class="fas fa-print" aria-hidden="true"></i> Imprimeix l\'acreditació');
        pr.type = 'button';
        pr.addEventListener('click', function () { window.eqPrint(prev.firstChild, 3); });
        var clr = el('button', 'btn btn-primary btn-primary-inverse btn-short', '<i class="fas fa-trash-alt" aria-hidden="true"></i> Comença de nou');
        clr.type = 'button';
        clr.addEventListener('click', function () {
            vfConfirm('Segur que vols esborrar el canal guardat en aquest navegador?').then(function (si) {
                if (si) {
                    try {
                        localStorage.removeItem(KEY);
                    } catch (e) {
                        // res
                    }
                    root.innerHTML = '';
                    editor(root, load());
                }
            });
        });
        tools.append(pr, clr);
        side.appendChild(tools);
        side.appendChild(el('p', 'ag-small', 'Es guarda només en aquest navegador. S\'imprimixen 3 acreditacions per full (una per membre).'));
        refresh();
    }

    function acreditacio(root, d) {
        var wrap = el('div', 'eq-canal-only');
        wrap.appendChild(card(d));
        root.appendChild(wrap);
        var tools = el('div', 'eq-tools');
        var pr = el('button', 'btn btn-primary btn-short', '<i class="fas fa-print" aria-hidden="true"></i> Imprimeix 3 acreditacions');
        pr.type = 'button';
        pr.addEventListener('click', function () { window.eqPrint(wrap.firstChild, 3); });
        var ed = el('a', 'btn btn-primary btn-primary-inverse btn-short', '<i class="fas fa-pen" aria-hidden="true"></i> Edita el canal');
        ed.href = 'unitats/ordinadors/el-que-publiques-et-defineix/com-ens-presentem.html';
        tools.append(pr, ed);
        root.appendChild(tools);
        if (!d.nom) {
            root.appendChild(el('p', 'ag-small', 'Encara no heu dissenyat el canal en aquest navegador: feu-ho en «Com ens presentem?» o imprimiu l\'acreditació en blanc i ompliu-la a mà.'));
        }
    }

    function init() {
        var root = document.getElementById('eq-canal');
        if (!root) {
            return;
        }
        var d = load();
        if (root.getAttribute('data-mode') === 'acreditacio') {
            acreditacio(root, d);
        } else {
            editor(root, d);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
