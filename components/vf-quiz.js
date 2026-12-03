// vf-quiz: qüestionari amb retroacció immediata, una pregunta per pantalla
// i pantalla final amb la nota per a ensenyar al professorat.
//
//   <vf-quiz title="Repara o tira?" scale="10">
//       <vf-q explain="És una decisió de disseny, no un desgast normal.">
//           Què és l'obsolescència programada?
//           <vf-opt>Que un aparell es fa vell perquè l'usem molt</vf-opt>
//           <vf-opt correct>Dissenyar un producte perquè...</vf-opt>
//       </vf-q>
//       ...
//   </vf-quiz>
//
// Tres tipus de pregunta:
//   - Resposta única (per defecte): un clic i es corregeix.
//   - Resposta múltiple: <vf-q multi>. Es marquen totes les opcions que
//     calga (poden ser `correct` diverses) i es prem «Comprova». Només
//     compta com a encert si la selecció coincideix exactament.
//   - Classificar: <vf-q groups="Activa|Passiva">. Cada <vf-opt group="Activa">
//     s'ha d'assignar a un dels grups; encert si totes van al seu lloc.
//
// vf-q i vf-opt NO són components: només marcatge que llig vf-quiz.
// Atributs de vf-quiz: title, scale (nota màxima, per defecte 10; «0» amaga
// la nota i només mostra els encerts), final (missatge de la pantalla
// final, per defecte «Ensenya aquesta pantalla al professorat»), styles,
// classes. Atributs de vf-q: explain (retroacció general que es mostra en
// respondre, tant si s'encerta com si no; admet el mini-llenguatge),
// multi, groups. Atributs de vf-opt: correct, group (en preguntes de
// classificar), explain (per què és o no és correcta aquesta opció; es
// mostra davall de cada opció després de respondre).
class VFQuiz extends VFElement {

    render() {
        const qs = Array.from(this.querySelectorAll('vf-q'));
        if (qs.length === 0) {
            console.warn('vf-quiz: no hi ha cap <vf-q>');
            return;
        }
        this.title_ = this.getAttribute('title') || 'Qüestionari';
        this.removeAttribute('title');
        const scaleAttr = this.getAttribute('scale');
        this.scale = scaleAttr === null ? 10 : parseFloat(scaleAttr) || 0;
        this.finalMsg = this.getAttribute('final') || 'Ensenya aquesta pantalla al professorat.';

        this.questions = qs.map((q) => {
            const groups = (q.getAttribute('groups') || '').split('|').map((g) => g.trim()).filter((g) => g);
            const opts = Array.from(q.querySelectorAll('vf-opt')).map((o) => ({
                html: processTextBoldAndLinks(o.innerHTML.trim()),
                correct: o.hasAttribute('correct'),
                group: (o.getAttribute('group') || '').trim(),
                explain: o.hasAttribute('explain') ? processTextBoldAndLinks(o.getAttribute('explain')) : ''
            }));
            const clone = q.cloneNode(true);
            clone.querySelectorAll('vf-opt').forEach((o) => o.remove());
            return {
                html: processTextBoldAndLinks(clone.innerHTML.trim()),
                explain: q.hasAttribute('explain') ? processTextBoldAndLinks(q.getAttribute('explain')) : '',
                type: groups.length > 1 ? 'sort' : (q.hasAttribute('multi') ? 'multi' : 'single'),
                groups: groups,
                opts: opts
            };
        });

        this.box = document.createElement('div');
        this.box.classList.add('vf-quiz');
        processClasses(this.box, this.getAttribute('classes'));
        processStyles(this.box, this.getAttribute('styles'));

        this.innerHTML = '';
        this.appendChild(this.box);
        this.start();
    }

    start() {
        this.current = 0;
        this.hits = 0;
        this.answers = [];
        this.showQuestion();
    }

