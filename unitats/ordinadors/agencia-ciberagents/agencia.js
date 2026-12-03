// Agència de Ciberagents: configuració i lògica de les pàgines comunes
// (carnet, diploma i marcador) que comparteixen les unitats
// «Digitalització saludable» (ds) i «El que publiques et defineix» (eqped).
//
// PER A AFEGIR UNA UNITAT: afig una entrada a AGENCIA_UNITATS amb la mateixa
// forma que «ds». Les claus dels segells han de coincidir amb l'atribut
// `key` dels <vf-stamp> de les pàgines de la unitat, i les de les missions
// han de ser `prefixMissio + número de sessió` (p. ex. «ds-s1»).
// Després, enllaça les pàgines comunes amb ?unitat=<clau>:
//   unitats/ordinadors/agencia-ciberagents/carnet.html?unitat=eqped
//
// No depén del bundle de components: només de vfAgenciaGet() (scripts/
// utils.js), que es crida quan l'usuari ja interactua o després de
// DOMContentLoaded + espera del bundle (vegeu agenciaReady()).

var AGENCIA_UNITATS = {
    ds: {
        nom: 'Digitalització saludable',
        sa: 'El meu pla digital saludable',
        curs: '1r ESO',
        sessions: 12,
        prefixMissio: 'ds-s',
        segells: [
            { key: 'ds-guardia-claus', nom: 'Guardià de claus', icon: 'fa-key', sessio: 'S2' },
            { key: 'ds-salvadispositius', nom: 'Salvadispositius', icon: 'fa-recycle', sessio: 'S3' },
            { key: 'ds-cacabulos', nom: 'Caçabulos', icon: 'fa-user-secret', sessio: 'S5' },
            { key: 'ds-creador-llicencia', nom: 'Creador amb llicència', icon: 'fa-image', sessio: 'S6' },
            { key: 'ds-rastrejador', nom: 'Rastrejador de petjades', icon: 'fa-shoe-prints', sessio: 'S8' },
            { key: 'ds-escut-privacitat', nom: 'Escut de privacitat', icon: 'fa-shield-alt', sessio: 'S9' },
            { key: 'ds-ciberaliat', nom: 'Ciberaliat', icon: 'fa-hands-helping', sessio: 'S11' }
        ],
        // min = nombre mínim de segells per a tindre el rang
        rangs: [
            { min: 0, nom: 'Becari/a', desc: '0-1 segells' },
            { min: 2, nom: 'Agent', desc: '2-3 segells' },
            { min: 4, nom: 'Agent especial', desc: '4-6 segells' },
            { min: 7, nom: 'Cap d\'agència', desc: '7 segells' }
        ],
        objectiuClasse: 150,
        fraseFinal: 'Ja sou ciberagents. La pròxima missió serà formar altres adolescents.'
    },
    eqped: {
        nom: 'El que publiques et defineix',
        sa: 'El que publiques et defineix',
        missio: 'Missió 2: formar altres adolescents',
        curs: '1r ESO',
        sessions: 12,
        prefixMissio: 'eqped-s',
        // Camps de la portada (clau compartida amb DS: «nom» i «esquadra»).
        camps: [
            ['Àlies d\'agent', 'nom', 'p. ex. EstelNebulosa'],
            ['Grup', 'esquadra', 'p. ex. @PetjadaZero'],
            ['Tema', 'tema', 'p. ex. Petjada digital']
        ],
        segells: [
            { key: 'eqped-antibulos', nom: 'Antibulos', icon: 'fa-newspaper', sessio: 'S2', grup: 'Estacions' },
            { key: 'eqped-veu-respectuosa', nom: 'Veu respectuosa', icon: 'fa-comment-slash', sessio: 'S2', grup: 'Estacions' },
            { key: 'eqped-lector-petjades', nom: 'Lector/a de petjades', icon: 'fa-shoe-prints', sessio: 'S2', grup: 'Estacions' },
            { key: 'eqped-guardia-dades', nom: 'Guardià/ana de dades', icon: 'fa-user-lock', sessio: 'S2', grup: 'Estacions' },
            { key: 'eqped-arquitecte-perfils', nom: 'Arquitecte/a de perfils', icon: 'fa-drafting-compass', sessio: 'S2', grup: 'Estacions' },
            { key: 'eqped-investigador', nom: 'Investigador/a', icon: 'fa-search', sessio: 'S3', grup: 'Fases' },
            { key: 'eqped-guionista', nom: 'Guionista', icon: 'fa-pen-nib', sessio: 'S6', grup: 'Fases' },
            { key: 'eqped-camera-discreta', nom: 'Càmera discreta', icon: 'fa-video', sessio: 'S7', grup: 'Fases' },
            { key: 'eqped-muntador', nom: 'Muntador/a', icon: 'fa-film', sessio: 'S9', grup: 'Fases' },
            { key: 'eqped-patrulla', nom: 'Patrulla de privacitat', icon: 'fa-user-shield', sessio: 'S10', grup: 'Fases' },
            { key: 'eqped-director', nom: 'Director/a', icon: 'fa-award', sessio: 'S12', grup: 'Fases' }
        ],
        // Rangs lligats a un segell concret (key) en lloc d'un nombre mínim.
        rangs: [
            { min: 0, nom: 'Agent', desc: 'en començar la missió' },
            { key: 'eqped-guionista', nom: 'Agent especial', desc: 'segell Guionista' },
            { key: 'eqped-director', nom: 'Cap d\'agència', desc: 'segell Director/a' }
        ],
        preguntaFinal: 'Una dada que no publicaré mai',
        // Blocs del circuit d'estacions (S2): resposta individual en el carnet.
        blocs: [
            ['A', '1. Notícies falses', 'Tres senyals:', 'Com li ho explicaries a un xiquet de 6é:'],
            ['B', '2. Discursos d\'odi', 'Comentari d\'odi i per què:', 'Dany a la persona:'],
            ['C', '3. Petjada digital', 'Activa / passiva:', 'Conseqüència futura:'],
            ['D', '4. Dades personals', 'Dades que no s\'han de publicar:', 'Risc d\'una d\'elles:'],
            ['E', '5. Perfil segur', 'Tres canvis:', 'Per què protegeixen:']
        ],
        objectiuClasse: 150,
        fraseFinal: 'Agents, missió complida.'
    }
};

