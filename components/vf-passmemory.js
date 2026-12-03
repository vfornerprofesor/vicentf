// vf-passmemory: «Recordes la teua contrasenya?». Es fa en dos moments:
// 1) en crear-la, l'alumne l'escriu i es guarda només una empremta (mai el text);
// 2) al final de la classe l'escriu de memòria i diu si és la mateixa.
// Tot es queda en el navegador.
//
//   <vf-passmemory key="ds-clau"></vf-passmemory>
//
// Atributs: key (nom per a desar l'empremta), styles, classes.
class VFPassmemory extends VFElement {

    render() {
        this.storeKey = 'vf-passmemory-' + (this.getAttribute('key') || 'clau');
        const box = document.createElement('div');
        box.classList.add('vf-passmemory');
        processClasses(box, this.getAttribute('classes'));
        processStyles(box, this.getAttribute('styles'));
        this.innerHTML = '';
        this.appendChild(box);
        this.box = box;
        this.show();
    }

    read() {
        try {
            return JSON.parse(localStorage.getItem(this.storeKey));
        } catch (e) {
            return null;
        }
    }

    write(data) {
        try {
            if (data) {
                localStorage.setItem(this.storeKey, JSON.stringify(data));
            } else {
                localStorage.removeItem(this.storeKey);
            }
        } catch (e) {
            this.memory = data;
        }
    }

    show(message, cls) {
        const saved = this.read() || this.memory;
        const step = saved ? 2 : 1;
        this.box.innerHTML =
            '<p class="vf-passmemory-head"><i class="fas fa-brain" aria-hidden="true"></i> ' +
            (step === 1 ? 'Pas 1 (ara): guarda la teua clau' : 'Pas 2 (al final de la classe): escriu-la de memòria') + '</p>' +
            '<form autocomplete="off">' +
            '<input type="password" class="form-control" autocomplete="off" spellcheck="false" autocapitalize="off" aria-label="' +
            (step === 1 ? 'Contrasenya inventada' : 'Contrasenya de memòria') + '">' +
            '<button type="submit" class="btn btn-primary">' + (step === 1 ? 'Guarda' : 'Comprova') + '</button>' +
            '</form>' +
            '<p class="vf-passmemory-msg" aria-live="polite"></p>' +
            (step === 2 ? '<button type="button" class="btn btn-link vf-passmemory-reset">Comença de nou (altre alumne/a)</button>' : '');

        const msg = this.box.querySelector('.vf-passmemory-msg');
        msg.textContent = message || (step === 1
            ? 'No es guarda la contrasenya, només una empremta per a comparar-la. Mai una que uses de veritat.'
            : 'Clau guardada. No mires cap apunt!');
        if (cls) {
            msg.classList.add(cls);
        }

        const input = this.box.querySelector('input');
        this.box.querySelector('form').addEventListener('submit', (e) => {
            e.preventDefault();
            const pw = input.value;
            if (!pw) {
                return;
            }
            if (step === 1) {
                const salt = Math.random().toString(36).slice(2);
                VFPassmemory.hash(salt + pw).then((h) => {
                    this.write({ salt: salt, hash: h, tries: 0 });
                    this.show();
                });
            } else {
                VFPassmemory.hash(saved.salt + pw).then((h) => {
                    saved.tries += 1;
                    this.write(saved);
                    const ok = h === saved.hash;
                    this.show((ok ? '✅ CORRECTA! L\'has recordada' : '❌ No és la mateixa. Revisa majúscules i símbols') +
                        ' (intent ' + saved.tries + '). ' + (ok ? 'Ensenya-ho al professorat.' : ''),
                        ok ? 'vf-pm-ok' : 'vf-pm-ko');
                });
            }
        });

        const reset = this.box.querySelector('.vf-passmemory-reset');
        if (reset) {
            reset.addEventListener('click', () => {
                vfConfirm('S\'esborrarà la clau guardada. Continuem?').then((si) => {
                    if (si) {
                        this.memory = null;
                        this.write(null);
                        this.show();
                    }
                });
            });
        }
    }

    static hash(text) {
        if (window.crypto && window.crypto.subtle) {
            return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
                .then((buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join(''));
        }
        // Sense HTTPS no hi ha crypto.subtle: empremta senzilla.
        let h = 5381;
        for (let i = 0; i < text.length; i++) {
            h = (Math.imul(h, 33) ^ text.charCodeAt(i)) >>> 0;
        }
        return Promise.resolve('d' + h.toString(16));
    }

}

customElements.define('vf-passmemory', VFPassmemory);
