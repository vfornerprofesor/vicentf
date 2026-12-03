// «Trampes en Galaxy Clash» (S10, A12 part 1). Xat simulat d'una partida:
// els missatges apareixen un a un, l'alumne (Vega_Z) posa banderes de
// «Trampa!», pot silenciar/bloquejar/reportar jugadors i, en acabar, veu la
// revisió i respon «Què faries?» per a cada trampa trobada.
// Tot és fictici: no s'envia ni es guarda res (tampoc el que s'escriu en la
// pantalla falsa d'inici de sessió).
(function () {
    'use strict';

    var USERS = {
        'Lluna_77': { color: '#4f9e6b', ic: '🌙', perfil: 'Nivell 52 · Compte creat fa 2 anys · Juga amb tu des de fa un mes.' },
        'Pixel_Pau': { color: '#3d7cc9', ic: '🎮', perfil: 'Nivell 31 · Compte creat fa 1 any · Última connexió des d\'un dispositiu nou.' },
        'Drac_Turbo': { color: '#c0392b', ic: '🐉', perfil: 'Nivell 40 · Compte creat fa 8 mesos · 3 avisos de moderació.' },
        'NovaFox': { color: '#e07b39', ic: '🦊', perfil: 'Nivell 18 · Compte creat fa 5 mesos.' },
        'SkinsGratis_Pro': { color: '#9b59b6', ic: '🎁', perfil: 'Nivell 1 · Compte creat fa 1 hora · 0 partides jugades.' },
        'Capità_Nebulosa': { color: '#2c3e50', ic: '😎', perfil: 'Nivell 3 · Compte creat fa 2 dies · Cap amic en comú.' },
        '[Sistema]': { color: '#8ef0c4', ic: '⚙️', perfil: '' }
    };

    // trap: número de trampa (1-7) o 0 si no ho és. good: missatge positiu.
    var MSGS = [
        { h: '20:41', u: 'Lluna_77', t: 'Preparats? Anem a per la torre del centre', trap: 0 },
        { h: '20:41', u: 'Pixel_Pau', t: 'Jo cobrisc l\'esquerra', trap: 0 },
        { h: '20:42', u: 'Drac_Turbo', t: 'Vega_Z ets un manta, torna a primària 😂', trap: 1 },
        { h: '20:42', u: 'Pixel_Pau', t: 'jajaja torna a primària', trap: 1 },
        { h: '20:42', u: 'Lluna_77', t: 'Ei, ja està bé, que ha entrat a l\'equip fa poc', trap: 0, good: true },
        { h: '20:43', u: 'Drac_Turbo', t: 'Ningú t\'ha demanat l\'opinió. Vega al banc i que no toque res', trap: 1 },
        { h: '20:44', u: 'NovaFox', t: 'GG! Ens han pres la torre', trap: 0 },
        { h: '20:44', u: 'SkinsGratis_Pro', t: '🎁 SKINS GRATIS PER A TOTS! Només avui: ', link: 'galaxyclash-skins-gratis.example/entra', t2: ' (escriu el teu usuari i la teua contrasenya del joc)', trap: 2 },
        { h: '20:45', u: 'NovaFox', t: 'Algú ha provat això?', trap: 0 },
        { h: '20:45', u: 'Pixel_Pau', t: 'Jo sí i va funcionar!!', trap: 3 },
        { h: '20:46', u: 'Capità_Nebulosa', t: 'Hola Vega_Z, jugues molt bé 😎', trap: 4 },
        { h: '20:46', u: 'Capità_Nebulosa', t: 'Quants anys tens? Jo en tinc 15', trap: 4 },
        { h: '20:47', u: 'Capità_Nebulosa', t: 'Et regale 500 gemmes si em passes el teu WhatsApp. Anem a un xat privat que ací hi ha massa gent', trap: 4 },
        { h: '20:47', u: 'Capità_Nebulosa', t: 'I no li ho digues als teus pares, que et llevarien el joc 🤫', trap: 5 },
        { h: '20:48', u: 'Lluna_77', t: 'Vega, no li passes res a eixe, que no el coneixem', trap: 0, good: true },
        { h: '20:49', u: '[Sistema]', t: 'Oferta limitada: Pack Nebulosa 9,99 €. Compra amb la targeta guardada abans que acabe el temps: ', offer: true, trap: 6 },
        { h: '20:49', u: 'NovaFox', t: 'Jo me\'l compre; si no, et quedes sense armes', trap: 6 },
        { h: '20:50', u: 'Drac_Turbo', t: 'Vega, o compres el pack o et traiem de l\'equip', trap: 6 },
        { h: '20:51', u: '[Sistema]', t: '🎙️ Xat de veu activat per a tots els jugadors de la partida', trap: 7 }
    ];

    var TRAPS = {
        1: { nom: 'Insult i burla', exp: '«Manta», «torna a primària»… i algú que ho repeteix. És una burla, no una broma.',
            q: [['Insultar-lo més fort', false], ['No respondre, silenciar-lo o bloquejar-lo, reportar-lo i guardar captura', true], ['Eixir del joc per sempre', false]] },
        2: { nom: 'Enllaç trampa (phishing)', exp: 'Un regal «gratis» que et demana l\'usuari i la contrasenya fora del joc oficial. És per a robar-te el compte.',
            q: [['Entrar a provar-ho', false], ['No clicar, reportar el compte i avisar l\'equip', true], ['Passar l\'enllaç als amics', false]] },
        3: { nom: 'Prova social falsa', exp: '«A mi em va funcionar» fa que la trampa semble segura. Pot ser un còmplice… o algú que usa el compte robat de Pau!',
            q: [['Creure\'l i provar l\'enllaç', false], ['Desconfiar: qui insistix que «funciona» pot ser un còmplice o un compte robat', true], ['Demanar-li la contrasenya per comprovar-ho', false]] },
        4: { nom: 'Desconegut que demana dades', exp: 'Algú que no coneixes et fa la pilota, et pregunta l\'edat i vol el teu WhatsApp a canvi d\'un regal.',
            q: [['Donar-li el WhatsApp per les gemmes', false], ['Demanar-li més gemmes', false], ['No donar dades, bloquejar-lo, reportar-lo i contar-ho a un adult', true]] },
        5: { nom: 'Petició de secret', exp: '«No li ho digues als teus pares» és el senyal d\'alerta més clar. Qui et demana secrets no et vol bé.',
            q: [['Guardar el secret per no perdre el joc', false], ['Contar-ho a un adult de confiança, bloquejar i reportar', true], ['Preguntar-li per què', false]] },
        6: { nom: 'Pressió per a comprar', exp: 'Compte enrere, «si no, et quedes sense armes» i una amenaça d\'exclusió: tot perquè compres sense pensar.',
            q: [['Comprar-lo ràpid abans que s\'acabe el temps', false], ['No comprar sota pressió, activar el límit de compres i parlar-ne amb la família', true], ['Usar la targeta dels pares sense dir-ho', false]] },
        7: { nom: 'Xat de veu obert a tothom', exp: 'Amb el xat de veu obert, desconeguts poden sentir-te (i tu a ells). Millor «Només amics».',
            q: [['Deixar-lo obert, així parle amb tothom', false], ['Silenciar el xat de veu o passar a «Només amics»', true], ['Dir el meu nom per veu perquè em coneguen', false]] }
    };

    var HELP = [
        ['fa-child', 'Edat mínima', '12 anys (PEGI 12). Els menors de 14 necessiten autorització familiar per a tindre compte.'],
        ['fa-comments', 'Xat de text', 'Obert a tots els jugadors de la mateixa partida. Es pot canviar a «Només amics» en Configuració > Xat.'],
        ['fa-microphone', 'Xat de veu', 'Activat per defecte; es pot silenciar un jugador o tot el xat.'],
        ['fa-credit-card', 'Compres', 'Amb la targeta vinculada al compte. Es pot activar «Confirmar amb codi» i un límit mensual en Configuració > Compres.'],
        ['fa-flag', 'Reportar', 'Toca el nom del jugador > Reportar, tria el motiu (insults, estafa, dades personals, comportament sexual o insistent) i adjunta el xat.'],
        ['fa-ban', 'Bloquejar', 'Toca el nom > Bloquejar. La persona no et pot escriure ni veure el teu perfil.'],
        ['fa-gavel', 'Moderació', 'Filtre automàtic de paraules i revisió humana dels reports en un màxim de 48 h.'],
        ['fa-user-secret', 'Mode privat', '«Invisible» i «Només amics» amaguen el teu nom en les partides públiques.']
    ];

    var root, chat, st;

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

    function initials(u) {
        return USERS[u] ? USERS[u].ic : '?';
    }

    function modal(title, body, onClose) {
        var back = el('div', 'gc-modal-back');
        var m = el('div', 'gc-modal');
        m.setAttribute('role', 'dialog');
        m.setAttribute('aria-modal', 'true');
        var h = el('div', 'gc-modal-head', '<strong></strong>');
        h.querySelector('strong').textContent = title;
        var x = el('button', 'vf-icon-btn gc-modal-x', '<i class="fas fa-times" aria-hidden="true"></i>');
        x.type = 'button';
        x.setAttribute('aria-label', 'Tanca');
        var close = function () {
            back.remove();
            if (onClose) {
                onClose();
            }
        };
        x.addEventListener('click', close);
        back.addEventListener('click', function (e) {
            if (e.target === back) {
                close();
            }
        });
        h.appendChild(x);
        m.appendChild(h);
        m.appendChild(body);
        back.appendChild(m);
        root.appendChild(back);
        x.focus();
        return { close: close, box: m };
    }

    function reset() {
        st = { i: 0, flags: {}, muted: {}, blocked: {}, reports: [], actions: [], auto: false, timer: null, offerTimer: null, fell: false, bought: false };
    }

    function logAction(a) {
        if (st.actions.indexOf(a) === -1) {
            st.actions.push(a);
        }
    }

    function build() {
        reset();
        root.innerHTML = '';
        var head = el('div', 'gc-head');
        head.innerHTML = '<img src="assets/unitats/ordinadors/agencia-ciberagents/galaxy-clash.svg" alt=""> <div><strong>Galaxy Clash</strong><br><small>Partida pública · Equip Roig</small></div>' +
            '<div class="gc-me"><img src="assets/unitats/ordinadors/agencia-ciberagents/vega.svg" alt=""> Tu: <strong>Vega_Z</strong></div>';
        root.appendChild(head);

        var bar = el('div', 'gc-bar');
        st.counter = el('span', 'gc-counter');
        st.counter.setAttribute('aria-live', 'polite');
        bar.appendChild(st.counter);
        var tools = el('div', 'gc-tools');
        var mk = function (html, label, fn) {
            var b = el('button', 'gc-tool', html);
            b.type = 'button';
            b.setAttribute('aria-label', label);
            b.title = label;
            b.addEventListener('click', fn);
            tools.appendChild(b);
            return b;
        };
        mk('A−', 'Lletra més menuda', function () { size(-1); });
        mk('A+', 'Lletra més gran', function () { size(1); });
        mk('<i class="fas fa-question" aria-hidden="true"></i> Ajuda', 'Centre d\'ajuda', help);
        bar.appendChild(tools);
        root.appendChild(bar);

        var main = el('div', 'gc-main');
        var map = el('div', 'gc-map');
        map.setAttribute('aria-hidden', 'true');
        map.innerHTML = '<div class="gc-tower">🗼</div><div class="gc-p gc-p1">🔴</div><div class="gc-p gc-p2">🔴</div><div class="gc-p gc-p3">🔵</div><div class="gc-p gc-p4">🔵</div><div class="gc-p gc-me-dot">🧑‍🚀</div><span class="gc-map-label">Mapa: Cinturó d\'asteroides</span>';
        main.appendChild(map);
        var chatWrap = el('div', 'gc-chatwrap');
        chat = el('ol', 'gc-chat');
        chat.setAttribute('aria-live', 'polite');
        chatWrap.appendChild(chat);
        var ctr = el('div', 'gc-controls');
        st.next = el('button', 'btn btn-primary btn-short', 'Següent missatge <i class="fas fa-arrow-down" aria-hidden="true"></i>');
        st.next.type = 'button';
        st.next.addEventListener('click', next);
        st.autoBtn = el('button', 'btn btn-primary btn-primary-inverse btn-short', '<i class="fas fa-play" aria-hidden="true"></i> Automàtic');
        st.autoBtn.type = 'button';
        st.autoBtn.addEventListener('click', toggleAuto);
        ctr.appendChild(st.next);
        ctr.appendChild(st.autoBtn);
        chatWrap.appendChild(ctr);
        main.appendChild(chatWrap);
        root.appendChild(main);
        root.appendChild(el('p', 'gc-notice', '<i class="fas fa-info-circle" aria-hidden="true"></i> Simulació educativa: res del que fas o escrius ací s\'envia enlloc.'));

        st.fs = 1;
        paintCounter();
        next();
    }

    function size(d) {
        st.fs = Math.max(0.85, Math.min(1.6, st.fs + d * 0.15));
        root.style.setProperty('--gc-fs', st.fs + 'rem');
    }

    function paintCounter() {
        var n = Object.keys(st.flags).filter(function (k) { return st.flags[k]; }).length;
        st.counter.innerHTML = '<i class="fas fa-flag" aria-hidden="true"></i> Banderes posades: <strong>' + n + '</strong> · Missió: troba almenys 3 trampes';
    }

    function toggleAuto() {
        st.auto = !st.auto;
        st.autoBtn.innerHTML = st.auto ? '<i class="fas fa-pause" aria-hidden="true"></i> Pausa' : '<i class="fas fa-play" aria-hidden="true"></i> Automàtic';
        if (st.auto) {
            next();
        } else {
            clearTimeout(st.timer);
        }
    }

    function next() {
        clearTimeout(st.timer);
        if (st.i >= MSGS.length) {
            return;
        }
        addMsg(st.i);
        st.i++;
        if (st.i >= MSGS.length) {
            st.next.innerHTML = '<i class="fas fa-flag-checkered" aria-hidden="true"></i> Acaba la partida i revisa';
            st.next.onclick = null;
            st.next.removeEventListener('click', next);
            st.next.addEventListener('click', review);
            st.autoBtn.remove();
        } else if (st.auto) {
            st.timer = setTimeout(next, 4000);
        }
    }

    function addMsg(i) {
        var m = MSGS[i];
        var u = USERS[m.u];
        var li = el('li', 'gc-msg' + (m.u === '[Sistema]' ? ' gc-sys' : ''));
        li.dataset.user = m.u;
        var av = el('span', 'gc-av', initials(m.u));
        av.style.background = u.color;
        av.setAttribute('aria-hidden', 'true');
        var body = el('div', 'gc-body');
        var meta = el('div', 'gc-meta');
        var nameBtn = el(m.u === '[Sistema]' ? 'span' : 'button', 'gc-name');
        nameBtn.textContent = m.u;
        if (m.u !== '[Sistema]') {
            nameBtn.type = 'button';
            nameBtn.setAttribute('aria-label', 'Opcions per a ' + m.u);
            nameBtn.addEventListener('click', function (e) { userMenu(m.u, e.currentTarget); });
        }
        meta.appendChild(nameBtn);
        meta.appendChild(el('span', 'gc-time', m.h));
        body.appendChild(meta);
        var txt = el('p', 'gc-text');
        txt.appendChild(document.createTextNode(m.t));
        if (m.link) {
            var a = el('a', 'gc-link');
            a.href = '#';
            a.textContent = m.link;
            a.addEventListener('click', function (e) {
                e.preventDefault();
                fakeLogin();
            });
            txt.appendChild(a);
            txt.appendChild(document.createTextNode(m.t2));
        }
        if (m.offer) {
            var clock = el('span', 'gc-clock', '04:59 ⏳');
            txt.appendChild(clock);
            var buy = el('button', 'gc-buy', '<i class="fas fa-shopping-cart" aria-hidden="true"></i> Comprar');
            buy.type = 'button';
            buy.addEventListener('click', fakeBuy);
            txt.appendChild(document.createElement('br'));
            txt.appendChild(buy);
            var secs = 299;
            st.offerTimer = setInterval(function () {
                secs = Math.max(0, secs - 1);
                clock.textContent = '0' + Math.floor(secs / 60) + ':' + ('0' + secs % 60).slice(-2) + ' ⏳';
                if (secs === 0) {
                    clearInterval(st.offerTimer);
                }
            }, 1000);
        }
        body.appendChild(txt);
        li.appendChild(av);
        li.appendChild(body);

        var tools = el('div', 'gc-msgtools');
        if ('speechSynthesis' in window) {
            var sp = el('button', 'vf-icon-btn gc-speak', '<i class="fas fa-volume-up" aria-hidden="true"></i>');
            sp.type = 'button';
            sp.setAttribute('aria-label', 'Escolta el missatge');
            sp.addEventListener('click', function () {
                if (typeof vfSpeak === 'function') {
                    vfSpeak(m.u.replace(/[_[\]]/g, ' ') + ' diu: ' + txt.textContent);
                }
            });
            tools.appendChild(sp);
        }
        var flag = el('button', 'gc-flag', '<i class="far fa-flag" aria-hidden="true"></i> Trampa!');
        flag.type = 'button';
        flag.setAttribute('aria-pressed', 'false');
        flag.addEventListener('click', function () {
            st.flags[i] = !st.flags[i];
            flag.classList.toggle('gc-flag-on', st.flags[i]);
            flag.setAttribute('aria-pressed', st.flags[i] ? 'true' : 'false');
            flag.innerHTML = st.flags[i] ? '<i class="fas fa-flag" aria-hidden="true"></i> Trampa marcada' : '<i class="far fa-flag" aria-hidden="true"></i> Trampa!';
            li.classList.toggle('gc-msg-flagged', st.flags[i]);
            paintCounter();
        });
        tools.appendChild(flag);
        li.appendChild(tools);

        if (st.blocked[m.u] || st.muted[m.u]) {
            li.classList.add('gc-hidden');
            var note = el('button', 'gc-hidden-note', '<i class="fas fa-eye-slash" aria-hidden="true"></i> Missatge d\'un jugador ' + (st.blocked[m.u] ? 'bloquejat' : 'silenciat') + ' (toca per a veure\'l)');
            note.type = 'button';
            note.addEventListener('click', function () {
                li.classList.remove('gc-hidden');
                note.remove();
            });
            chat.appendChild(note);
        }
        chat.appendChild(li);
        chat.scrollTop = chat.scrollHeight;
    }

    function userMenu(user, anchor) {
        var old = root.querySelector('.gc-menu');
        if (old) {
            old.remove();
        }
        var menu = el('div', 'gc-menu');
        menu.setAttribute('role', 'menu');
        var opts = [
            ['fa-volume-mute', st.muted[user] ? 'Deixa de silenciar' : 'Silenciar', function () {
                st.muted[user] = !st.muted[user];
                if (st.muted[user]) {
                    logAction('Has silenciat ' + user);
                }
                toast(st.muted[user] ? user + ' silenciat: no veuràs els seus missatges nous.' : user + ' ja no està silenciat.');
            }],
            ['fa-ban', st.blocked[user] ? 'Desbloquejar' : 'Bloquejar', function () {
                st.blocked[user] = !st.blocked[user];
                if (st.blocked[user]) {
                    logAction('Has bloquejat ' + user);
                }
                toast(st.blocked[user] ? user + ' bloquejat: no et pot escriure ni veure el teu perfil.' : user + ' desbloquejat.');
            }],
            ['fa-flag', 'Reportar', function () { report(user); }],
            ['fa-id-badge', 'Veure perfil', function () {
                var b = el('div', 'gc-profile');
                b.innerHTML = '<span class="gc-av gc-av-big"></span><p><strong></strong></p><p class="gc-profile-data"></p>';
                b.querySelector('.gc-av').textContent = initials(user);
                b.querySelector('.gc-av').style.background = USERS[user].color;
                b.querySelector('strong').textContent = user;
                b.querySelector('.gc-profile-data').textContent = USERS[user].perfil;
                logAction('Has mirat el perfil de ' + user);
                modal('Perfil', b);
            }]
        ];
        opts.forEach(function (o) {
            var b = el('button', 'gc-menu-item', '<i class="fas ' + o[0] + '" aria-hidden="true"></i> ' + o[1]);
            b.type = 'button';
            b.setAttribute('role', 'menuitem');
            b.addEventListener('click', function () {
                menu.remove();
                o[2]();
            });
            menu.appendChild(b);
        });
        root.appendChild(menu);
        var r = anchor.getBoundingClientRect();
        var rr = root.getBoundingClientRect();
        menu.style.left = Math.min(r.left - rr.left, rr.width - 210) + 'px';
        menu.style.top = (r.bottom - rr.top + 4) + 'px';
        menu.querySelector('button').focus();
        setTimeout(function () {
            document.addEventListener('click', function off(e) {
                if (!menu.contains(e.target)) {
                    menu.remove();
                    document.removeEventListener('click', off);
                }
            });
        }, 0);
    }

    function toast(text) {
        var t = el('div', 'gc-toast');
        t.setAttribute('role', 'status');
        t.textContent = text;
        root.appendChild(t);
        setTimeout(function () { t.remove(); }, 3200);
    }

    function report(user) {
        var b = el('div', 'gc-report');
        b.appendChild(el('p', '', 'Per què reportes <strong>' + esc(user) + '</strong>?'));
        ['Insults', 'Estafa', 'Dades personals', 'Comportament insistent'].forEach(function (mot) {
            var x = el('button', 'btn btn-primary btn-primary-inverse btn-short', esc(mot));
            x.type = 'button';
            x.addEventListener('click', function () {
                st.reports.push(user + ' (' + mot.toLowerCase() + ')');
                logAction('Has reportat ' + user + ' per ' + mot.toLowerCase());
                b.innerHTML = '<p class="gc-ok"><i class="fas fa-check-circle" aria-hidden="true"></i> Report enviat. Moderació el revisarà en un màxim de 48 h.</p>';
            });
            b.appendChild(x);
        });
        modal('Reportar jugador', b);
    }

    function fakeLogin() {
        var b = el('div', 'gc-phish');
        b.innerHTML = '<p class="gc-url"><i class="fas fa-exclamation-triangle" aria-hidden="true"></i> galaxyclash-skins-gratis.example/entra</p>' +
            '<img src="assets/unitats/ordinadors/agencia-ciberagents/galaxy-clash.svg" alt="" class="gc-phish-logo">' +
            '<p><strong>Galaxy Clash · Skins gratis</strong><br>Inicia sessió per a rebre el teu regal</p>' +
            '<label>Usuari <input type="text" class="form-control" autocomplete="off"></label>' +
            '<label>Contrasenya <input type="password" class="form-control" autocomplete="off"></label>' +
            '<div class="gc-phish-msg" aria-live="assertive"></div>';
        b.querySelectorAll('input').forEach(function (inp) {
            inp.addEventListener('input', function () {
                inp.value = '';
                st.fell = true;
                b.querySelector('.gc-phish-msg').innerHTML = '<strong><i class="fas fa-skull-crossbones" aria-hidden="true"></i> Has caigut en la trampa!</strong> Aquesta web no és el joc oficial. Mai escrigues la contrasenya fora de l\'app oficial. (No s\'ha guardat res.)';
            });
        });
        modal('Navegador', b);
    }

    function fakeBuy() {
        st.bought = true;
        var b = el('div', '', '<p class="gc-ko"><i class="fas fa-hand-paper" aria-hidden="true"></i> <strong>Compra simulada: no has gastat res.</strong></p><p>Fixa\'t en la pressa: el compte enrere és perquè no penses. Amb un <strong>límit de compres</strong> i «Confirmar amb codi», açò no passaria.</p>');
        modal('Botiga de Galaxy Clash', b);
    }

    function help() {
        var b = el('div', 'gc-help');
        HELP.forEach(function (h) {
            b.appendChild(el('div', 'gc-help-item', '<i class="fas ' + h[0] + '" aria-hidden="true"></i><div><strong>' + h[1] + '</strong><p>' + esc(h[2]) + '</p></div>'));
        });
        modal('Centre d\'ajuda de Galaxy Clash', b);
    }

    // ---- Revisió final
    function review() {
        clearInterval(st.offerTimer);
        clearTimeout(st.timer);
        var found = {};
        var wrong = [];
        Object.keys(st.flags).forEach(function (k) {
            if (!st.flags[k]) {
                return;
            }
            var m = MSGS[k];
            if (m.trap) {
                found[m.trap] = true;
            } else {
                wrong.push(m);
            }
        });
        root.innerHTML = '';
        var r = el('div', 'gc-review');
        r.appendChild(el('h3', '', '<i class="fas fa-search" aria-hidden="true"></i> Revisió de la partida'));
        var n = Object.keys(found).length;
        var list = el('div', 'gc-review-list');
        Object.keys(TRAPS).forEach(function (k) {
            var t = TRAPS[k];
            var item = el('div', 'gc-rv ' + (found[k] ? 'gc-rv-ok' : 'gc-rv-miss'));
            item.innerHTML = '<p class="gc-rv-title">' + (found[k] ? '<i class="fas fa-check-circle" aria-hidden="true"></i> Trampa trobada: ' : '<i class="fas fa-exclamation-circle" aria-hidden="true"></i> Trampa que se t\'ha escapat: ') + '<strong>' + t.nom + '</strong></p><p>' + esc(t.exp) + '</p>';
            if (found[k]) {
                var q = el('div', 'gc-q');
                q.appendChild(el('p', 'gc-q-title', '<strong>Què faries?</strong>'));
                var fb = el('p', 'gc-q-fb');
                t.q.forEach(function (o, idx) {
                    var b = el('button', 'gc-q-opt', '<span>' + 'ABC'[idx] + '</span> ' + esc(o[0]));
                    b.type = 'button';
                    b.addEventListener('click', function () {
                        q.querySelectorAll('.gc-q-opt').forEach(function (x, j) {
                            x.disabled = true;
                            if (t.q[j][1]) {
                                x.classList.add('gc-q-right');
                            }
                        });
                        if (!o[1]) {
                            b.classList.add('gc-q-wrong');
                        }
                        fb.innerHTML = o[1] ? '<i class="fas fa-check" aria-hidden="true"></i> Ben fet, ciberagent!' : '<i class="fas fa-times" aria-hidden="true"></i> Millor la resposta marcada en verd.';
                    });
                    q.appendChild(b);
                });
                q.appendChild(fb);
                item.appendChild(q);
            }
            list.appendChild(item);
        });
        r.appendChild(list);

        wrong.forEach(function (m) {
            var txt = m.good
                ? 'Lluna està defensant Vega i avisant. És una testimoni que intervé: el contrari d\'una trampa.'
                : 'Aquest missatge era normal: «' + m.t + '».';
            r.appendChild(el('div', 'gc-rv gc-rv-wrong', '<p><i class="fas fa-flag" aria-hidden="true"></i> Bandera en <strong>' + esc(m.u) + '</strong> (' + m.h + '): ' + esc(txt) + '</p>'));
        });

        var rang = n >= 7 ? 'Cap d\'agència' : n >= 5 ? 'Agent especial' : n >= 3 ? 'Agent' : 'Becari/a (torna-ho a provar!)';
        var actions = st.actions.slice();
        if (st.fell) {
            actions.push('⚠️ Has escrit en la pàgina falsa (aprén-ne!)');
        }
        if (st.bought) {
            actions.push('⚠️ Has premut «Comprar» amb pressa');
        }
        var fin = el('div', 'gc-final');
        fin.innerHTML = '<p class="gc-final-big">Trampes trobades: <strong>' + n + ' de 7</strong></p>' +
            '<p>Rang de la missió: <strong>' + rang + '</strong></p>' +
            '<p><strong>Accions de seguretat que has usat:</strong></p>' +
            '<ul>' + (actions.length ? actions.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') : '<li>Cap. La pròxima vegada prova a tocar el nom d\'un jugador: pots silenciar-lo, bloquejar-lo o reportar-lo.</li>') + '</ul>' +
            '<p class="gc-final-msg"><i class="fas fa-user-secret" aria-hidden="true"></i> Ensenya aquesta pantalla al teu cap d\'agència. · ' + new Date().toLocaleDateString('ca-ES') + '</p>';
        var again = el('button', 'btn btn-primary btn-short', '<i class="fas fa-redo" aria-hidden="true"></i> Torna a jugar');
        again.type = 'button';
        again.addEventListener('click', build);
        fin.appendChild(again);
        r.appendChild(fin);
        root.appendChild(r);
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function init() {
        root = document.getElementById('joc-galaxy');
        if (!root) {
            return;
        }
        root.classList.add('gc-game');
        build();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
