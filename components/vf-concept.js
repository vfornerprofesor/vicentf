// vf-concepts / vf-concept: teoria curta en targetes amb icona.
//
//   <vf-concepts>
//       <vf-concept icon="fa-microchip" title="Processador">
//           El *cervell*: com de ràpid pensa.
//           <vf-details summary="Vull saber-ne més">...</vf-details>
//       </vf-concept>
//   </vf-concepts>
//
// vf-concepts nomes posa la graella. vf-concept: icon (classe de
// FontAwesome, per defecte fa-lightbulb), title, color (opcional: «verd»,
// «groc», «roig», «blau» per a la vora superior), styles, classes. El
// contingut passa pel mini-llenguatge (com vf-callout) i pot portar un
// <vf-details> per a ampliar.
class VFConcepts extends VFElement {
    render() {
        this.classList.add('vf-concepts');
        processClasses(this, this.getAttribute('classes'));
        processStyles(this, this.getAttribute('styles'));
    }
}

class VFConcept extends VFElement {

    render() {
        const icon = this.getAttribute('icon') || 'fa-lightbulb';
        const title = this.getAttribute('title') || '';
        this.removeAttribute('title');
        const color = this.getAttribute('color');

        const html = processTextBoldAndLinks(this.innerHTML.trim());

        const card = document.createElement('div');
        card.classList.add('vf-concept');
        if (color) {
            card.classList.add('vf-concept-' + color);
        }

        const iconWrap = document.createElement('div');
        iconWrap.classList.add('vf-concept-icon');
        const i = document.createElement('i');
        // Admet «fa-x» (s'hi afig «fas») o la classe completa «far fa-x».
        icon.split(/\s+/).forEach((c) => i.classList.add(c));
        if (!/\bfa[srb]\b/.test(icon)) {
            i.classList.add('fas');
        }
        i.setAttribute('aria-hidden', 'true');
        iconWrap.appendChild(i);

        const t = document.createElement('p');
        t.classList.add('vf-concept-title');
        t.textContent = title;

        const body = document.createElement('div');
        body.classList.add('vf-concept-body');
        body.innerHTML = html;

        card.appendChild(iconWrap);
        card.appendChild(t);
        card.appendChild(body);

        processClasses(card, this.getAttribute('classes'));
        processStyles(card, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(card);
    }

}

customElements.define('vf-concepts', VFConcepts);
customElements.define('vf-concept', VFConcept);
