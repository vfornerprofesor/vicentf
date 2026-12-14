/*
 * CODI ZERO · Terminal de l'antivirus (escape room de 1r ESO)
 *
 * Els codis NO estan escrits ací: només el seu resum SHA-256. Del mateix
 * resum ix el nom de la pàgina de la prova següent, així que les URL de
 * les proves tampoc no es poden endevinar mirant el codi font.
 *
 *   resum = sha256('codizero|' + CODI_NORMALITZAT)   (hex)
 *   clau  = resum[0..16]  → busca en PROVES
 *   pàgina següent = 'p-' + resum[16..26] + '.html'  (o 'final-…' amb la paraula final)
 *
 * Codis, URL i solucions: guia del professorat (profe-k7q2x/guia.html).
 * Reiniciar un equip (ordinador): index.html?reinicia
 */
(function () {
    'use strict';

    var RUTA = 'escaperooms/codi-zero/';
    var SAL = 'codizero|';
    var CLAU = 'codi-zero-v1';
    var TOTAL = 8;

    // clau del resum → número de prova superada i fragment que dona
    var PROVES = {
        'f1b36f4f562e3654': { n: 1, f: 'R' },
        '0d023eb725c79e55': { n: 2, f: 'S' },
        '93aae28f62f2f2c4': { n: 3, f: 'A' },
        '4239489324c86f93': { n: 4, f: 'O' },
        'eba3e6fa33a76776': { n: 5, f: 'E' },
        '61009d30b3f7b54d': { n: 6, f: 'P' },
        'dcee6d134ce50b4f': { n: 7, f: 'S' },
        '27d112e4019566ac': { n: 8, f: 'R' }
    };
    var FINAL = '30830ea24b9cc028';

    var TITOLS = ['', "Desmunta l'ordinador", 'Entrada o eixida?', 'Missatge en binari', 'Quant hi cap?',
        "L'arxiu sospitós", 'Detectius de la història', 'Contrasenyes', 'Dreceres màgiques'];

    // ---------- SHA-256 (sense dependències; funciona també sense https) ----------
    function sha256(ascii) {
        function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
        var bytes = unescape(encodeURIComponent(ascii));
        var K = [], H = [], primers = [], i, j, c = 2;
        while (primers.length < 64) {
            var es = true;
            for (j = 0; j < primers.length; j++) { if (c % primers[j] === 0) { es = false; break; } }
            if (es) {
                if (primers.length < 8) { H.push((Math.pow(c, 1 / 2) * 4294967296) | 0); }
                K.push((Math.pow(c, 1 / 3) * 4294967296) | 0);
                primers.push(c);
            }
            c++;
        }
        var bitLen = bytes.length * 8;
        bytes += '\x80';
        while (bytes.length % 64 !== 56) { bytes += '\x00'; }
        var w = [];
        for (i = 0; i < bytes.length; i++) {
            w[i >> 2] |= bytes.charCodeAt(i) << ((3 - i) % 4) * 8;
        }
        w[w.length] = (bitLen / 4294967296) | 0;
        w[w.length] = bitLen | 0;
        for (j = 0; j < w.length;) {
            var W = w.slice(j, j += 16), old = H.slice(0);
            for (i = 0; i < 64; i++) {
                var w15 = W[i - 15], w2 = W[i - 2], a = H[0], e = H[4];
                var t1 = H[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & H[5]) ^ (~e & H[6])) + K[i] +
                    (W[i] = i < 16 ? W[i] : (W[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + W[i - 7] +
                        (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
                var t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & H[1]) ^ (a & H[2]) ^ (H[1] & H[2]));
                H = [(t1 + t2) | 0].concat(H);
                H[4] = (H[4] + t1) | 0;
                H.length = 8;
            }
            for (i = 0; i < 8; i++) { H[i] = (H[i] + old[i]) | 0; }
        }
        var hex = '';
        for (i = 0; i < 8; i++) {
            for (j = 3; j + 1; j--) {
                var b = (H[i] >> (j * 8)) & 255;
                hex += (b < 16 ? '0' : '') + b.toString(16);
            }
        }
        return hex;
    }

    function normalitza(t) {
        return (t || '').normalize('NFD').replace(/[̀-ͯ]/g, '')
            .toUpperCase().replace(/[^A-Z0-9]/g, '');
    }

    // ---------- Estat (localStorage: continua en la sessió 2) ----------
    function llig() {
        try { return JSON.parse(localStorage.getItem(CLAU)) || {}; } catch (e) { return {}; }
    }
    function guarda(s) {
        try { localStorage.setItem(CLAU, JSON.stringify(s)); } catch (e) { }
    }

    var estat = llig();
    estat.proves = estat.proves || {};   // n → { f, url }

    if (/[?&]reinicia\b/.test(location.search)) {
        if (confirm('Esborrar el progrés d\'este ordinador?')) {
            estat = { proves: {} };
            guarda(estat);
        }
        history.replaceState(null, '', location.pathname);
    }

    // ---------- Interfície ----------
    var $ = function (id) { return document.getElementById(id); };
    var log = $('cz-log');

    function escriu(text, classe) {
        var p = document.createElement('div');
        p.className = 'cz-l ' + (classe || '');
        p.innerHTML = text;
        log.appendChild(p);
        log.scrollTop = log.scrollHeight;
    }

    function superades() {
        var n = 0;
        for (var k in estat.proves) { if (estat.proves.hasOwnProperty(k)) { n++; } }
        return n;
    }

    function pinta() {
        // Nom de l'equip
        $('cz-equip-form').hidden = !!estat.equip;
        $('cz-consola').hidden = !estat.equip;
        $('cz-nom-equip').textContent = estat.equip || '';

        // Fragments
        var frag = $('cz-fragments');
        frag.innerHTML = '';
        for (var i = 1; i <= TOTAL; i++) {
            var d = document.createElement('div');
            var p = estat.proves[i];
            d.className = 'cz-frag' + (p ? ' ok' : '');
            d.innerHTML = '<b>' + (p ? p.f : '?') + '</b><small>P' + i + '</small>';
            frag.appendChild(d);
        }

        // Llista de proves (per a tornar a obrir-les en pantalla)
        var ll = $('cz-proves');
        ll.innerHTML = '';
        var obertes = [{ n: 1, url: RUTA + 'prova-1.html' }];
        for (var n = 1; n < TOTAL; n++) {
            if (estat.proves[n] && estat.proves[n].url) { obertes.push({ n: n + 1, url: estat.proves[n].url }); }
        }
        obertes.forEach(function (o) {
            var li = document.createElement('li');
            var fet = estat.proves[o.n] ? ' ✔' : '';
            li.innerHTML = '<a href="' + o.url + '" target="_blank" rel="noopener">Prova ' + o.n + ' · ' +
                TITOLS[o.n] + '</a>' + fet;
            ll.appendChild(li);
        });

        var total = superades();
        $('cz-barra').style.width = (total / TOTAL * 100) + '%';
        $('cz-percent').textContent = Math.round(total / TOTAL * 100) + '%';
        $('cz-final-ajuda').hidden = total < TOTAL;
    }

    $('cz-equip-form').addEventListener('submit', function (ev) {
        ev.preventDefault();
        var nom = $('cz-equip-nom').value.trim();
        if (!nom) { return; }
        estat.equip = nom;
        estat.inici = estat.inici || Date.now();
        guarda(estat);
        pinta();
        escriu('&gt; Equip <b>' + nom.replace(/</g, '&lt;') + '</b> connectat. Sort, tècnics.', 'ok');
        $('cz-codi').focus();
    });

    $('cz-form').addEventListener('submit', function (ev) {
        ev.preventDefault();
        var cru = $('cz-codi').value;
        var codi = normalitza(cru);
        $('cz-codi').value = '';
        if (!codi) { return; }

        escriu('&gt; ' + codi, 'eco');
        var h = sha256(SAL + codi);
        var clau = h.slice(0, 16);

        if (clau === FINAL) {
            if (superades() < TOTAL) {
                escriu('Paraula correcta… però encara falten fragments. Acabeu totes les proves!', 'avis');
                return;
            }
            estat.fi = estat.fi || Date.now();
            guarda(estat);
            escriu('ANTIVIRUS ACTIVAT. Redirigint…', 'ok');
            setTimeout(function () { location.href = RUTA + 'final-' + h.slice(16, 26) + '.html'; }, 1200);
            return;
        }

        var p = PROVES[clau];
        if (!p) {
            escriu('ACCÉS DENEGAT ✖ Codi incorrecte. Reviseu la prova i torneu-ho a provar.', 'error');
            document.querySelector('.cz-terminal').classList.remove('tremola');
            void document.querySelector('.cz-terminal').offsetWidth;
            document.querySelector('.cz-terminal').classList.add('tremola');
            return;
        }

        var url = p.n < TOTAL ? RUTA + 'p-' + h.slice(16, 26) + '.html' : null;
        var jaFeta = !!estat.proves[p.n];
        estat.proves[p.n] = { f: p.f, url: url };
        guarda(estat);
        pinta();

        escriu('✔ PROVA ' + p.n + ' SUPERADA' + (jaFeta ? ' (ja la teníeu)' : '') +
            '. Fragment recuperat: <b class="gran">' + p.f + '</b>', 'ok');
        if (url) {
            escriu('&gt; Demaneu al professorat el <b>sobre ' + (p.n + 1) + '</b> o obriu la prova en pantalla: ' +
                '<a href="' + url + '" target="_blank" rel="noopener">Prova ' + (p.n + 1) + ' · ' +
                TITOLS[p.n + 1] + '</a>', '');
        }
        if (superades() === TOTAL) {
            escriu('&gt; Teniu els 8 fragments! Ordeneu les lletres per a formar la <b>PARAULA FINAL</b> ' +
                'i escriviu-la ací. Pista: és el que vos espera si guanyeu…', 'avis');
        }
    });

    pinta();
    if (estat.equip) {
        escriu('&gt; Benvinguts de nou, equip <b>' + estat.equip.replace(/</g, '&lt;') + '</b>. Proves superades: ' +
            superades() + '/' + TOTAL + '.', 'ok');
    } else {
        escriu('&gt; Sistema infectat. Escriviu el nom de l\'equip per a començar.', 'avis');
    }
})();