function agenciaUnitat() {
    var p = new URLSearchParams(location.search).get('unitat');
    return AGENCIA_UNITATS[p] ? p : 'ds';
}

// Rang actual. Cada rang s'aconseguix amb un nombre mínim de segells (min)
// o amb un segell concret (key), segons com estiga definida la unitat.
function agenciaRang(u, n, data) {
    var r = u.rangs[0];
    data = data || {};
    u.rangs.forEach(function (x) {
        if (x.key ? data[x.key] : n >= x.min) {
            r = x;
        }
    });
    return r;
}

function agenciaCamps(u) {
    return u.camps || [
        ['Nom d\'agent', 'nom', 'p. ex. EstelNebulosa'],
        ['Esquadra', 'esquadra', 'p. ex. Esquadra Fènix']
    ];
}

function agenciaGet() {
    return (typeof vfAgenciaGet === 'function') ? vfAgenciaGet() : {};
}

// Text de l'usuari (nom d'agent, esquadra) desat en aquest navegador.
function agenciaPerfil(key, value) {
    var k = 'vf-agencia-perfil';
    var data = {};
    try {
        data = JSON.parse(localStorage.getItem(k)) || {};
    } catch (e) {
        data = {};
    }
    if (value === undefined) {
        return data[key] || '';
    }
    data[key] = value;
    try {
        localStorage.setItem(k, JSON.stringify(data));
    } catch (e) {
        // sense emmagatzematge: no passa res
    }
    return value;
}

function agenciaEl(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) {
        e.className = cls;
    }
    if (text !== undefined) {
        e.textContent = text;
    }
    return e;
}

// Executa fn quan el DOM està llest i el bundle (utils.js) ja ha carregat
// (header.html arriba per AJAX, després del DOM).
function agenciaReady(fn) {
    var tries = 0;
    var go = function () {
        if (typeof vfAgenciaGet === 'function' || tries > 50) {
            fn();
        } else {
            tries++;
            setTimeout(go, 100);
        }
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', go);
    } else {
        go();
    }
}

