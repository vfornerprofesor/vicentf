// «Remodela el perfil de Noa» (S9, A11 part 1). Perfil simulat de la xarxa
// inventada FotoNova amb interruptors de privacitat, canvi d'àlies, bio i
// avatar, vista «Mira'l com un desconegut» i botó «Captura» que descarrega
// una imatge PNG amb l'estat del perfil (per a l'entrega abans/després).
// Tot passa en el navegador; no es guarda res.
(function () {
    'use strict';

    var AVATARS = [
        { id: 'cara', ic: '🙂', nom: 'Foto de la cara de Noa', risc: true },
        { id: 'gat', ic: '🐱', nom: 'Gat dibuixat' },
        { id: 'astronauta', ic: '🧑‍🚀', nom: 'Astronauta' },
        { id: 'drac', ic: '🐲', nom: 'Drac' },
        { id: 'pilota', ic: '🏀', nom: 'Pilota de bàsquet' },
        { id: 'robot', ic: '🤖', nom: 'Robot' }
    ];

    var AJUSTOS = [
        { id: 'privat', nom: 'Compte privat', desc: 'Només et veuen els seguidors que aproves.' },
        { id: 'fotos', nom: 'Només seguidors aprovats veuen les fotos', desc: 'Ara mateix les veu tothom.' },
        { id: 'ubicacio', nom: 'Desactivar la ubicació en les publicacions', desc: 'Ara cada foto diu on estava Noa.' },
        { id: 'etiquetes', nom: 'Etiquetes amb aprovació', desc: 'Ningú et pot etiquetar sense que ho aproves.' },
        { id: 'missatges', nom: 'Filtrar missatges de desconeguts', desc: 'Els missatges de desconeguts van a una safata a part.' }
    ];

    var INICI = { alias: 'noa_gamer13', bio: 'Gamer 🎮 · 13 anys · Vila-sol · Nivell 87', avatar: 'cara' };

    var root, st;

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

    function avisAlias(a) {
        var low = a.toLowerCase();
        return /\bnoa|ferrer|soler|vila.?sol|pixel|píxel|13|20\d\d|19\d\d|\b1r\b|\beso\b/.test(low);
    }

    function avisBio(b) {
        var low = b.toLowerCase();
        return /\d+\s*anys|vila.?sol|institut|píxel|pixel|carrer|1r|tarongers|pavell/.test(low);
    }

    function reset() {
        st = { alias: INICI.alias, bio: INICI.bio, avatar: INICI.avatar, aj: {}, stranger: false };
    }

    function aplicats() {
        return AJUSTOS.filter(function (a) { return st.aj[a.id]; }).length;
    }

    function build() {
        root.innerHTML = '';
        var grid = el('div', 'pn-grid');
        st.view = el('div', 'pn-phone');
        var panel = el('div', 'pn-panel');
        grid.appendChild(st.view);
        grid.appendChild(panel);
        root.appendChild(grid);

        panel.appendChild(el('h3', '', '<i class="fas fa-cog" aria-hidden="true"></i> Configuració de privacitat'));
        st.progress = el('p', 'pn-progress');
        st.progress.setAttribute('aria-live', 'polite');
        panel.appendChild(st.progress);
        AJUSTOS.forEach(function (a) {
            var row = el('label', 'pn-switch');
            row.innerHTML = '<input type="checkbox" role="switch"><span class="pn-slider" aria-hidden="true"></span><span><strong></strong><small></small></span>';
            row.querySelector('strong').textContent = a.nom;
            row.querySelector('small').textContent = a.desc;
            var inp = row.querySelector('input');
            inp.checked = !!st.aj[a.id];
            inp.addEventListener('change', function () {
                st.aj[a.id] = inp.checked;
                paint();
            });
            panel.appendChild(row);
        });

        panel.appendChild(el('h3', '', '<i class="fas fa-user-edit" aria-hidden="true"></i> Àlies, bio i avatar'));
        var aL = el('label', 'pn-field', '<span>Àlies</span>');
        var aI = document.createElement('input');
        aI.type = 'text';
        aI.className = 'form-control';
        aI.value = st.alias;
        aI.addEventListener('input', function () {
            st.alias = aI.value.replace(/\s+/g, '_').slice(0, 24);
            paint();
        });
        aL.appendChild(aI);
        st.aWarn = el('p', 'pn-warn');
        aL.appendChild(st.aWarn);
        panel.appendChild(aL);

        var bL = el('label', 'pn-field', '<span>Bio</span>');
        var bI = document.createElement('textarea');
        bI.className = 'form-control';
        bI.rows = 2;
        bI.value = st.bio;
        bI.addEventListener('input', function () {
            st.bio = bI.value.slice(0, 120);
            paint();
        });
        bL.appendChild(bI);
        st.bWarn = el('p', 'pn-warn');
        bL.appendChild(st.bWarn);
        panel.appendChild(bL);

        var avs = el('div', 'pn-avatars');
        avs.setAttribute('role', 'radiogroup');
        avs.setAttribute('aria-label', 'Tria avatar');
        AVATARS.forEach(function (a) {
            var b = el('button', 'pn-av', '<span aria-hidden="true">' + a.ic + '</span>');
            b.type = 'button';
            b.setAttribute('role', 'radio');
            b.setAttribute('aria-label', a.nom);
            b.title = a.nom;
            b.addEventListener('click', function () {
                st.avatar = a.id;
                paint();
            });
            b.dataset.id = a.id;
            avs.appendChild(b);
        });
        panel.appendChild(avs);
        st.avWarn = el('p', 'pn-warn');
        panel.appendChild(st.avWarn);

        var btns = el('div', 'pn-btns');
        st.strangerBtn = el('button', 'btn btn-primary btn-short', '');
        st.strangerBtn.type = 'button';
        st.strangerBtn.addEventListener('click', function () {
            st.stranger = !st.stranger;
            paint();
        });
        var cap = el('button', 'btn btn-primary btn-primary-inverse btn-short', '<i class="fas fa-camera" aria-hidden="true"></i> Captura');
        cap.type = 'button';
        cap.addEventListener('click', captura);
        var rs = el('button', 'btn btn-primary btn-primary-inverse btn-short', '<i class="fas fa-undo" aria-hidden="true"></i> Torna al perfil inicial');
        rs.type = 'button';
        rs.addEventListener('click', function () {
            reset();
            build();
        });
        btns.appendChild(st.strangerBtn);
        btns.appendChild(cap);
        btns.appendChild(rs);
        panel.appendChild(btns);
        paint();
    }

    function avatarObj() {
        return AVATARS.filter(function (a) { return a.id === st.avatar; })[0];
    }

    function paint() {
        var n = aplicats();
        st.progress.innerHTML = '<i class="fas fa-shield-alt" aria-hidden="true"></i> Ajustos aplicats: <strong>' + n + ' de 5</strong>' + (n === 5 ? ' · Escut activat! 🛡️' : '');
        st.aWarn.innerHTML = avisAlias(st.alias) ? '<i class="fas fa-exclamation-triangle" aria-hidden="true"></i> Compte: aquest àlies encara diu massa de Noa.' : '<i class="fas fa-check" aria-hidden="true"></i> Àlies segur.';
        st.aWarn.className = 'pn-warn ' + (avisAlias(st.alias) ? 'pn-ko' : 'pn-ok');
        st.bWarn.innerHTML = avisBio(st.bio) ? '<i class="fas fa-exclamation-triangle" aria-hidden="true"></i> La bio dona pistes (edat, poble o centre).' : '<i class="fas fa-check" aria-hidden="true"></i> Bio sense dades personals.';
        st.bWarn.className = 'pn-warn ' + (avisBio(st.bio) ? 'pn-ko' : 'pn-ok');
        var av = avatarObj();
        st.avWarn.innerHTML = av.risc ? '<i class="fas fa-exclamation-triangle" aria-hidden="true"></i> Una foto de la cara permet reconéixer Noa pel carrer.' : '<i class="fas fa-check" aria-hidden="true"></i> Avatar sense cara ni lloc identificable.';
        st.avWarn.className = 'pn-warn ' + (av.risc ? 'pn-ko' : 'pn-ok');
        root.querySelectorAll('.pn-av').forEach(function (b) {
            b.classList.toggle('pn-av-on', b.dataset.id === st.avatar);
            b.setAttribute('aria-checked', b.dataset.id === st.avatar ? 'true' : 'false');
        });
        st.strangerBtn.innerHTML = st.stranger
            ? '<i class="fas fa-user" aria-hidden="true"></i> Torna a la vista de Noa'
            : '<i class="fas fa-user-secret" aria-hidden="true"></i> Mira\'l com un desconegut';
        drawPhone();
    }

    function drawPhone() {
        var v = st.view;
        var av = avatarObj();
        var locked = st.stranger && st.aj.privat;
        var hideFotos = st.stranger && (st.aj.privat || st.aj.fotos);
        v.innerHTML = '';
        v.classList.toggle('pn-stranger', st.stranger);
        var bar = el('div', 'pn-bar', '<strong>FotoNova</strong><span>' + (st.stranger ? '<i class="fas fa-user-secret" aria-hidden="true"></i> Vista de desconegut' : '<i class="fas fa-user" aria-hidden="true"></i> Vista de Noa') + '</span>');
        v.appendChild(bar);
        var head = el('div', 'pn-head');
        head.innerHTML = '<span class="pn-avatar" aria-hidden="true">' + av.ic + '</span><div><p class="pn-alias"></p><p class="pn-stats"><strong>1.240</strong> seguidors · <strong>1.100</strong> seguits</p></div>';
        head.querySelector('.pn-alias').textContent = '@' + st.alias + (st.aj.privat ? ' 🔒' : '');
        v.appendChild(head);
        v.appendChild(el('p', 'pn-bio', esc(st.bio)));
        if (locked) {
            v.appendChild(el('div', 'pn-locked', '<i class="fas fa-lock" aria-hidden="true"></i><p><strong>Aquest compte és privat</strong><br>Segueix-lo per a veure les seues fotos.</p>'));
        } else if (hideFotos) {
            v.appendChild(el('div', 'pn-locked', '<i class="fas fa-images" aria-hidden="true"></i><p>Només els seguidors aprovats poden veure les fotos.</p>'));
        } else {
            var posts = [
                ['🏀', 'Entrenament dimarts i dijous a les 17:00, ja n\'estic farta de córrer 😅', 'Pavelló Municipal de Vila-sol', 'Samarreta «Institut Píxel · Bàsquet · 1r ESO»'],
                ['🏠', 'Casa dolça casa', 'Carrer dels Tarongers, Vila-sol', 'Es veu el número 12 del portal'],
                ['🐶', 'Passejant el Bruno #diumenge', 'Parc de la Fonteta', '']
            ];
            var g = el('div', 'pn-posts');
            posts.forEach(function (p) {
                var c = el('div', 'pn-post');
                c.innerHTML = '<span class="pn-post-img" aria-hidden="true">' + p[0] + '</span><p></p>';
                c.querySelector('p').textContent = p[1];
                if (!st.aj.ubicacio) {
                    c.appendChild(el('p', 'pn-loc', '<i class="fas fa-map-marker-alt" aria-hidden="true"></i> ' + esc(p[2])));
                }
                if (p[3]) {
                    c.appendChild(el('p', 'pn-detail', '<i class="fas fa-eye" aria-hidden="true"></i> ' + esc(p[3])));
                }
                g.appendChild(c);
            });
            v.appendChild(g);
        }
        if (st.stranger) {
            var dm = el('div', 'pn-dm');
            dm.innerHTML = st.aj.missatges
                ? '<i class="fas fa-filter" aria-hidden="true"></i> Si li escrius, el missatge anirà a «Sol·licituds»: Noa decidix si el llig.'
                : '<i class="fas fa-envelope-open" aria-hidden="true"></i> Pots escriure-li directament: el missatge li arriba al moment.';
            v.appendChild(dm);
            var tg = el('div', 'pn-dm');
            tg.innerHTML = st.aj.etiquetes
                ? '<i class="fas fa-tag" aria-hidden="true"></i> Si l\'etiquetes, Noa ho haurà d\'aprovar.'
                : '<i class="fas fa-tag" aria-hidden="true"></i> Pots etiquetar-la en qualsevol foto sense que ho aprove.';
            v.appendChild(tg);
        }
    }

    // Dibuixa en un llenç un resum del perfil i el descarrega com a PNG.
    function captura() {
        var c = document.createElement('canvas');
        c.width = 700;
        c.height = 520;
        var x = c.getContext('2d');
        var css = getComputedStyle(document.documentElement);
        var col = function (v, d) { return (css.getPropertyValue(v) || d).trim(); };
        x.fillStyle = col('--white-color', '#fff');
        x.fillRect(0, 0, 700, 520);
        x.fillStyle = col('--main-color', '#6d5fb3');
        x.fillRect(0, 0, 700, 60);
        x.fillStyle = col('--white-color', '#fff');
        x.font = 'bold 26px sans-serif';
        x.fillText('FotoNova · captura del perfil', 20, 40);
        x.font = '60px sans-serif';
        x.fillText(avatarObj().ic, 24, 140);
        x.fillStyle = col('--black-color', '#222');
        x.font = 'bold 28px sans-serif';
        x.fillText('@' + st.alias, 110, 110);
        x.font = '18px sans-serif';
        x.fillText(st.bio.slice(0, 60), 110, 140);
        x.font = 'bold 20px sans-serif';
        x.fillText('Ajustos de privacitat (' + aplicats() + '/5)', 24, 200);
        x.font = '18px sans-serif';
        AJUSTOS.forEach(function (a, i) {
            x.fillStyle = st.aj[a.id] ? col('--ok-color', '#2f7d4f') : col('--ko-color', '#b3392f');
            x.fillText((st.aj[a.id] ? '✔ ' : '✘ ') + a.nom, 34, 235 + i * 32);
        });
        x.fillStyle = col('--black-color', '#222');
        x.fillText('Àlies: ' + (avisAlias(st.alias) ? 'encara diu massa' : 'segur'), 34, 415);
        x.fillText('Bio: ' + (avisBio(st.bio) ? 'té dades personals' : 'sense dades personals'), 34, 445);
        x.fillText('Avatar: ' + avatarObj().nom, 34, 475);
        x.fillStyle = col('--grey-color', '#555');
        x.font = '14px sans-serif';
        x.fillText('Simulació educativa · ' + new Date().toLocaleString('ca-ES'), 24, 505);
        c.toBlob(function (b) {
            var a = document.createElement('a');
            a.href = URL.createObjectURL(b);
            a.download = 'perfil-noa-' + (aplicats() === 0 ? 'abans' : 'despres') + '.png';
            document.body.appendChild(a);
            a.click();
            a.remove();
        });
    }

    function init() {
        root = document.getElementById('joc-perfil');
        if (!root) {
            return;
        }
        root.classList.add('pn-game');
        reset();
        build();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
