// vf-passcheck: verificador de contrasenyes «Quant de temps tardaria un
// atacant a endevinar-la?». Tot es calcula en el navegador: la contrasenya
// no s'envia enlloc ni es guarda.
//
//   <vf-passcheck></vf-passcheck>
//
// Estimació senzilla a l'estil de zxcvbn: el text es talla en trossos i
// cada tros costa uns bits segons siga una paraula de diccionari (comuna o
// no), un any, una seqüència (1234, qwerty) o caràcters solts. Les
// majúscules i les substitucions «l33t» (3 per e, 4 per a...) sumen pocs
// bits: els atacants ja les proven. Velocitat suposada: 10.000 milions
// d'intents per segon (atac fora de línia amb ordinadors potents).
// Atributs: styles, classes.
class VFPasscheck extends VFElement {

    render() {
        const box = document.createElement('div');
        box.classList.add('vf-passcheck');
        box.innerHTML =
            '<div class="vf-passcheck-head"><i class="fas fa-user-ninja" aria-hidden="true"></i> Verificador de contrasenyes de l\'Agència</div>' +
            '<label class="vf-passcheck-label">Escriu una contrasenya inventada (mai una que uses de veritat)</label>' +
            '<div class="vf-passcheck-row">' +
            '<input type="password" class="vf-passcheck-input form-control" autocomplete="off" spellcheck="false" autocapitalize="off">' +
            '<button type="button" class="vf-icon-btn vf-passcheck-eye" aria-label="Mostra o amaga la contrasenya"><i class="fas fa-eye" aria-hidden="true"></i></button>' +
            '</div>' +
            '<div class="vf-passcheck-bar" aria-hidden="true"><span></span></div>' +
            '<p class="vf-passcheck-time" aria-live="polite"></p>' +
            '<ul class="vf-passcheck-checks"></ul>' +
            '<p class="vf-passcheck-privacy"><i class="fas fa-lock" aria-hidden="true"></i> Res del que escrius ací ix del teu ordinador.</p>';

        const input = box.querySelector('input');
        const label = box.querySelector('label');
        const id = 'vf-passcheck-' + Math.random().toString(36).slice(2, 8);
        input.id = id;
        label.htmlFor = id;

        box.querySelector('.vf-passcheck-eye').addEventListener('click', (e) => {
            input.type = input.type === 'password' ? 'text' : 'password';
            e.currentTarget.innerHTML = input.type === 'password'
                ? '<i class="fas fa-eye" aria-hidden="true"></i>'
                : '<i class="fas fa-eye-slash" aria-hidden="true"></i>';
        });

        const update = () => this.update(box, input.value);
        input.addEventListener('input', update);
        update();

        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
    }

    update(box, pw) {
        const bar = box.querySelector('.vf-passcheck-bar span');
        const timeEl = box.querySelector('.vf-passcheck-time');
        const checks = box.querySelector('.vf-passcheck-checks');

        const r = VFPasscheck.estimate(pw);
        const levels = [
            { min: 0, cls: 'vf-pc-0', txt: 'Molt feble', emoji: '😱' },
            { min: 28, cls: 'vf-pc-1', txt: 'Feble', emoji: '😟' },
            { min: 40, cls: 'vf-pc-2', txt: 'Regular', emoji: '😐' },
            { min: 56, cls: 'vf-pc-3', txt: 'Forta', emoji: '💪' },
            { min: 72, cls: 'vf-pc-4', txt: 'Molt forta', emoji: '🛡️' }
        ];
        let lv = levels[0];
        levels.forEach((l) => {
            if (r.bits >= l.min) {
                lv = l;
            }
        });

        box.classList.remove('vf-pc-0', 'vf-pc-1', 'vf-pc-2', 'vf-pc-3', 'vf-pc-4');
        if (!pw) {
            bar.style.width = '0';
            timeEl.innerHTML = 'Comença a escriure i veuràs quant de temps aguantaria.';
        } else {
            box.classList.add(lv.cls);
            bar.style.width = Math.min(100, Math.max(6, r.bits / 90 * 100)) + '%';
            timeEl.innerHTML = '<span class="vf-passcheck-emoji" aria-hidden="true">' + lv.emoji + '</span> <strong>' + lv.txt +
                '</strong> · Un atacant tardaria <strong>' + VFPasscheck.human(r.seconds) + '</strong> a endevinar-la.';
        }

        const items = [
            [pw.length >= 12, 'Almenys 12 caràcters (en té ' + pw.length + ')'],
            [/[A-Z]/.test(pw), 'Majúscules'],
            [/[a-z]/.test(pw), 'Minúscules'],
            [/[0-9]/.test(pw), 'Números'],
            [/[^A-Za-z0-9]/.test(pw), 'Símbols (#, @, %, ., !…)'],
            [pw.length > 0 && !r.personal, 'Sense noms ni anys que et puguen identificar'],
            [pw.length > 0 && !r.common, 'No és una contrasenya ni una seqüència típica']
        ];
        checks.innerHTML = '';
        items.forEach((it) => {
            const li = document.createElement('li');
            li.classList.add(it[0] ? 'vf-pc-ok' : 'vf-pc-ko');
            li.innerHTML = '<i class="fas ' + (it[0] ? 'fa-check-circle' : 'fa-times-circle') + '" aria-hidden="true"></i> ';
            li.appendChild(document.createTextNode(it[1]));
            li.setAttribute('aria-label', (it[0] ? 'Complit: ' : 'Falta: ') + it[1]);
            checks.appendChild(li);
        });
    }