// ---------------------------------------------------------------- CARNET
function agenciaCarnet(root) {
    var uk = agenciaUnitat();
    var u = AGENCIA_UNITATS[uk];
    var data = agenciaGet();
    root.innerHTML = '';

    // Controls (no s'imprimixen)
    var ctr = agenciaEl('div', 'ag-controls ag-noprint');
    var mkInput = function (label, key, ph) {
        var l = agenciaEl('label', 'ag-field');
        l.appendChild(agenciaEl('span', '', label));
        var i = document.createElement('input');
        i.type = 'text';
        i.className = 'form-control';
        i.placeholder = ph;
        i.value = agenciaPerfil(key);
        i.addEventListener('input', function () {
            agenciaPerfil(key, i.value);
            root.querySelectorAll('[data-ag="' + key + '"]').forEach(function (x) {
                x.textContent = i.value;
            });
        });
        l.appendChild(i);
        return l;
    };
    agenciaCamps(u).forEach(function (c) {
        ctr.appendChild(mkInput(c[1] === 'nom' ? c[0] + ' (àlies segur)' : c[0], c[1], c[2]));
    });
    var chkL = agenciaEl('label', 'ag-check');
    var chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = true;
    chkL.appendChild(chk);
    chkL.appendChild(document.createTextNode(' Mostra els segells i missions que he marcat en la web (desmarca-ho per a imprimir el carnet en blanc)'));
    ctr.appendChild(chkL);
    var pr = agenciaEl('button', 'btn btn-primary btn-short');
    pr.type = 'button';
    pr.innerHTML = '<i class="fas fa-print" aria-hidden="true"></i> Imprimeix el carnet (A4 apaisat, a doble cara)';
    pr.addEventListener('click', function () { window.print(); });
    ctr.appendChild(pr);
    root.appendChild(ctr);

    var nSeg = u.segells.filter(function (s) { return data[s.key]; }).length;
    var rang = agenciaRang(u, nSeg, data);

    var sheet = agenciaEl('div', 'ag-carnet');
    chk.addEventListener('change', function () {
        sheet.classList.toggle('ag-carnet-blank', !chk.checked);
    });

    // CARA A: [contraportada | portada]
    var faceA = agenciaEl('div', 'ag-face');
    var back = agenciaEl('div', 'ag-half ag-back');
    back.appendChild(agenciaEl('h3', '', 'Rangs de l\'Agència'));
    var rl = agenciaEl('ol', 'ag-rangs');
    u.rangs.forEach(function (r) {
        var li = agenciaEl('li', r === rang ? 'ag-rang-now' : '');
        li.innerHTML = '<span class="ag-box"></span> <strong></strong> <small></small>';
        li.querySelector('strong').textContent = r.nom;
        li.querySelector('small').textContent = '(' + r.desc + ')';
        rl.appendChild(li);
    });
    back.appendChild(rl);
    back.appendChild(agenciaEl('h3', '', u.preguntaFinal || 'Una cosa que canviaré en els meus comptes'));
    back.appendChild(agenciaEl('div', 'ag-lines'));
    back.appendChild(agenciaEl('p', 'ag-small', 'Agència de Ciberagents · Institut Píxel · ' + u.nom));

    var front = agenciaEl('div', 'ag-half ag-front');
    var logo = document.createElement('img');
    logo.src = 'assets/unitats/ordinadors/agencia-ciberagents/agencia.svg';
    logo.alt = 'Logotip de l\'Agència de Ciberagents';
    logo.className = 'ag-logo';
    front.appendChild(logo);
    front.appendChild(agenciaEl('p', 'ag-kicker', 'Agència de Ciberagents'));
    front.appendChild(agenciaEl('h2', 'ag-title', 'Carnet d\'agent'));
    front.appendChild(agenciaEl('p', 'ag-sub', u.nom + ' · ' + u.curs));
    if (u.missio) {
        front.appendChild(agenciaEl('p', 'ag-missio', u.missio));
    }
    var fields = agenciaEl('div', 'ag-id');
    agenciaCamps(u).forEach(function (f) {
        var row = agenciaEl('p', 'ag-id-row');
        row.appendChild(agenciaEl('span', 'ag-id-label', f[0] + ':'));
        var v = agenciaEl('span', 'ag-id-value', agenciaPerfil(f[1]));
        v.setAttribute('data-ag', f[1]);
        row.appendChild(v);
        fields.appendChild(row);
    });
    front.appendChild(fields);
    faceA.appendChild(back);
    faceA.appendChild(front);

    // CARA B: [missions | segells]
    var faceB = agenciaEl('div', 'ag-face');
    var mis = agenciaEl('div', 'ag-half');
    mis.appendChild(agenciaEl('h3', '', 'Missions del dia'));
    var mg = agenciaEl('div', 'ag-missions');
    for (var s = 1; s <= u.sessions; s++) {
        var cell = agenciaEl('div', 'ag-mission' + (data[u.prefixMissio + s] ? ' ag-got' : ''));
        cell.appendChild(agenciaEl('span', 'ag-mission-n', 'S' + s));
        cell.appendChild(agenciaEl('span', 'ag-mission-mark'));
        mg.appendChild(cell);
    }
    mis.appendChild(mg);
    mis.appendChild(agenciaEl('p', 'ag-small', 'El professorat posa un segell o la signatura quan la missió del dia s\'ha complit.'));

    var seg = agenciaEl('div', 'ag-half');
    seg.appendChild(agenciaEl('h3', '', 'Segells'));
    var sg = agenciaEl('div', 'ag-stamps' + (u.segells.length > 8 ? ' ag-stamps-compact' : ''));
    var grupAct = null;
    u.segells.forEach(function (x) {
        if (x.grup && x.grup !== grupAct) {
            grupAct = x.grup;
            sg.appendChild(agenciaEl('h4', 'ag-stamps-group', x.grup));
        }
        var c = agenciaEl('div', 'ag-stamp' + (data[x.key] ? ' ag-got' : ''));
        var circle = agenciaEl('span', 'ag-stamp-circle');
        circle.innerHTML = '<i class="fas ' + x.icon + '" aria-hidden="true"></i>';
        c.appendChild(circle);
        c.appendChild(agenciaEl('span', 'ag-stamp-name', x.nom));
        c.appendChild(agenciaEl('span', 'ag-stamp-s', x.sessio));
        sg.appendChild(c);
    });
    seg.appendChild(sg);
    var tot = agenciaEl('p', 'ag-total');
    tot.innerHTML = 'Segells: <strong class="ag-only-digital">' + nSeg + '</strong><span class="ag-only-blank">____</span> / ' + u.segells.length;
    seg.appendChild(tot);
    faceB.appendChild(mis);
    faceB.appendChild(seg);

    sheet.appendChild(faceA);
    sheet.appendChild(faceB);

    // CARA C (opcional): blocs de resposta individual del circuit d'estacions
    if (u.blocs) {
        var faceC = agenciaEl('div', 'ag-face ag-face-full');
        var bl = agenciaEl('div', 'ag-half');
        bl.appendChild(agenciaEl('h3', '', 'Circuit d\'estacions: les meues respostes (abans de la posada en comú)'));
        var t = agenciaEl('table', 'ag-blocs');
        t.innerHTML = '<thead><tr><th>Bloc</th><th>Estació</th><th>Pregunta 1 (5 punts)</th><th>Pregunta 2 (5 punts)</th><th>Nota</th></tr></thead>';
        var tb = agenciaEl('tbody');
        u.blocs.forEach(function (b) {
            var tr = agenciaEl('tr');
            tr.appendChild(agenciaEl('td', 'ag-blocs-id', b[0]));
            tr.appendChild(agenciaEl('td', 'ag-blocs-est', b[1]));
            tr.appendChild(agenciaEl('td', '', b[2]));
            tr.appendChild(agenciaEl('td', '', b[3]));
            tr.appendChild(agenciaEl('td', 'ag-blocs-nota', '/10'));
            tb.appendChild(tr);
        });
        t.appendChild(tb);
        bl.appendChild(t);
        bl.appendChild(agenciaEl('p', 'ag-small', 'Primer contesta tu sol/a (5 min); després el grup escriu la resposta consensuada en la fitxa de grup (4 min).'));
        faceC.appendChild(bl);
        sheet.appendChild(faceC);
    }
    root.appendChild(sheet);
}

