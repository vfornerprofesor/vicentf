// Escape room «Fort Knox digital» (S7, A8). 5 portes: cada repte dona el
// codi que obri la porta següent. Compte enrere de 40 minuts, 2 pistes per
// esquadra (el professorat en pot afegir 2 més amb el seu codi) i pantalla
// final amb el temps. El progrés es guarda en el navegador (localStorage)
// per si es recarrega la pàgina.
//
// Els codis NO estan en clar en aquest fitxer (només el seu resum amb
// hash()): es poden trobar llegint el codi, però no a simple vista. Els
// codis i el codi de pistes extra estan en el document del professorat.
(function () {
    'use strict';

    var KEY = 'vf-fortknox-ds';
    var DURADA = 40 * 60;
    // hash() dels 5 codis i del codi del professorat per a pistes extra
    var H = [48722, 51606, 976336221, 65603, 63046625];
    var H_PROFE = 76143206;

    function hash(s) {
        var h = 0;
        for (var i = 0; i < s.length; i++) {
            h = (h * 31 + s.charCodeAt(i)) | 0;
        }
        return Math.abs(h);
    }

    var PORTES = [
        {
            nom: 'Phishing', icon: 'fa-fish',
            intro: 'Han arribat 5 missatges als comptes de Noa. Tres són falsos. Marqueu-los i digueu per què en cada un.',
            codi: 'El codi són els <strong>números dels 3 missatges falsos</strong>, de menor a major (sense espais).',
            pistes: ['Qui t\'escriu? Esperaves aquest missatge?', 'Mira si demana diners o contrasenya i si té pressa.'],
            build: function (box) {
                var msgs = [
                    ['sms', 'SMS', 'ExpressPaq: el teu paquet està retingut. Paga 1,99 € ací per a rebre\'l: expresspaq-envios.example'],
                    ['tutor', 'Missatge del tutor (canal oficial del centre)', 'Recordeu portar demà l\'autorització de l\'excursió signada.'],
                    ['mail', 'Correu', 'Has guanyat un mòbil! Només queden 24 h. Entra i escriu el teu usuari i contrasenya per a reclamar-lo.'],
                    ['game', 'Missatge del joc', 'Hem detectat un accés des d\'un altre país. Verifica ara o es tancarà el teu compte: galaxy-clash-seguretat.example'],
                    ['music', 'App de música (acabes de demanar el codi tu)', 'El teu codi de verificació és 482913. No el compartisques amb ningú.']
                ];
                var g = el('div', 'fk-msgs');
                msgs.forEach(function (m, i) {
                    var c = el('label', 'fk-msg');
                    c.innerHTML = '<span class="fk-msg-n">' + (i + 1) + '</span><span class="fk-msg-from"></span><span class="fk-msg-text"></span>' +
                        '<span class="fk-msg-mark"><input type="checkbox"> Fals</span><input type="text" class="form-control fk-why" placeholder="Per què?">';
                    c.querySelector('.fk-msg-from').textContent = m[1];
                    c.querySelector('.fk-msg-text').textContent = m[2];
                    var chk = c.querySelector('input[type=checkbox]');
                    chk.addEventListener('change', function () { c.classList.toggle('fk-msg-on', chk.checked); });
                    g.appendChild(c);
                });
                box.appendChild(g);
            }
        },
        {
            nom: 'Públic o privat?', icon: 'fa-user-lock',
            intro: 'Classifiqueu les 12 dades: <strong class="fk-v">Es pot compartir</strong> (verd), <strong class="fk-g">Depén</strong> (groc) o <strong class="fk-r">Mai en públic</strong> (roig).',
            codi: 'El codi és <strong>quantes dades heu posat de cada color</strong>, en aquest ordre: verd, groc, roig (sense espais).',
            pistes: ['Pregunta\'t: una persona desconeguda en pot fer mal ús?', 'Les que et situen en un lloc i a una hora són roges.'],
            build: function (box) {
                var dades = ['Malnom de joc', 'Avatar de dibuix', 'Videojoc preferit', 'Grup de música preferit', 'Nom de pila', 'Foto de la teua cara', 'Dia i mes del teu aniversari', 'Número de telèfon', 'Ubicació en directe', 'Foto amb la samarreta del centre', 'Adreça de casa', 'Contrasenya'];
                var g = el('div', 'fk-sort');
                // Ordre barrejat (fix) perquè els colors no isquen agrupats.
                [8, 0, 4, 11, 2, 6, 9, 1, 5, 3, 10, 7].map(function (n) { return dades[n]; }).forEach(function (d) {
                    var row = el('div', 'fk-sort-row');
                    row.appendChild(el('span', 'fk-sort-name', esc(d)));
                    var opts = el('span', 'fk-sort-opts');
                    [['v', 'fa-check', 'Compartir'], ['g', 'fa-question', 'Depén'], ['r', 'fa-times', 'Mai']].forEach(function (o) {
                        var b = el('button', 'fk-chip fk-chip-' + o[0], '<i class="fas ' + o[1] + '" aria-hidden="true"></i> ' + o[2]);
                        b.type = 'button';
                        b.addEventListener('click', function () {
                            opts.querySelectorAll('button').forEach(function (x) { x.classList.toggle('fk-on', x === b); });
                        });
                        opts.appendChild(b);
                    });
                    row.appendChild(opts);
                    g.appendChild(row);
                });
                box.appendChild(g);
            }
        },
        {
            nom: 'La foto que parla', icon: 'fa-camera-retro',
            intro: 'Noa va publicar aquesta foto amb el text «Passejant el Bruno 🐶 #diumenge». Només això. Però la foto diu molt més. Descarregueu-la, obriu-la amb el visor de metadades i esbrineu: <strong>qui</strong> la va fer, <strong>quin dia i a quina hora</strong>, <strong>amb quin mòbil</strong> i <strong>on</strong> (obriu el mapa).',
            codi: 'El codi és <strong>l\'hora en què es va fer la foto, sense els dos punts</strong> (4 xifres), seguida del <strong>nom del pantà</strong> on va passejar, tot junt.',
            pistes: ['Obriu la foto amb el visor de la pàgina o mireu-ne les propietats.', 'Busqueu el camp de la data: escriviu l\'hora i els minuts junts i, darrere, el nom que ix en el mapa.'],
            build: function (box) {
                var post = el('div', 'fk-noa-post');
                post.innerHTML = '<div class="fk-noa-head"><img src="assets/unitats/ordinadors/agencia-ciberagents/noa.svg" alt=""> <strong>@noa_gamer13</strong></div>' +
                    '<img class="fk-noa-img" src="assets/unitats/ordinadors/digitalitzacio-saludable/bruno_al_parc.jpg" alt="Un gos marró amb collar roig passejant amb corretja per la vora d\'un pantà">' +
                    '<p>Passejant el Bruno 🐶 #diumenge</p>';
                box.appendChild(post);
                var v = document.createElement('vf-exif');
                v.setAttribute('sample', 'assets/unitats/ordinadors/digitalitzacio-saludable/bruno_al_parc.jpg');
                box.appendChild(v);
                var t = el('div', 'fk-answers');
                ['Qui la va fer?', 'Quin dia i a quina hora?', 'Amb quin mòbil?', 'On? (lloc del mapa)'].forEach(function (q) {
                    var l = el('label', 'fk-answer');
                    l.appendChild(el('span', '', esc(q)));
                    var i = document.createElement('input');
                    i.type = 'text';
                    i.className = 'form-control';
                    l.appendChild(i);
                    t.appendChild(l);
                });
                box.appendChild(t);
            }
        },
        {
            nom: 'Detecta l\'engany', icon: 'fa-user-ninja',
            intro: 'Aquest perfil ha escrit a Noa. (a) Trobeu els <strong>6 senyals d\'alerta</strong>. (b) Trieu què faríeu.',
            codi: 'El codi són <strong>les lletres de les accions correctes</strong>, en ordre alfabètic.',
            pistes: ['Quines dades et demana?', 'Les accions correctes són tres: no hi parles, ho dius, i ho denuncies.'],
            build: function (box) {
                var p = el('div', 'fk-profile');
                p.innerHTML = '<div class="fk-profile-head"><span class="fk-stock" aria-hidden="true"><i class="fas fa-user-tie"></i></span><div><strong>Dani_Skins_14</strong><br><small>Compte creat fa 3 dies · 2 seguidors · 0 amics en comú</small><br><small><i class="fas fa-image" aria-hidden="true"></i> Foto de perfil: imatge de banc d\'imatges</small></div></div>' +
                    '<p class="fk-dm">«Hola! Jugues molt bé. Passa\'m la teua foto i on vius, que sóc del teu barri. Fes-ho ara i no li ho digues a ningú, ok?»</p>';
                box.appendChild(p);
                var signs = el('label', 'fk-answer');
                signs.appendChild(el('span', '', 'Senyals d\'alerta que veieu:'));
                var ta = document.createElement('textarea');
                ta.className = 'form-control';
                ta.rows = 3;
                signs.appendChild(ta);
                box.appendChild(signs);
                var acts = [['A', 'Enviar-li la foto perquè no es pense que sóc antipàtic.'], ['B', 'No respondre-li i bloquejar-lo.'], ['C', 'Quedar amb ell en persona per a conéixer-lo.'], ['D', 'Contar-ho a una persona adulta de confiança.'], ['E', 'Reportar el compte a la plataforma.']];
                var list = el('div', 'fk-acts');
                acts.forEach(function (a) {
                    var l = el('label', 'fk-act');
                    l.innerHTML = '<input type="checkbox"> <span class="fk-letter">' + a[0] + '</span> ' + esc(a[1]);
                    list.appendChild(l);
                });
                box.appendChild(list);
            }
        },
        {
            nom: 'Configura', icon: 'fa-sliders-h',
            intro: 'Ordeneu les 5 targetes per a protegir un compte (useu les fletxes).',
            codi: 'El codi són <strong>les 5 lletres en l\'ordre correcte</strong>.',
            pistes: ['El primer és entrar en la configuració; l\'últim, comprovar-ho.', 'Primer el compte, després qui el veu, i després qui et contacta.'],
            build: function (box) {
                var cards = [['A', 'Comprova el resultat mirant el perfil com si fores un desconegut.'], ['B', 'Obri la configuració i vés a Privacitat.'], ['C', 'Limita qui et pot enviar missatges.'], ['D', 'Activa el compte privat.'], ['E', 'Tria qui veu les teues fotos i qui et pot etiquetar.']];
                var ol = el('ol', 'fk-order');
                var paint = function () {
                    ol.querySelectorAll('li').forEach(function (li, i, all) {
                        li.querySelector('.fk-up').disabled = i === 0;
                        li.querySelector('.fk-down').disabled = i === all.length - 1;
                    });
                };
                cards.forEach(function (c) {
                    var li = el('li', 'fk-card');
                    li.innerHTML = '<span class="fk-letter">' + c[0] + '</span><span class="fk-card-text"></span>' +
                        '<button type="button" class="vf-icon-btn fk-up" aria-label="Puja"><i class="fas fa-arrow-up" aria-hidden="true"></i></button>' +
                        '<button type="button" class="vf-icon-btn fk-down" aria-label="Baixa"><i class="fas fa-arrow-down" aria-hidden="true"></i></button>';
                    li.querySelector('.fk-card-text').textContent = c[1];
                    li.querySelector('.fk-up').addEventListener('click', function () {
                        if (li.previousElementSibling) {
                            ol.insertBefore(li, li.previousElementSibling);
                            paint();
                        }
                    });
                    li.querySelector('.fk-down').addEventListener('click', function () {
                        if (li.nextElementSibling) {
                            ol.insertBefore(li.nextElementSibling, li);
                            paint();
                        }
                    });
                    ol.appendChild(li);
                });
                box.appendChild(ol);
                paint();
            }
        }
    ];

    var root, st, tick;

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

    function load() {
        try {
            st = JSON.parse(localStorage.getItem(KEY));
        } catch (e) {
            st = null;
        }
        if (!st) {
            st = { start: null, end: null, open: 0, pistes: 2, vistes: {} };
        }
    }

    function save() {
        try {
            localStorage.setItem(KEY, JSON.stringify(st));
        } catch (e) {
            // res
        }
    }

    function elapsed() {
        if (!st.start) {
            return 0;
        }
        return Math.floor(((st.end || Date.now()) - st.start) / 1000);
    }

    function fmt(s) {
        var neg = s < 0;
        s = Math.abs(s);
        return (neg ? '-' : '') + ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + s % 60).slice(-2);
    }

    function intro() {
        root.innerHTML = '';
        var w = el('div', 'fk-intro');
        w.innerHTML = '<div class="fk-vault" aria-hidden="true"><i class="fas fa-dungeon"></i></div>' +
            '<h3>Fort Knox digital</h3><p class="fk-alert"><i class="fas fa-exclamation-triangle" aria-hidden="true"></i> Alerta: algú intenta entrar en els comptes de Noa_Gamer. Tanqueu les cinc portes en 40 minuts.</p>' +
            '<ul class="fk-rules"><li><i class="fas fa-laptop" aria-hidden="true"></i> Un sol dispositiu per esquadra per a escriure els codis.</li><li><i class="fas fa-users" aria-hidden="true"></i> Repartiu rols: qui llig, qui apunta, qui busca, qui escriu.</li><li><i class="fas fa-lightbulb" aria-hidden="true"></i> Teniu <strong>2 pistes</strong> per a tota la partida.</li><li><i class="fas fa-redo" aria-hidden="true"></i> Si un codi no és correcte, podeu tornar-ho a provar sense penalització.</li></ul>';
        var go = el('button', 'btn btn-primary fk-start', '<i class="fas fa-play" aria-hidden="true"></i> Comença el compte enrere');
        go.type = 'button';
        go.addEventListener('click', function () {
            st.start = Date.now();
            save();
            game();
        });
        w.appendChild(go);
        root.appendChild(w);
    }

    function game() {
        root.innerHTML = '';
        var top = el('div', 'fk-top');
        st.timerEl = el('span', 'fk-timer');
        st.timerEl.setAttribute('role', 'timer');
        top.appendChild(st.timerEl);
        st.pistesEl = el('span', 'fk-pistes');
        top.appendChild(st.pistesEl);
        root.appendChild(top);

        var doors = el('ol', 'fk-doors');
        PORTES.forEach(function (p, i) {
            var state = i < st.open ? 'fk-door-done' : i === st.open ? 'fk-door-now' : 'fk-door-locked';
            var d = el('li', 'fk-door ' + state, '<i class="fas ' + (i < st.open ? 'fa-lock-open' : i === st.open ? p.icon : 'fa-lock') + '" aria-hidden="true"></i><span>Porta ' + (i + 1) + '</span>');
            d.setAttribute('aria-label', 'Porta ' + (i + 1) + (i < st.open ? ': oberta' : i === st.open ? ': actual' : ': tancada'));
            doors.appendChild(d);
        });
        root.appendChild(doors);

        st.stage = el('div', 'fk-stage');
        root.appendChild(st.stage);
        var foot = el('div', 'fk-foot');
        var extra = el('button', 'btn btn-primary btn-primary-inverse btn-short', '<i class="fas fa-chalkboard-teacher" aria-hidden="true"></i> Pistes extra (professorat)');
        extra.type = 'button';
        extra.addEventListener('click', function () {
            vfPrompt('Codi del professorat:').then(function (c) {
                if (c && hash(c.trim().toUpperCase()) === H_PROFE) {
                    st.pistes += 2;
                    save();
                    paintTop();
                } else if (c) {
                    vfAlert('Codi incorrecte.');
                }
            });
        });
        var rst = el('button', 'btn btn-primary btn-primary-inverse btn-short', '<i class="fas fa-trash-alt" aria-hidden="true"></i> Reinicia la partida');
        rst.type = 'button';
        rst.addEventListener('click', function () {
            vfConfirm('Segur que voleu començar de zero? Es perd el progrés.').then(function (si) {
                if (!si) {
                    return;
                }
                try {
                    localStorage.removeItem(KEY);
                } catch (e) {
                    // res
                }
                clearInterval(tick);
                load();
                intro();
            });
        });
        foot.appendChild(extra);
        foot.appendChild(rst);
        root.appendChild(foot);

        clearInterval(tick);
        tick = setInterval(paintTop, 1000);
        paintTop();

        if (st.open >= PORTES.length) {
            final();
        } else {
            porta(st.open);
        }
    }

    function paintTop() {
        var left = DURADA - elapsed();
        st.timerEl.innerHTML = '<i class="fas fa-stopwatch" aria-hidden="true"></i> ' + (left >= 0 ? 'Queden ' + fmt(left) : 'Temps esgotat! +' + fmt(-left));
        st.timerEl.classList.toggle('fk-timer-low', left < 300);
        st.pistesEl.innerHTML = '<i class="fas fa-lightbulb" aria-hidden="true"></i> Pistes disponibles: <strong>' + st.pistes + '</strong>';
    }

    function porta(i) {
        var p = PORTES[i];
        var s = st.stage;
        s.innerHTML = '';
        s.appendChild(el('h3', 'fk-title', '<i class="fas ' + p.icon + '" aria-hidden="true"></i> Porta ' + (i + 1) + ' · ' + p.nom));
        s.appendChild(el('p', 'fk-intro-text', p.intro));
        var work = el('div', 'fk-work');
        p.build(work);
        s.appendChild(work);

        var lock = el('div', 'fk-lock');
        lock.appendChild(el('p', 'fk-codi', '<i class="fas fa-key" aria-hidden="true"></i> ' + p.codi));
        var row = el('div', 'fk-lock-row');
        var inp = document.createElement('input');
        inp.type = 'text';
        inp.className = 'form-control fk-code';
        inp.setAttribute('aria-label', 'Codi de la porta ' + (i + 1));
        inp.autocomplete = 'off';
        inp.spellcheck = false;
        var open = el('button', 'btn btn-primary fk-open', '<i class="fas fa-unlock" aria-hidden="true"></i> Obri la porta');
        open.type = 'button';
        var msg = el('p', 'fk-msg-code');
        msg.setAttribute('aria-live', 'assertive');
        var tryOpen = function () {
            var v = inp.value.replace(/\s+/g, '').toUpperCase();
            if (hash(v) === H[i]) {
                st.open = i + 1;
                if (st.open >= PORTES.length) {
                    st.end = Date.now();
                }
                save();
                lock.classList.add('fk-unlocked');
                msg.innerHTML = '<i class="fas fa-lock-open" aria-hidden="true"></i> Accés concedit! (+3 punts per a l\'esquadra)';
                setTimeout(game, 1200);
            } else {
                lock.classList.remove('fk-denied');
                void lock.offsetWidth;
                lock.classList.add('fk-denied');
                msg.innerHTML = '<i class="fas fa-ban" aria-hidden="true"></i> Accés denegat. Torneu-ho a provar.';
            }
        };
        open.addEventListener('click', tryOpen);
        inp.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                tryOpen();
            }
        });
        row.appendChild(inp);
        row.appendChild(open);
        lock.appendChild(row);
        lock.appendChild(msg);

        var pistaBox = el('div', 'fk-pista-box');
        var vistes = st.vistes[i] || 0;
        var showP = function () {
            pistaBox.querySelectorAll('.fk-pista').forEach(function (x) { x.remove(); });
            for (var k = 0; k < (st.vistes[i] || 0); k++) {
                pistaBox.appendChild(el('p', 'fk-pista', '<i class="fas fa-lightbulb" aria-hidden="true"></i> Pista ' + (k + 1) + ': ' + esc(p.pistes[k])));
            }
        };
        var pb = el('button', 'btn btn-primary btn-primary-inverse btn-short', '<i class="fas fa-lightbulb" aria-hidden="true"></i> Pista');
        pb.type = 'button';
        pb.addEventListener('click', function () {
            var v = st.vistes[i] || 0;
            if (v >= p.pistes.length) {
                vfAlert('Ja heu vist totes les pistes d\'aquesta porta.');
                return;
            }
            if (st.pistes <= 0) {
                vfAlert('No us queden pistes. Demaneu-ne al professorat si feu la versió bàsica.');
                return;
            }
            st.pistes--;
            st.vistes[i] = v + 1;
            save();
            paintTop();
            showP();
        });
        pistaBox.appendChild(pb);
        lock.appendChild(pistaBox);
        void vistes;
        showP();
        s.appendChild(lock);
    }

    function final() {
        clearInterval(tick);
        var s = st.stage;
        var t = elapsed();
        s.innerHTML = '';
        var f = el('div', 'fk-final');
        f.innerHTML = '<div class="fk-vault fk-vault-open" aria-hidden="true"><i class="fas fa-door-open"></i></div>' +
            '<h3>Heu eixit del Fort Knox digital!</h3>' +
            '<p class="fk-final-time">Temps emprat: <strong>' + fmt(t) + '</strong>' + (t > DURADA ? ' (fora de temps, però ho heu aconseguit!)' : '') + '</p>' +
            '<p>Els comptes de Noa estan protegits. Ara, en el carnet d\'agent: <em>«Una cosa que canviaré en els meus comptes»</em>.</p>' +
            '<p class="fk-final-msg"><i class="fas fa-user-secret" aria-hidden="true"></i> Ensenyeu aquesta pantalla al vostre cap d\'agència. · ' + new Date().toLocaleDateString('ca-ES') + '</p>';
        s.appendChild(f);
    }

    function init() {
        root = document.getElementById('joc-fortknox');
        if (!root) {
            return;
        }
        root.classList.add('fk-game');
        load();
        if (st.start) {
            game();
        } else {
            intro();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