    static estimate(pw) {
        if (!pw) {
            return { bits: 0, seconds: 0, personal: false, common: false };
        }
        const D = VFPasscheck.dict();
        let pool = 0;
        if (/[a-z]/.test(pw)) { pool += 26; }
        if (/[A-Z]/.test(pw)) { pool += 26; }
        if (/[0-9]/.test(pw)) { pool += 10; }
        if (/[^A-Za-z0-9]/.test(pw)) { pool += 33; }
        const charBits = Math.log2(Math.max(pool, 10));

        const leet = { '4': 'a', '@': 'a', '3': 'e', '1': 'i', '!': 'i', '0': 'o', '5': 's', '$': 's', '7': 't' };
        const lower = pw.toLowerCase();
        const norm = lower.split('').map((c) => leet[c] || c).join('');
        const n = pw.length;
        const best = new Array(n + 1).fill(Infinity);
        best[0] = 0;
        let personal = false;
        let common = false;
        const why = new Array(n + 1).fill(null);
        const prev = new Array(n + 1).fill(0);
        for (let i = 1; i <= n; i++) {
            // Caràcter solt
            best[i] = best[i - 1] + charBits;
            why[i] = 'char';
            prev[i] = i - 1;
            for (let j = Math.max(0, i - 20); j < i; j++) {
                const len = i - j;
                const segN = norm.slice(j, i);
                const segRaw = lower.slice(j, i);
                let cost = Infinity;
                let kind = null;
                if (len >= 2 && D.top[segN]) {
                    cost = 7; kind = 'top';
                } else if (len >= 3 && D.words[segN]) {
                    cost = 15; kind = 'word';
                }
                if (len >= 3 && D.names[segN]) {
                    cost = Math.min(cost, 11); kind = 'name';
                }
                if (len >= 4 && D.pass[segN]) {
                    cost = 4; kind = 'pass';
                }
                if (len === 4 && /^(19[5-9]\d|20[0-3]\d)$/.test(segRaw)) {
                    cost = 7; kind = 'year';
                }
                if (len >= 3 && VFPasscheck.isSequence(segRaw)) {
                    cost = Math.min(cost, 5); kind = kind || 'seq';
                }
                if (len >= 3 && /^(.)\1+$/.test(segRaw)) {
                    cost = Math.min(cost, 5); kind = kind || 'seq';
                }
                if (cost < Infinity) {
                    // Majúscules i substitucions dins del tros: pocs bits.
                    const raw = pw.slice(j, i);
                    const ups = (raw.match(/[A-Z]/g) || []).length;
                    const subs = segRaw.split('').filter((c) => leet[c]).length;
                    cost += Math.min(ups, 2) + Math.min(subs, 3);
                    if (best[j] + cost < best[i]) {
                        best[i] = best[j] + cost;
                        why[i] = kind;
                        prev[i] = j;
                    }
                }
            }
        }
        // Recorregut cap arrere pel camí guanyador: quins trossos s'han usat.
        for (let i = n; i > 0; i = prev[i]) {
            const k = why[i];
            if (k === 'name' || k === 'year') { personal = true; }
            if (k === 'pass' || k === 'seq') { common = true; }
        }
        if (D.pass[norm] || D.pass[lower]) {
            common = true;
        }
        const bits = best[n];
        const seconds = Math.pow(2, bits - 1) / 1e10;
        return { bits: bits, seconds: seconds, personal: personal, common: common };
    }