    header() {
        const head = document.createElement('div');
        head.classList.add('vf-quiz-head');
        const t = document.createElement('span');
        t.classList.add('vf-quiz-title');
        t.innerHTML = '<i class="fas fa-gamepad" aria-hidden="true"></i> ';
        t.appendChild(document.createTextNode(this.title_));
        head.appendChild(t);

        const dots = document.createElement('div');
        dots.classList.add('vf-quiz-dots');
        dots.setAttribute('aria-hidden', 'true');
        this.questions.forEach((q, i) => {
            const d = document.createElement('span');
            d.classList.add('vf-quiz-dot');
            if (i < this.answers.length) {
                d.classList.add(this.answers[i] ? 'vf-quiz-dot-ok' : 'vf-quiz-dot-ko');
            } else if (i === this.current) {
                d.classList.add('vf-quiz-dot-now');
            }
            dots.appendChild(d);
        });
        head.appendChild(dots);
        return head;
    }

    showQuestion() {
        const q = this.questions[this.current];
        removeAllChildren(this.box);
        this.box.appendChild(this.header());

        const counter = document.createElement('p');
        counter.classList.add('vf-quiz-counter');
        counter.textContent = 'Pregunta ' + (this.current + 1) + ' de ' + this.questions.length;
        this.box.appendChild(counter);

        const qRow = document.createElement('div');
        qRow.classList.add('vf-quiz-question');
        const qText = document.createElement('div');
        qText.classList.add('vf-quiz-question-text');
        qText.innerHTML = q.html;
        qRow.appendChild(qText);
        const speak = this.hasAttribute('mute') ? null : vfSpeakButton(() => {
            return qText.textContent + '. ' + q.opts.map((o, i) => 'Opció ' + 'ABCDEFGHIJ'[i] + ': ' + VFQuiz.plain(o.html)).join('. ');
        }, 'Escolta la pregunta');
        if (speak) {
            qRow.appendChild(speak);
        }
        this.box.appendChild(qRow);

        if (q.type !== 'single') {
            const hint = document.createElement('p');
            hint.classList.add('vf-quiz-hint');
            hint.innerHTML = q.type === 'multi'
                ? '<i class="fas fa-check-double" aria-hidden="true"></i> Pot haver-hi més d\'una resposta correcta: marca-les totes i prem «Comprova».'
                : '<i class="fas fa-random" aria-hidden="true"></i> Tria un grup per a cada element i prem «Comprova».';
            this.box.appendChild(hint);
        }

        const list = document.createElement('div');
        list.classList.add('vf-quiz-options');
        this.box.appendChild(list);

        this.feedback = document.createElement('div');
        this.feedback.classList.add('vf-quiz-feedback');
        this.feedback.setAttribute('aria-live', 'polite');

        if (q.type === 'sort') {
            this.buildSort(q, list);
        } else {
            this.buildChoice(q, list);
        }
        this.box.appendChild(this.feedback);
    }

    // Opcions de resposta única o múltiple.
    buildChoice(q, list) {
        const selected = new Set();
        const rows = q.opts.map((o, i) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.classList.add('vf-quiz-option');
            const letter = document.createElement('span');
            letter.classList.add('vf-quiz-letter');
            letter.textContent = 'ABCDEFGHIJ'[i];
            const txt = document.createElement('span');
            txt.classList.add('vf-quiz-option-text');
            txt.innerHTML = o.html;
            b.append(letter, txt);
            if (q.type === 'multi') {
                b.setAttribute('aria-pressed', 'false');
                b.addEventListener('click', () => {
                    if (selected.has(i)) {
                        selected.delete(i);
                    } else {
                        selected.add(i);
                    }
                    b.setAttribute('aria-pressed', selected.has(i) ? 'true' : 'false');
                    b.classList.toggle('vf-quiz-selected', selected.has(i));
                    check.disabled = selected.size === 0;
                });
            } else {
                b.addEventListener('click', () => {
                    selected.add(i);
                    this.correctChoice(q, rows, selected);
                });
            }
            const wrap = document.createElement('div');
            wrap.classList.add('vf-quiz-option-wrap');
            wrap.appendChild(b);
            list.appendChild(wrap);
            return { wrap: wrap, btn: b };
        });

