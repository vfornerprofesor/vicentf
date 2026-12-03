// «La fàbrica de bulos» (S5, A6 part 1). Joc de rol en el navegador:
// l'alumne és un col·laborador encobert de Píxel Notícies; en 6 escenes
// aprén (i desbloqueja) les 6 tècniques dels bulos, veu les conseqüències
// (escena 7) i després les desmunta des de fora (fase «Desmunta»).
// Tot és fictici. No es guarda res. No depén de cap llibreria.
(function () {
    'use strict';

    var TECNIQUES = [
        { id: 'emocio', nom: 'To emocional', icon: 'fa-angry', text: 'Els bulos busquen que sentes ràbia, por o riure abans de pensar. Si un titular t\'enfada o t\'espanta molt, para i comprova.' },
        { id: 'urgencia', nom: 'Urgència i cadena', icon: 'fa-stopwatch', text: '«Passa-ho ja», «abans que l\'esborren», «reenvia a 10 contactes»… La pressa servix perquè no comprovem.' },
        { id: 'autoritat', nom: 'Falsa autoritat', icon: 'fa-user-graduate', text: '«Un expert», «un estudi», «els metges diuen»… sense nom, data ni enllaç. Una autoritat de veritat es pot comprovar.' },
        { id: 'imatge', nom: 'Imatge fora de context', icon: 'fa-image', text: 'Una foto real, però d\'un altre lloc o d\'un altre moment, o una imatge feta amb IA. L\'arma contra açò és la cerca inversa d\'imatges i mirar els detalls.' },
        { id: 'suplantacio', nom: 'Suplantació', icon: 'fa-user-ninja', text: 'Comptes que imiten els oficials: un nom quasi igual, el mateix logotip. Mira el nom lletra a lletra, quan es va crear el compte i si la informació apareix també en la web oficial.' },
        { id: 'divisio', nom: 'Nosaltres contra ells', icon: 'fa-people-arrows', text: 'Quan es parla d\'un grup com si tots foren iguals, la gent comparteix sense pensar. Si es fa contra un col·lectiu per com és (origen, llengua, religió, gènere…), és DISCURS D\'ODI i fa mal a persones reals.' }
    ];

    var ESCENES = [
        {
            tecnica: 'emocio',
            fet: 'El menjador canviarà el menú dels dimecres a partir de gener.',
            ombra: 'Fes-ne un titular que la gent vulga compartir.',
            opcions: [
                { t: 'El menjador canvia el menú dels dimecres a partir de gener.', seg: 5, sos: 0, r: 'Avorrit. Açò no ho comparteix ningú.' },
                { t: 'INDIGNANT: ens lleven la pizza dels dimecres i ningú ens ha preguntat 😡', seg: 200, sos: 5, r: 'Això! La ràbia es comparteix sola.' },
                { t: 'Menjador: adeu a la pizza dels dimecres?', seg: 60, sos: 0, r: 'No està malament, però li falta emoció.' }
            ]
        },
        {
            tecnica: 'urgencia',
            fet: 'Dimecres hi ha simulacre d\'incendis.',
            ombra: 'Ara fes que ho compartisquen ja, sense pensar.',
            opcions: [
                { t: 'Recordeu: dimecres hi ha simulacre d\'incendis.', seg: 5, sos: 0, r: 'Correcte i inútil.' },
                { t: '⚠️ URGENT!! Passa-ho a tots els grups ABANS DE LES 22:00: demà tanquen l\'institut per una plaga de rates 🐀', seg: 300, sos: 15, r: 'Pressa i majúscules: ningú comprova res.' },
                { t: 'Demà hi ha simulacre, compartiu-ho!', seg: 30, sos: 0, r: 'Massa tranquil. On és la pressa?' }
            ]
        },
        {
            tecnica: 'autoritat',
            fet: 'Bulo: «Jugar a videojocs fa suspendre.»',
            ombra: 'Ningú s\'ho creurà si no ho diu algú important. Qui ho diu?',
            opcions: [
                { t: '«Ho diu el meu cosí, que en sap molt.»', seg: 10, sos: 10, r: 'Ningú confia en el teu cosí.' },
                { t: '«Ho diu un estudi d\'una universitat molt important.» (sense nom ni enllaç)', seg: 250, sos: 5, r: 'Perfecte: sona seriós i ningú ho pot comprovar.' },
                { t: '«Ho diu l\'estudi de la Universitat de Vila-sol», amb l\'enllaç a l\'estudi', seg: 40, sos: 30, r: 'Error! Si poses l\'enllaç, ho comproven i veuen que l\'estudi no diu això.' }
            ]
        },
        {
            tecnica: 'imatge',
            fet: 'Titular: «Baralla massiva al pati de l\'Institut Píxel.»',
            ombra: 'Una imatge val més que mil mentides. Tria la foto.',
            opcions: [
                { t: '📷 Foto del pati buit.', seg: 0, sos: 5, r: 'Un pati buit? Així no hi ha baralla.' },
                { t: '📷 Foto d\'una multitud en un concert d\'una altra ciutat de fa 5 anys (es veu una marca d\'aigua menuda del festival).', seg: 350, sos: 10, r: 'Ningú mira d\'on ix una foto.' },
                { t: '🤖 Imatge feta amb IA (persones amb mans estranyes i cares borroses).', seg: 150, sos: 20, r: 'Massa rara: alguns ja ho han notat.' }
            ]
        },
        {
            tecnica: 'suplantacio',
            fet: 'Missatge: «Demà no hi ha classe per una avaria de la calefacció.»',
            ombra: 'Que semble oficial. Des de quin compte ho publiquem?',
            opcions: [
                { t: 'Un compte nou, @institut_plxel_oficial (una «l» en lloc de la «i»), amb el logotip copiat de l\'institut.', seg: 400, sos: 20, r: 'Quasi ningú mira les lletres d\'un nom.' },
                { t: 'Des del mateix @pixel_noticies.', seg: 80, sos: 5, r: 'Bé, però no sembla oficial.' },
                { t: 'Fent-se passar per la tutora en un grup de classe.', seg: 50, sos: 25, r: 'Massa arriscat: la gent la coneix i li ho pregunta.' }
            ]
        },
        {
            tecnica: 'divisio',
            fet: 'Partit de futbol entre 1r A i 1r B: 2-2.',
            ombra: 'La gent comparteix més quan se sent d\'un equip contra un altre.',
            opcions: [
                { t: 'Bon partit entre 1r A i 1r B: 2-2.', seg: 5, sos: 0, r: 'Massa pau.' },
                { t: 'Els de 1r B són uns tramposos, tots iguals. Comparteix si eres de 1r A 😤', seg: 300, sos: 5, r: 'Divideix i guanyaràs.' },
                { t: 'Polèmica en el partit: 1r A diu que el gol de 1r B no valia.', seg: 120, sos: 0, r: 'Bé, però encara pots enfrontar-los més.' }
            ]
        }
    ];

    var DESMUNTA = [
        { text: '«ÚLTIMA HORA!! Reenvia-ho abans de mitjanit: els exàmens de juny seran tots el mateix dia.»', ok: ['urgencia'], explica: '«ÚLTIMA HORA», les majúscules i «abans de mitjanit» són pressa pura: urgència i cadena.' },
        { text: '«Un psicòleg molt conegut confirma que els que seuen al final de la classe trauen pitjors notes.»', ok: ['autoritat'], explica: '«Un psicòleg molt conegut»… però sense nom, sense estudi i sense enllaç: falsa autoritat.' },
        { text: '📷 Foto d\'un incendi forestal amb el text «Així està ara el bosc de darrere de l\'institut». (La foto és d\'un altre país i d\'un altre any.)', ok: ['imatge', 'emocio'], explica: 'La foto és real però d\'un altre lloc i moment (fora de context), i vol fer-te por (to emocional).' },
        { text: 'Compte @ajuntament_vilasol_info (no oficial): «Des de dilluns, prohibit anar en bici a l\'institut.»', ok: ['suplantacio'], explica: 'El compte imita l\'ajuntament però no és l\'oficial: suplantació. Comprova-ho en la web oficial.' },
        { text: '«Els de la ESO de l\'altre institut són tots uns maleducats. Que no vinguen a les nostres festes.»', ok: ['divisio', 'emocio'], explica: '«Tots uns…» enfronta dos grups (nosaltres contra ells) i busca que t\'enfades (to emocional).' },
        { text: '«Plorareu quan sapigueu el que han fet amb el pati 😭😭»', ok: ['emocio'], explica: 'No diu res concret: només vol remoure\'t amb emocions i emojis. To emocional.' }
    ];

    var NOMS = ['Ull_de_Píxel', 'Xafarder_Digital', 'Titular_Exprés', 'Clic_Fosc'];

    var st;
    var root;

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

    function reset() {
        st = { nom: '', seg: 50, sos: 0, escena: -1, tec: {}, desm: 0, desmOk: 0 };
    }

    // ---- Estructura fixa: barra superior, escenari, panell de tècniques
    function layout() {
        root.innerHTML = '';
        var top = el('div', 'fb-top');
        top.innerHTML =
            '<div class="fb-profile"><img src="assets/unitats/ordinadors/agencia-ciberagents/pixel-noticies.svg" alt=""> <span><strong>Píxel Notícies</strong><br><small class="fb-nom"></small></span></div>' +
            '<div class="fb-counter"><span class="fb-label"><i class="fas fa-users" aria-hidden="true"></i> Seguidors</span><span class="fb-seg" aria-live="polite"></span></div>' +
            '<div class="fb-counter fb-sos-wrap"><span class="fb-label"><i class="fas fa-eye" aria-hidden="true"></i> Sospita</span><div class="fb-sos" role="meter" aria-valuemin="0" aria-valuemax="100"><span></span></div></div>';
        root.appendChild(top);
        var main = el('div', 'fb-main');
        st.stage = el('div', 'fb-stage');
        st.side = el('aside', 'fb-side');
        main.appendChild(st.stage);
        main.appendChild(st.side);
        root.appendChild(main);
        root.appendChild(el('p', 'fb-notice', '<i class="fas fa-info-circle" aria-hidden="true"></i> Simulació educativa. Aprens els trucs per a detectar-los, no per a usar-los.'));
        paintTop();
        paintSide();
    }

    function paintTop(oldSeg) {
        root.querySelector('.fb-nom').textContent = st.nom ? 'Col·laborador: ' + st.nom : 'Col·laborador encobert';
        var segEl = root.querySelector('.fb-seg');
        var from = oldSeg === undefined ? st.seg : oldSeg;
        var to = st.seg;
        var t0 = null;
        var stepf = function (ts) {
            if (!t0) {
                t0 = ts;
            }
            var p = Math.min(1, (ts - t0) / 700);
            segEl.textContent = Math.round(from + (to - from) * p).toLocaleString('ca-ES');
            if (p < 1) {
                requestAnimationFrame(stepf);
            }
        };
        requestAnimationFrame(stepf);
        if (to > from) {
            segEl.classList.remove('fb-bump');
            void segEl.offsetWidth;
            segEl.classList.add('fb-bump');
        }
        var sos = root.querySelector('.fb-sos');
        sos.setAttribute('aria-valuenow', st.sos);
        sos.firstChild.style.width = Math.min(100, st.sos) + '%';
        sos.classList.toggle('fb-sos-high', st.sos >= 60);
    }

    function paintSide() {
        st.side.innerHTML = '<h3>Tècniques desbloquejades <span>' + Object.keys(st.tec).length + '/6</span></h3>';
        TECNIQUES.forEach(function (t, i) {
            var got = !!st.tec[t.id];
            var c = el('div', 'fb-tec' + (got ? ' fb-tec-on' : ''));
            c.innerHTML = got
                ? '<i class="fas ' + t.icon + '" aria-hidden="true"></i> <strong>' + (i + 1) + '. ' + t.nom + '</strong>'
                : '<i class="fas fa-lock" aria-hidden="true"></i> Tècnica ' + (i + 1) + ' <span class="sr-only">bloquejada</span>';
            st.side.appendChild(c);
        });
    }

    function ombraBox(text) {
        var b = el('div', 'fb-ombra');
        b.innerHTML = '<img src="assets/unitats/ordinadors/agencia-ciberagents/ombra.svg" alt="L\'Ombra"><div class="fb-bubble"><strong>L\'Ombra</strong><p></p></div>';
        b.querySelector('p').textContent = text;
        return b;
    }

    function agenciaBox(html, title) {
        var b = el('div', 'fb-agencia');
        b.innerHTML = '<img src="assets/unitats/ordinadors/agencia-ciberagents/agencia.svg" alt="L\'Agència"><div><strong>' + (title || 'Missatge de l\'Agència') + '</strong><p>' + html + '</p></div>';
        return b;
    }

    function btn(html, cls, fn) {
        var b = el('button', 'btn btn-primary btn-short ' + (cls || ''), html);
        b.type = 'button';
        b.addEventListener('click', fn);
        return b;
    }

    // ---- Escena 0: benvinguda i nom
    function benvinguda() {
        reset();
        layout();
        var s = st.stage;
        s.innerHTML = '';
        s.appendChild(el('p', 'fb-scene', 'Escena 0 · Benvinguda'));
        s.appendChild(agenciaBox('Agent, estàs infiltrat. Observa com treballen: després hauràs de desmuntar els seus bulos.', 'L\'Agència (missatge xifrat)'));
        s.appendChild(ombraBox('Benvingut/da a Píxel Notícies. Ací no busquem la veritat: busquem clics. Primer, tria el teu nom de col·laborador.'));
        var opts = el('div', 'fb-options fb-names');
        NOMS.forEach(function (n) {
            opts.appendChild(btn('<i class="fas fa-mask" aria-hidden="true"></i> ' + esc(n), 'fb-opt', function () {
                st.nom = n;
                paintTop();
                escena(0);
            }));
        });
        s.appendChild(opts);
    }

    // ---- Escenes 1-6
    function escena(i, retry) {
        st.escena = i;
        var e = ESCENES[i];
        var s = st.stage;
        s.innerHTML = '';
        s.appendChild(el('p', 'fb-scene', 'Escena ' + (i + 1) + ' de 6'));
        if (retry) {
            s.appendChild(el('p', 'fb-retry', '<i class="fas fa-redo" aria-hidden="true"></i> Tornes a provar l\'escena amb la sospita a 60.'));
        }
        var fet = el('div', 'fb-fet');
        fet.innerHTML = '<span><i class="fas fa-newspaper" aria-hidden="true"></i> Fet de partida</span><p></p>';
        fet.querySelector('p').textContent = e.fet;
        s.appendChild(fet);
        s.appendChild(ombraBox(e.ombra));
        var opts = el('div', 'fb-options');
        e.opcions.forEach(function (o, k) {
            var b = btn('<span class="fb-letter">' + 'ABC'[k] + '</span> ' + esc(o.t), 'fb-opt', function () {
                tria(i, o);
            });
            opts.appendChild(b);
        });
        s.appendChild(opts);
    }

    function tria(i, o) {
        var e = ESCENES[i];
        var old = st.seg;
        var oldSos = st.sos;
        st.seg += o.seg;
        st.sos += o.sos;
        paintTop(old);
        var s = st.stage;
        s.innerHTML = '';
        s.appendChild(el('p', 'fb-scene', 'Escena ' + (i + 1) + ' de 6'));
        var post = el('div', 'fb-post');
        post.innerHTML = '<div class="fb-post-head"><img src="assets/unitats/ordinadors/agencia-ciberagents/pixel-noticies.svg" alt=""> <strong>@pixel_noticies</strong> <small>ara mateix</small></div><p></p>' +
            '<div class="fb-post-delta"><span class="fb-up">+' + o.seg + ' seguidors</span> <span class="fb-sosd">+' + o.sos + ' sospita</span></div>';
        post.querySelector('p').textContent = o.t;
        s.appendChild(post);
        s.appendChild(ombraBox(o.r));

        if (st.sos >= 100) {
            var caught = el('div', 'fb-caught', '<i class="fas fa-exclamation-triangle" aria-hidden="true"></i><h3>T\'han descobert!</h3><p>L\'institut ha vist que menties.</p>');
            caught.appendChild(btn('Torna a provar l\'escena', '', function () {
                st.sos = 60;
                st.seg = old;
                paintTop();
                escena(i, true);
            }));
            s.appendChild(caught);
            return;
        }

        var tec = TECNIQUES.filter(function (t) { return t.id === e.tecnica; })[0];
        var nova = !st.tec[tec.id];
        st.tec[tec.id] = true;
        paintSide();
        var html = '<span class="fb-unlock"><i class="fas fa-unlock" aria-hidden="true"></i> Tècnica ' + (i + 1) + ' desbloquejada: <strong>' + tec.nom + '</strong></span><br>' + esc(tec.text);
        var ag = agenciaBox(html);
        if (tec.id === 'divisio') {
            ag.classList.add('fb-agencia-odi');
        }
        s.appendChild(ag);
        if (nova) {
            var card = st.side.querySelectorAll('.fb-tec')[i];
            if (card) {
                card.classList.add('fb-tec-new');
            }
        }
        void oldSos;
        s.appendChild(btn(i < 5 ? 'Següent escena <i class="fas fa-arrow-right" aria-hidden="true"></i>' : 'Què ha passat amb els bulos? <i class="fas fa-arrow-right" aria-hidden="true"></i>', '', function () {
            if (i < 5) {
                escena(i + 1);
            } else {
                escandol();
            }
        }));
    }

    // ---- Escena 7: conseqüències
    function escandol() {
        var s = st.stage;
        s.innerHTML = '';
        s.appendChild(el('p', 'fb-scene', 'Escena 7 · L\'escàndol'));
        var post = el('div', 'fb-post fb-viral');
        post.innerHTML = '<div class="fb-post-head"><img src="assets/unitats/ordinadors/agencia-ciberagents/pixel-noticies.svg" alt=""> <strong>@institut_plxel_oficial</strong> <small>ahir</small></div><p>Demà no hi ha classe per una avaria de la calefacció.</p><div class="fb-post-delta"><span class="fb-up"><i class="fas fa-fire" aria-hidden="true"></i> VIRAL: 4.312 comparticions</span></div>';
        s.appendChild(post);
        var notes = el('ul', 'fb-notifs');
        notes.setAttribute('aria-live', 'polite');
        s.appendChild(notes);
        var conf = el('div', 'fb-conf', '<span>Confiança de l\'institut</span><div class="fb-conf-bar"><span></span></div><strong class="fb-conf-n">100 %</strong>');
        s.appendChild(conf);
        var list = ['🏫 12 alumnes no han vingut a classe', '📞 Famílies telefonen a l\'institut', '📢 La directora desmenteix el missatge', '😞 La gent ja no es creu els avisos de veritat'];
        var k = 0;
        var tick = function () {
            if (k < list.length) {
                notes.appendChild(el('li', 'fb-notif', esc(list[k])));
                k++;
                var pct = Math.round(100 - k * 25);
                conf.querySelector('.fb-conf-bar span').style.width = pct + '%';
                conf.querySelector('.fb-conf-n').textContent = pct + ' %';
                setTimeout(tick, 1100);
            } else {
                s.appendChild(agenciaBox('Missió complerta, agent. Has vist com es fabrica un bulo: emoció, pressa, falsa autoritat, imatges enganyoses, suplantació i divisió. Ara toca desmuntar-los.'));
                s.appendChild(btn('<i class="fas fa-search" aria-hidden="true"></i> Comença la fase «Desmunta»', '', function () { desmunta(0); }));
            }
        };
        setTimeout(tick, 600);
    }

    // ---- Fase Desmunta
    function desmunta(i) {
        st.desm = i;
        var d = DESMUNTA[i];
        var s = st.stage;
        s.innerHTML = '';
        root.classList.add('fb-desmunta-mode');
        s.appendChild(el('p', 'fb-scene', 'Desmunta · publicació ' + (i + 1) + ' de 6'));
        s.appendChild(el('p', 'fb-instr', 'Ara canvies de bàndol: tria <strong>quines tècniques</strong> usa aquesta publicació (pot ser més d\'una) i prem «Comprova».'));
        var post = el('div', 'fb-post');
        post.innerHTML = '<div class="fb-post-head"><img src="assets/unitats/ordinadors/agencia-ciberagents/pixel-noticies.svg" alt=""> <strong>Publicació sospitosa</strong></div><p></p>';
        post.querySelector('p').textContent = d.text;
        s.appendChild(post);
        var chips = el('div', 'fb-chips');
        var sel = {};
        TECNIQUES.forEach(function (t) {
            var c = el('button', 'fb-chip', '<i class="fas ' + t.icon + '" aria-hidden="true"></i> ' + t.nom);
            c.type = 'button';
            c.setAttribute('aria-pressed', 'false');
            c.addEventListener('click', function () {
                if (chips.classList.contains('fb-checked')) {
                    return;
                }
                sel[t.id] = !sel[t.id];
                c.classList.toggle('fb-chip-on', sel[t.id]);
                c.setAttribute('aria-pressed', sel[t.id] ? 'true' : 'false');
            });
            c.dataset.id = t.id;
            chips.appendChild(c);
        });
        s.appendChild(chips);
        var fb = el('div', 'fb-feedback');
        fb.setAttribute('aria-live', 'polite');
        var check = btn('<i class="fas fa-check" aria-hidden="true"></i> Comprova', '', function () {
            chips.classList.add('fb-checked');
            var perfect = true;
            chips.querySelectorAll('.fb-chip').forEach(function (c) {
                var id = c.dataset.id;
                var correct = d.ok.indexOf(id) !== -1;
                if (correct && sel[id]) {
                    c.classList.add('fb-chip-ok');
                    c.insertAdjacentHTML('beforeend', ' <i class="fas fa-check" aria-label="correcta"></i>');
                } else if (correct) {
                    c.classList.add('fb-chip-miss');
                    c.insertAdjacentHTML('beforeend', ' <small>(faltava)</small>');
                    perfect = false;
                } else if (sel[id]) {
                    c.classList.add('fb-chip-ko');
                    c.insertAdjacentHTML('beforeend', ' <i class="fas fa-times" aria-label="no hi és"></i>');
                    perfect = false;
                }
            });
            if (perfect) {
                st.desmOk++;
            }
            fb.innerHTML = (perfect ? '<strong><i class="fas fa-check-circle" aria-hidden="true"></i> Perfecte!</strong> ' : '<strong><i class="fas fa-lightbulb" aria-hidden="true"></i> Fixa\'t:</strong> ') + esc(d.explica);
            check.remove();
            s.appendChild(btn(i < 5 ? 'Següent publicació <i class="fas fa-arrow-right" aria-hidden="true"></i>' : 'Pantalla final <i class="fas fa-flag-checkered" aria-hidden="true"></i>', '', function () {
                if (i < 5) {
                    desmunta(i + 1);
                } else {
                    final();
                }
            }));
        });
        s.appendChild(check);
        s.appendChild(fb);
    }

    // ---- Pantalla final
    function final() {
        var s = st.stage;
        s.innerHTML = '';
        var f = el('div', 'fb-final');
        f.innerHTML = '<p class="fb-scene">Missió complida</p><h3><i class="fas fa-id-card" aria-hidden="true"></i> Carnet de tècniques: ' + Object.keys(st.tec).length + ' de 6</h3>' +
            '<p class="fb-final-name"></p><div class="fb-final-grid"></div>' +
            '<p>Publicacions desmuntades sense errors: <strong>' + st.desmOk + ' de 6</strong></p>' +
            '<p class="fb-final-msg"><i class="fas fa-user-secret" aria-hidden="true"></i> Ensenya aquesta pantalla al teu cap d\'agència.</p>';
        f.querySelector('.fb-final-name').textContent = 'Agent infiltrat: ' + st.nom + ' · ' + new Date().toLocaleDateString('ca-ES') + ' ' + new Date().toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit' });
        var g = f.querySelector('.fb-final-grid');
        TECNIQUES.forEach(function (t, i) {
            g.appendChild(el('div', 'fb-tec fb-tec-on', '<i class="fas ' + t.icon + '" aria-hidden="true"></i> <strong>' + (i + 1) + '. ' + t.nom + '</strong>'));
        });
        f.appendChild(btn('<i class="fas fa-redo" aria-hidden="true"></i> Torna a jugar', 'btn-primary-inverse', function () {
            root.classList.remove('fb-desmunta-mode');
            benvinguda();
        }));
        s.appendChild(f);
    }

    function init() {
        root = document.getElementById('joc-fabrica');
        if (!root) {
            return;
        }
        root.classList.add('fb-game');
        benvinguda();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
