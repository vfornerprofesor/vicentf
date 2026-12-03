// vf-modal: finestres emergents amb <dialog> (en lloc d'alert/confirm/prompt).
//
//   <vf-modal title="Exemples de phishing" button="Veure exemples">
//       <p>contingut HTML</p>
//   </vf-modal>
//
// Des de JavaScript (tornen una promesa):
//   vfAlert('Text');                      // quan es tanca
//   vfConfirm('Segur?').then(si => {});   // true / false
//   vfPrompt('Codi:').then(valor => {});  // text, o null si es cancel·la
function vfDialog(title) {
    const d = document.createElement('dialog');
    d.className = 'vf-modal';
    const f = document.createElement('form');
    f.method = 'dialog';
    const h = document.createElement('p');
    h.className = 'vf-modal-title';
    h.textContent = title;
    const body = document.createElement('div');
    body.className = 'vf-modal-body';
    const foot = document.createElement('div');
    foot.className = 'vf-modal-foot';
    f.append(h, body, foot);
    d.appendChild(f);
    const button = (text, value, inverse) => {
        const b = document.createElement('button');
        b.className = 'btn btn-primary btn-short' + (inverse ? ' btn-primary-inverse' : '');
        b.value = value;
        b.textContent = text;
        foot.appendChild(b);
        return b;
    };
    return { d, body, button };
}

function vfAsk(message, type) {
    return new Promise((resolve) => {
        const { d, body, button } = vfDialog(type === 'alert' ? 'Avís' : 'Confirma');
        const p = document.createElement('p');
        p.textContent = message;
        body.appendChild(p);
        let input = null;
        if (type === 'prompt') {
            input = document.createElement('input');
            input.type = 'password';
            input.className = 'form-control';
            input.autocomplete = 'off';
            input.setAttribute('aria-label', message);
            body.appendChild(input);
        }
        // El primer botó és el que activa la tecla Retorn.
        button('D\'acord', 'ok');
        if (type !== 'alert') {
            button('Cancel·la', '', true);
        }
        d.addEventListener('close', () => {
            const ok = d.returnValue === 'ok';
            d.remove();
            resolve(type === 'prompt' ? (ok ? input.value : null) : ok);
        });
        document.body.appendChild(d);
        d.showModal();
        if (input) {
            input.focus();
        }
    });
}

window.vfAlert = (message) => vfAsk(message, 'alert');
window.vfConfirm = (message) => vfAsk(message, 'confirm');
window.vfPrompt = (message) => vfAsk(message, 'prompt');

class VFModal extends VFElement {
    static deferRender = true;

    render() {
        const title = this.getAttribute('title') || '';
        this.removeAttribute('title');
        const { d, body, button } = vfDialog(title);
        while (this.firstChild) {
            body.appendChild(this.firstChild);
        }
        button('Tanca', '');
        const open = document.createElement('button');
        open.type = 'button';
        open.className = 'btn btn-primary btn-short';
        open.textContent = this.getAttribute('button') || 'Obri';
        open.addEventListener('click', () => d.showModal());
        this.append(open, d);
    }
}

customElements.define('vf-modal', VFModal);