        let check = null;
        if (q.type === 'multi') {
            check = this.checkButton(() => this.correctChoice(q, rows, selected));
            check.disabled = true;
            list.appendChild(check);
        }
    }

    correctChoice(q, rows, selected) {
        let ok = true;
        q.opts.forEach((o, i) => {
            if (o.correct !== selected.has(i)) {
                ok = false;
            }
        });
        rows.forEach((r, i) => {
            const o = q.opts[i];
            const sel = selected.has(i);
            r.btn.disabled = true;
            if (o.correct && sel) {
                r.btn.classList.add('vf-quiz-correct');
                r.btn.insertAdjacentHTML('beforeend', '<i class="fas fa-check vf-quiz-mark" aria-label="correcta"></i>');
            } else if (o.correct) {
                // Correcta però no marcada (només en resposta múltiple, o la bona en resposta única)
                r.btn.classList.add(q.type === 'multi' ? 'vf-quiz-missed' : 'vf-quiz-correct');
                r.btn.insertAdjacentHTML('beforeend', '<i class="fas fa-check vf-quiz-mark" aria-label="correcta"></i>');
            } else if (sel) {
                r.btn.classList.add('vf-quiz-wrong');
                r.btn.insertAdjacentHTML('beforeend', '<i class="fas fa-times vf-quiz-mark" aria-label="la teua resposta"></i>');
            }
            this.optExplain(r.wrap, o);
        });
        // L'explicació de cada opció ja es veu davall d'ella; ací només va
        // l'explicació general de la pregunta (si n'hi ha).
        this.finish(ok, q.explain);
    }

    // Preguntes de classificar.
    buildSort(q, list) {
        const choice = new Array(q.opts.length).fill(null);
        let check = null;
        const rows = q.opts.map((o, i) => {
            const row = document.createElement('div');
            row.classList.add('vf-quiz-sort-row');
            const txt = document.createElement('span');
            txt.classList.add('vf-quiz-option-text');
            txt.innerHTML = o.html;
            const chips = document.createElement('span');
            chips.classList.add('vf-quiz-sort-chips');
            chips.setAttribute('role', 'group');
            chips.setAttribute('aria-label', 'Grup per a: ' + VFQuiz.plain(o.html));
            const btns = q.groups.map((g, gi) => {
                const c = document.createElement('button');
                c.type = 'button';
                c.classList.add('vf-quiz-chip');
                c.textContent = g;
                c.setAttribute('aria-pressed', 'false');
                c.addEventListener('click', () => {
                    choice[i] = gi;
                    btns.forEach((x, xi) => {
                        x.classList.toggle('vf-quiz-chip-on', xi === gi);
                        x.setAttribute('aria-pressed', xi === gi ? 'true' : 'false');
                    });
                    check.disabled = choice.some((x) => x === null);
                });
                chips.appendChild(c);
                return c;
            });
            row.append(txt, chips);
            const wrap = document.createElement('div');
            wrap.classList.add('vf-quiz-option-wrap');
            wrap.appendChild(row);
            list.appendChild(wrap);
            return { wrap: wrap, row: row, btns: btns };
        });
        check = this.checkButton(() => {
            let ok = true;
            rows.forEach((r, i) => {
                const o = q.opts[i];
                const right = q.groups[choice[i]] === o.group;
                if (!right) {
                    ok = false;
                }
                r.btns.forEach((b) => { b.disabled = true; });
                r.row.classList.add(right ? 'vf-quiz-correct' : 'vf-quiz-wrong');
                r.row.insertAdjacentHTML('beforeend', right
                    ? '<i class="fas fa-check vf-quiz-mark" aria-label="correcta"></i>'
                    : '<i class="fas fa-times vf-quiz-mark" aria-label="incorrecta"></i>');
                if (!right) {
                    const p = document.createElement('p');
                    p.classList.add('vf-quiz-opt-explain');
                    p.innerHTML = '<strong>Va en: ' + o.group + '.</strong> ' + o.explain;
                    r.wrap.appendChild(p);
                } else {
                    this.optExplain(r.wrap, o);
                }
            });
            this.finish(ok, q.explain);
        });
        check.disabled = true;
        list.appendChild(check);
    }

    checkButton(fn) {
        const b = document.createElement('button');
        b.type = 'button';
        b.classList.add('btn', 'btn-primary', 'btn-short', 'vf-quiz-check');
        b.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Comprova';
        b.addEventListener('click', () => {
            b.remove();
            fn();
        });
        return b;
    }

    optExplain(wrap, o) {
        if (!o.explain) {
            return;
        }
        const p = document.createElement('p');
        p.classList.add('vf-quiz-opt-explain');
        p.innerHTML = o.explain;
        wrap.appendChild(p);
    }

    finish(ok, explain) {
        this.answers.push(ok);
        if (ok) {
            this.hits++;
        }

        // Actualitza els punts del marcador superior.
        const dots = this.box.querySelectorAll('.vf-quiz-dot');
        if (dots[this.current]) {
            dots[this.current].classList.remove('vf-quiz-dot-now');
            dots[this.current].classList.add(ok ? 'vf-quiz-dot-ok' : 'vf-quiz-dot-ko');
        }

        this.feedback.classList.add(ok ? 'vf-quiz-feedback-ok' : 'vf-quiz-feedback-ko');
        const msg = document.createElement('p');
        msg.innerHTML = (ok
            ? '<i class="fas fa-check-circle" aria-hidden="true"></i> <strong>Correcte!</strong> '
            : '<i class="fas fa-times-circle" aria-hidden="true"></i> <strong>No és aquesta.</strong> ')
            + (explain || '');
        this.feedback.appendChild(msg);

        const next = document.createElement('button');
        next.type = 'button';
        next.classList.add('btn', 'btn-primary', 'btn-short');
        const last = this.current === this.questions.length - 1;
        next.innerHTML = last
            ? 'Veure el resultat <i class="fas fa-flag-checkered" aria-hidden="true"></i>'
            : 'Següent <i class="fas fa-arrow-right" aria-hidden="true"></i>';
        next.addEventListener('click', () => {
            if (last) {
                this.showEnd();
            } else {
                this.current++;
                this.showQuestion();
            }
        });
        this.feedback.appendChild(next);
        next.focus({ preventScroll: true });
    }

    showEnd() {
        removeAllChildren(this.box);
        this.current = this.questions.length;
        this.box.appendChild(this.header());

        const n = this.questions.length;
        const ratio = this.hits / n;
        const end = document.createElement('div');
        end.classList.add('vf-quiz-end');

        const trophy = document.createElement('div');
        trophy.classList.add('vf-quiz-trophy');
        trophy.innerHTML = ratio >= 0.9 ? '🏆' : ratio >= 0.7 ? '🥇' : ratio >= 0.5 ? '👍' : '💪';
        trophy.setAttribute('aria-hidden', 'true');
        end.appendChild(trophy);

        const hits = document.createElement('p');
        hits.classList.add('vf-quiz-hits');
        hits.textContent = 'Has encertat ' + this.hits + ' de ' + n;
        end.appendChild(hits);

        if (this.scale > 0) {
            const nota = Math.round(this.hits * this.scale / n * 100) / 100;
            const p = document.createElement('p');
            p.classList.add('vf-quiz-score');
            p.textContent = 'Nota: ' + String(nota).replace('.', ',') + ' / ' + this.scale;
            end.appendChild(p);
        }

        const stamp = document.createElement('p');
        stamp.classList.add('vf-quiz-time');
        const now = new Date();
        stamp.textContent = this.title_ + ' · ' + now.toLocaleDateString('ca-ES') + ' ' + now.toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit' });
        end.appendChild(stamp);

        const msg = document.createElement('p');
        msg.classList.add('vf-quiz-final');
        msg.innerHTML = '<i class="fas fa-user-secret" aria-hidden="true"></i> ' + processTextBoldAndLinks(this.finalMsg);
        end.appendChild(msg);

        const again = document.createElement('button');
        again.type = 'button';
        again.classList.add('btn', 'btn-primary', 'btn-primary-inverse', 'btn-short');
        again.innerHTML = '<i class="fas fa-redo" aria-hidden="true"></i> Torna a començar';
        again.addEventListener('click', () => this.start());
        end.appendChild(again);

        this.box.appendChild(end);
    }

    static plain(html) {
        const d = document.createElement('div');
        d.innerHTML = html;
        return d.textContent;
    }

}

customElements.define('vf-quiz', VFQuiz);
