// vf-mission: «Missió del dia» de l'Agència de Ciberagents. Targeta fosca
// d'estil «expedient secret» amb l'etiqueta de la sessió, un títol i el text
// de la missió (admet el mini-llenguatge de processTextBoldAndLinks) i un
// botó per a escoltar-la en veu alta.
//
//   <vf-mission session="S1" title="Radiografia del meu dispositiu">
//       Benvinguts a l'Agència. Pau s'ha comprat un mòbil...
//   </vf-mission>
//
// Atributs: session (text curt de l'etiqueta, p. ex. «S1»), title, label
// (substituïx «Missió del dia», p. ex. «Briefing»), mute (sense botó
// d'escoltar), styles, classes.
class VFMission extends VFElement {

    render() {
        const session = this.getAttribute('session') || '';
        const title = this.getAttribute('title') || '';
        const labelText = this.getAttribute('label') || 'Missió del dia';
        // L'atribut title faria eixir un tooltip natiu en tota la targeta.
        this.removeAttribute('title');

        const html = processTextBoldAndLinks(this.innerHTML.trim());

        const card = document.createElement('div');
        card.classList.add('vf-mission');

        const head = document.createElement('div');
        head.classList.add('vf-mission-head');
        head.innerHTML = '<i class="fas fa-user-secret" aria-hidden="true"></i>';
        const label = document.createElement('span');
        label.classList.add('vf-mission-label');
        label.textContent = labelText + (session ? ' · ' + session : '');
        head.appendChild(label);

        const body = document.createElement('div');
        body.classList.add('vf-mission-text');
        body.innerHTML = html;

        const speak = this.hasAttribute('mute') ? null : vfSpeakButton(() => (title ? title + '. ' : '') + body.textContent.trim(), 'Escolta la missió');
        if (speak) {
            head.appendChild(speak);
        }

        card.appendChild(head);
        if (title) {
            const t = document.createElement('p');
            t.classList.add('vf-mission-title');
            t.textContent = title;
            card.appendChild(t);
        }
        card.appendChild(body);

        processClasses(card, this.getAttribute('classes'));
        processStyles(card, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(card);
    }

}

customElements.define('vf-mission', VFMission);