// --------------------------------------------------------------- DIPLOMA
function agenciaDiploma(root) {
    var u = AGENCIA_UNITATS[agenciaUnitat()];
    var data = agenciaGet();
    var nSeg = u.segells.filter(function (s) { return data[s.key]; }).length;
    root.innerHTML = '';

    var ctr = agenciaEl('div', 'ag-controls ag-noprint');
    var nomL = agenciaEl('label', 'ag-field');
    nomL.appendChild(agenciaEl('span', '', 'Nom d\'agent'));
    var nom = document.createElement('input');
    nom.type = 'text';
    nom.className = 'form-control';
    nom.value = agenciaPerfil('nom');
    nomL.appendChild(nom);
    var rL = agenciaEl('label', 'ag-field');
    rL.appendChild(agenciaEl('span', '', 'Rang'));
    var sel = document.createElement('select');
    sel.className = 'form-control';
    var cur = agenciaRang(u, nSeg, data);
    u.rangs.forEach(function (r) {
        var o = document.createElement('option');
        o.value = r.nom;
        o.textContent = r.nom + ' (' + r.desc + ')';
        if (r === cur) {
            o.selected = true;
        }
        sel.appendChild(o);
    });
    rL.appendChild(sel);
    var pr = agenciaEl('button', 'btn btn-primary btn-short');
    pr.type = 'button';
    pr.innerHTML = '<i class="fas fa-print" aria-hidden="true"></i> Imprimeix el diploma';
    pr.addEventListener('click', function () { window.print(); });
    ctr.appendChild(nomL);
    ctr.appendChild(rL);
    ctr.appendChild(pr);
    ctr.appendChild(agenciaEl('p', 'ag-small', 'Per a imprimir-ne un per a cada alumne, el professorat pot deixar el nom en blanc i escriure\'l a mà.'));
    root.appendChild(ctr);

    var d = agenciaEl('div', 'ag-diploma');
    var logo = document.createElement('img');
    logo.src = 'assets/unitats/ordinadors/agencia-ciberagents/agencia.svg';
    logo.alt = '';
    logo.className = 'ag-logo';
    d.appendChild(logo);
    d.appendChild(agenciaEl('p', 'ag-kicker', 'Agència de Ciberagents · Institut Píxel'));
    d.appendChild(agenciaEl('h2', 'ag-diploma-title', 'Diploma d\'agent'));
    d.appendChild(agenciaEl('p', 'ag-diploma-text', 'L\'Agència certifica que'));
    var n = agenciaEl('p', 'ag-diploma-name', nom.value || ' ');
    d.appendChild(n);
    d.appendChild(agenciaEl('p', 'ag-diploma-text', 'ha completat la formació «' + u.nom + '» i es gradua amb el rang de'));
    var r = agenciaEl('p', 'ag-diploma-rang', sel.value);
    d.appendChild(r);
    d.appendChild(agenciaEl('p', 'ag-diploma-quote', '«' + u.fraseFinal + '»'));
    var sig = agenciaEl('div', 'ag-diploma-sign');
    sig.appendChild(agenciaEl('span', '', 'Data: ' + new Date().toLocaleDateString('ca-ES')));
    sig.appendChild(agenciaEl('span', '', 'Cap d\'agència (professorat)'));
    d.appendChild(sig);
    root.appendChild(d);

    nom.addEventListener('input', function () {
        n.textContent = nom.value || ' ';
        agenciaPerfil('nom', nom.value);
    });
    sel.addEventListener('change', function () { r.textContent = sel.value; });
}