    static isSequence(s) {
        const rows = ['abcdefghijklmnopqrstuvwxyz', '01234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
        return rows.some((r) => r.indexOf(s) !== -1 || r.split('').reverse().join('').indexOf(s) !== -1);
    }

    static human(sec) {
        if (sec < 1) { return 'menys d\'un segon'; }
        const units = [
            [60, 'segon', 'segons'],
            [60, 'minut', 'minuts'],
            [24, 'hora', 'hores'],
            [30.44, 'dia', 'dies'],
            [12, 'mes', 'mesos'],
            [100, 'any', 'anys'],
            [10, 'segle', 'segles']
        ];
        let v = sec;
        for (let i = 0; i < units.length; i++) {
            if (v < units[i][0] || i === units.length - 1) {
                if (i === units.length - 1 && v >= 10000) {
                    return 'més d\'un milió d\'anys';
                }
                const r = Math.round(v);
                return r + ' ' + (r === 1 ? units[i][1] : units[i][2]);
            }
            v = v / units[i][0];
        }
        return '';
    }

    static dict() {
        if (VFPasscheck.cache) {
            return VFPasscheck.cache;
        }
        const set = (s) => {
            const o = {};
            s.split(' ').forEach((w) => { o[w] = true; });
            return o;
        };
        VFPasscheck.cache = {
            // Paraules molt freqüents: un atacant les prova primer.
            top: set('el la els les un una de del i o a en per amb que es is no si al me te se ma mi tu yo the to of and in my is it on lo los las y del meu meua teu seu gos gat mar sol casa amor love dia pa ok hola adeu'),
            words: set('perro gato caballo delfin conejo amarillo verde rojo azul violeta nadando corriendo saltando volando durmiendo guitarra bateria trompeta tambor flauta profesor rotulador recreo libreta escuela peluche muneca tractor patinete bloques ' +
                'gos gossa cavall dofi conill groc vermell roig blau negre blanc rosa taronja lila gris marro nedant corrent saltant volant dormint guitarra flauta tambor professor professora retolador pati llibreta escola institut nino ninot patinet blocs ' +
                'menja menjar deures pizza futbol basquet joc jocs partida consola mobil movil ordinador portatil tauleta pantalla internet xarxa contrasenya clau secret drac dragon estrella lluna nebulosa galaxia galaxy clash pixel gamer noticies ' +
                'dimarts dijous dilluns dimecres divendres dissabte diumenge gener febrer marc abril maig juny juliol agost setembre octubre novembre desembre poma pomes platano platan tomaca taronja llimona formatge xocolate ' +
                'house water fire dragon monkey shadow master super hello welcome summer winter football soccer music happy family friend school pokemon minecraft fortnite roblox mario sonic batman superman princess star moon sun ' +
                'cotxe moto bici bicicleta avio vaixell tren arbre flor riu muntanya platja cel nuvol pluja neu vent foc aigua terra amic amiga germa germana pare mare iaia iaio cosi bruno luna toby max rocky kira coco'),
            names: set('pau noa mar laia vega marc ona biel hugo carla yasmin eric nil sira joel aina kai rut didac zoe maria jose juan pablo lucia paula martina sofia alex daniel david sergio ferrer garcia martinez lopez soler vilasol bruno'),
            pass: set('password contrasenya contrasena qwerty 123456 12345678 123456789 111111 000000 abc123 iloveyou admin letmein welcome monkey dragon football azerty pau2013 noa2013 gamer13')
        };
        return VFPasscheck.cache;
    }

}

customElements.define('vf-passcheck', VFPasscheck);