// -------------------------------------------------------------- MARCADOR
function agenciaMarcador(root) {
    var u = AGENCIA_UNITATS[agenciaUnitat()];
    var KEY = 'vf-agencia-marcador-' + agenciaUnitat();
    var st;
    try {
        st = JSON.parse(localStorage.getItem(KEY));
    } catch (e) {
        st = null;
    }
    if (!st) {
        st = { objectiu: u.objectiuClasse, esquadres: [] };
        for (var i = 1; i <= 6; i++) {
            st.esquadres.push({ nom: 'Esquadra ' + i, punts: 0 });
        }
    }
    var history = [];
    var save = function () {
        try {
            localStorage.setItem(KEY, JSON.stringify(st));
        } catch (e) {
            // res
        }
    };
    var accions = [
        { p: 3, t: 'Repte superat', i: 'fa-flag-checkered' },
        { p: 2, t: 'Ajuda a una altra esquadra', i: 'fa-hands-helping' },
        { p: 1, t: 'Torns i rols', i: 'fa-sync-alt' },
        { p: 1, t: 'Missió del dia', i: 'fa-user-secret' }
    ];

    var draw = function () {
        root.innerHTML = '';
        var total = st.esquadres.reduce(function (a, e) { return a + e.punts; }, 0);
        var pct = Math.min(100, Math.round(total / st.objectiu * 100));

        var cls = agenciaEl('div', 'ag-classe' + (total >= st.objectiu ? ' ag-classe-done' : ''));
        cls.appendChild(agenciaEl('p', 'ag-classe-label', 'Comptador de classe'));
        var big = agenciaEl('p', 'ag-classe-total');
        big.innerHTML = '<strong>' + total + '</strong> / ' + st.objectiu + ' punts';
        cls.appendChild(big);
        var bar = agenciaEl('div', 'ag-classe-bar');
        var fill = agenciaEl('span');
        fill.style.width = pct + '%';
        bar.appendChild(fill);
        cls.appendChild(bar);
        cls.appendChild(agenciaEl('p', 'ag-classe-msg', total >= st.objectiu
            ? '🎉 Objectiu aconseguit! La classe tria un premi col·lectiu per a la graduació.'
            : 'Si entre totes les esquadres arribem a l\'objectiu, la classe tria un premi per a la graduació.'));
        root.appendChild(cls);

        var grid = agenciaEl('div', 'ag-squads');
        st.esquadres.forEach(function (e, idx) {
            var c = agenciaEl('div', 'ag-squad');
            var name = document.createElement('input');
            name.type = 'text';
            name.className = 'ag-squad-name';
            name.value = e.nom;
            name.setAttribute('aria-label', 'Nom de l\'esquadra');
            name.addEventListener('change', function () { e.nom = name.value; save(); });
            c.appendChild(name);
            c.appendChild(agenciaEl('p', 'ag-squad-points', String(e.punts)));
            var btns = agenciaEl('div', 'ag-squad-btns ag-noprint');
            accions.forEach(function (a) {
                var b = agenciaEl('button', 'ag-squad-btn');
                b.type = 'button';
                b.title = a.t;
                b.innerHTML = '<i class="fas ' + a.i + '" aria-hidden="true"></i> +' + a.p + ' <span>' + a.t + '</span>';
                b.addEventListener('click', function () {
                    history.push([idx, a.p]);
                    e.punts += a.p;
                    save();
                    draw();
                });
                btns.appendChild(b);
            });
            c.appendChild(btns);
            grid.appendChild(c);
        });
        root.appendChild(grid);

        var tools = agenciaEl('div', 'ag-controls ag-noprint');
        var undo = agenciaEl('button', 'btn btn-primary btn-primary-inverse btn-short');
        undo.type = 'button';
        undo.innerHTML = '<i class="fas fa-undo" aria-hidden="true"></i> Desfés l\'últim';
        undo.disabled = history.length === 0;
        undo.addEventListener('click', function () {
            var h = history.pop();
            if (h) {
                st.esquadres[h[0]].punts -= h[1];
                save();
                draw();
            }
        });
        var add = agenciaEl('button', 'btn btn-primary btn-primary-inverse btn-short');
        add.type = 'button';
        add.innerHTML = '<i class="fas fa-plus" aria-hidden="true"></i> Afig esquadra';
        add.addEventListener('click', function () {
            st.esquadres.push({ nom: 'Esquadra ' + (st.esquadres.length + 1), punts: 0 });
            save();
            draw();
        });
        var rem = agenciaEl('button', 'btn btn-primary btn-primary-inverse btn-short');
        rem.type = 'button';
        rem.innerHTML = '<i class="fas fa-minus" aria-hidden="true"></i> Lleva l\'última';
        rem.addEventListener('click', function () {
            if (st.esquadres.length > 1) {
                vfConfirm('Segur que vols llevar l\'última esquadra?').then(function (si) {
                    if (si) {
                        st.esquadres.pop();
                        save();
                        draw();
                    }
                });
            }
        });
        var objL = agenciaEl('label', 'ag-field ag-field-inline');
        objL.appendChild(agenciaEl('span', '', 'Objectiu de classe:'));
        var obj = document.createElement('input');
        obj.type = 'number';
        obj.min = '10';
        obj.className = 'form-control';
        obj.value = st.objectiu;
        obj.addEventListener('change', function () {
            st.objectiu = Math.max(10, parseInt(obj.value, 10) || u.objectiuClasse);
            save();
            draw();
        });
        objL.appendChild(obj);
        var reset = agenciaEl('button', 'btn btn-primary btn-primary-inverse btn-short');
        reset.type = 'button';
        reset.innerHTML = '<i class="fas fa-trash-alt" aria-hidden="true"></i> Posa a zero';
        reset.addEventListener('click', function () {
            vfConfirm('Segur que vols posar tots els punts a zero?').then(function (si) {
                if (si) {
                    st.esquadres.forEach(function (e) { e.punts = 0; });
                    history = [];
                    save();
                    draw();
                }
            });
        });
        var fs = agenciaEl('button', 'btn btn-primary btn-short');
        fs.type = 'button';
        fs.innerHTML = '<i class="fas fa-expand" aria-hidden="true"></i> Pantalla completa';
        fs.addEventListener('click', function () {
            var el = document.getElementById('ag-marcador-wrap') || root;
            if (el.requestFullscreen) {
                el.requestFullscreen();
            }
        });
        [undo, add, rem, objL, reset, fs].forEach(function (x) { tools.appendChild(x); });
        root.appendChild(tools);
    };
    draw();
}
