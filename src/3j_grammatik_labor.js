
        // ==========================================
        // DEUTSCH-GRAMMATIK-LABOR (bewusst schlank: 3 Werkzeuge)
        // ==========================================
        const GRAM_LAB_TABS = [
            ['fa-gears', 'Konjunktiv-Maschine'],
            ['fa-quote-right', 'Indirekte-Rede-Baukasten'],
            ['fa-bolt', 'Rechtschreib-Blitz']
        ];

        function renderGrammatikLabor(idx) {
            idx = idx || 0;
            if (typeof stopLaborAnimations === 'function') stopLaborAnimations();
            const c = document.getElementById('visuals-tab-content');
            c.innerHTML = `
                <div class="glass-card p-6 rounded-3xl space-y-5">
                    <div>
                        <span class="chip">Interaktives Deutsch-Labor</span>
                        <h2 class="text-2xl font-extrabold text-slate-800 mt-3">Grammatik zum Anfassen</h2>
                        <p class="text-slate-600 text-sm mt-1">Verbformen vergleichen, indirekte Rede zusammenbauen und Rechtschreibung im Schnelltest üben.</p>
                    </div>
                    <div class="flex flex-wrap gap-2 border-b border-slate-200/80 pb-3">
                        ${GRAM_LAB_TABS.map((t, i) => `<button type="button" onclick="renderGrammatikLabor(${i})" class="${i === idx ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}"><i class="fa-solid ${t[0]}"></i> ${t[1]}</button>`).join('')}
                    </div>
                    <div id="gram-lab-body"></div>
                </div>
            `;
            [gramLabMaschine, gramLabBaukasten, gramLabBlitz][idx]();
        }

        // ---------- 1. Konjunktiv-Maschine ----------
        const GRAM_PERSONEN = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie'];
        const GRAM_KI_END = ['e', 'est', 'e', 'en', 'et', 'en'];
        const GRAM_WUERDE = ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'];
        const gk2 = stem => GRAM_KI_END.map(e => stem + e);
        // stem = Infinitivstamm für den Konjunktiv I; praet und k2 vollständig ausgeschrieben
        const GRAM_VERBEN = [
            { inf: 'sein', praes: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], k1: ['sei', 'seist', 'sei', 'seien', 'seiet', 'seien'], praet: ['war', 'warst', 'war', 'waren', 'wart', 'waren'], k2: gk2('wär'), keepK2: true },
            { inf: 'haben', stem: 'hab', praes: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], praet: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'], k2: gk2('hätt'), keepK2: true },
            { inf: 'werden', stem: 'werd', praes: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'], praet: ['wurde', 'wurdest', 'wurde', 'wurden', 'wurdet', 'wurden'], k2: gk2('würd'), keepK2: true },
            { inf: 'können', stem: 'könn', praes: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], praet: ['konnte', 'konntest', 'konnte', 'konnten', 'konntet', 'konnten'], k2: gk2('könnt'), keepK2: true },
            { inf: 'müssen', stem: 'müss', praes: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'], praet: ['musste', 'musstest', 'musste', 'mussten', 'musstet', 'mussten'], k2: gk2('müsst'), keepK2: true },
            { inf: 'wissen', stem: 'wiss', praes: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'], praet: ['wusste', 'wusstest', 'wusste', 'wussten', 'wusstet', 'wussten'], k2: gk2('wüsst') },
            { inf: 'kommen', stem: 'komm', praes: ['komme', 'kommst', 'kommt', 'kommen', 'kommt', 'kommen'], praet: ['kam', 'kamst', 'kam', 'kamen', 'kamt', 'kamen'], k2: gk2('käm') },
            { inf: 'gehen', stem: 'geh', praes: ['gehe', 'gehst', 'geht', 'gehen', 'geht', 'gehen'], praet: ['ging', 'gingst', 'ging', 'gingen', 'gingt', 'gingen'], k2: gk2('ging') },
            { inf: 'geben', stem: 'geb', praes: ['gebe', 'gibst', 'gibt', 'geben', 'gebt', 'geben'], praet: ['gab', 'gabst', 'gab', 'gaben', 'gabt', 'gaben'], k2: gk2('gäb') },
            { inf: 'sehen', stem: 'seh', praes: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'], praet: ['sah', 'sahst', 'sah', 'sahen', 'saht', 'sahen'], k2: gk2('säh') },
            { inf: 'fahren', stem: 'fahr', praes: ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'], praet: ['fuhr', 'fuhrst', 'fuhr', 'fuhren', 'fuhrt', 'fuhren'], k2: gk2('führ') },
            { inf: 'laufen', stem: 'lauf', praes: ['laufe', 'läufst', 'läuft', 'laufen', 'lauft', 'laufen'], praet: ['lief', 'liefst', 'lief', 'liefen', 'lieft', 'liefen'], k2: gk2('lief') },
            { inf: 'schreiben', stem: 'schreib', praes: ['schreibe', 'schreibst', 'schreibt', 'schreiben', 'schreibt', 'schreiben'], praet: ['schrieb', 'schriebst', 'schrieb', 'schrieben', 'schriebt', 'schrieben'], k2: gk2('schrieb') },
            { inf: 'helfen', stem: 'helf', praes: ['helfe', 'hilfst', 'hilft', 'helfen', 'helft', 'helfen'], praet: ['half', 'halfst', 'half', 'halfen', 'halft', 'halfen'], k2: gk2('hülf'), old: true },
            { inf: 'spielen', stem: 'spiel', praes: ['spiele', 'spielst', 'spielt', 'spielen', 'spielt', 'spielen'], praet: ['spielte', 'spieltest', 'spielte', 'spielten', 'spieltet', 'spielten'], k2: gk2('spielt') },
            { inf: 'kaufen', stem: 'kauf', praes: ['kaufe', 'kaufst', 'kauft', 'kaufen', 'kauft', 'kaufen'], praet: ['kaufte', 'kauftest', 'kaufte', 'kauften', 'kauftet', 'kauften'], k2: gk2('kauft') },
            { inf: 'arbeiten', stem: 'arbeit', praes: ['arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeitet', 'arbeiten'], praet: ['arbeitete', 'arbeitetest', 'arbeitete', 'arbeiteten', 'arbeitetet', 'arbeiteten'], k2: gk2('arbeitet') }
        ];
        let gramVerb = 6;

        function gramFormen(v) {
            const k1 = v.k1 || gk2(v.stem);
            return GRAM_PERSONEN.map((p, i) => {
                const k1same = k1[i] === v.praes[i];
                const k2same = v.k2[i] === v.praet[i];
                let ind, why;
                if (!k1same) { ind = k1[i]; why = 'Konjunktiv I'; }
                else if (!k2same && !v.old) { ind = v.k2[i]; why = 'Konjunktiv II (Konj. I = Indikativ)'; }
                else { ind = `${GRAM_WUERDE[i]} ${v.inf}`; why = v.old && !k2same ? 'würde-Form (Konj. II veraltet)' : 'würde-Form (Konj. II = Präteritum)'; }
                return { p, praes: v.praes[i], k1: k1[i], k1same, praet: v.praet[i], k2: v.k2[i], k2same, ind, why };
            });
        }

        function gramLabMaschine() {
            const v = GRAM_VERBEN[gramVerb];
            const rows = gramFormen(v);
            document.getElementById('gram-lab-body').innerHTML = `
                <div class="space-y-4">
                    <p class="text-sm text-slate-600">Wähle ein Verb. Die Maschine zeigt alle Formen und markiert, wo Konjunktiv I und Indikativ (bzw. Konjunktiv II und Präteritum) <strong>gleich aussehen</strong>. Die letzte Spalte sagt dir, welche Form du in der <strong>indirekten Rede</strong> nimmst.</p>
                    <div class="flex flex-wrap gap-2">${GRAM_VERBEN.map((x, i) => `<button type="button" class="gram-chip ${i === gramVerb ? 'on' : ''}" onclick="gramSetVerb(${i})">${x.inf}</button>`).join('')}</div>
                    <div class="overflow-x-auto">
                        <table class="gram-table">
                            <thead><tr><th>Person</th><th>Indikativ Präsens</th><th>Konjunktiv I</th><th>Präteritum</th><th>Konjunktiv II</th><th>➜ indirekte Rede</th></tr></thead>
                            <tbody>${rows.map(r => `
                                <tr>
                                    <td class="font-bold">${r.p}</td>
                                    <td>${r.praes}</td>
                                    <td class="${r.k1same ? 'same' : 'ok'}">${r.k1}${r.k1same ? '<small>= Indikativ</small>' : ''}</td>
                                    <td>${r.praet}</td>
                                    <td class="${r.k2same ? 'same' : ''}">${r.k2}${r.k2same ? '<small>= Präteritum</small>' : ''}</td>
                                    <td class="pick">${r.p === 'er/sie/es' ? 'er' : r.p} ${r.ind}<small>${r.why}</small></td>
                                </tr>`).join('')}</tbody>
                        </table>
                    </div>
                    <div class="feedback ok !mt-0 text-sm"><strong>So liest du die Tabelle:</strong> Grau durchgestrichen = nicht vom Indikativ bzw. Präteritum zu unterscheiden. ${v.keepK2 ? `Bei <strong>${v.inf}</strong> nimmst du die echte Konjunktiv-II-Form – keine würde-Form.` : v.old ? `<strong>${v.k2[2]}</strong> ist korrekt, klingt aber veraltet – darum nimmt man meist die würde-Form.` : 'Probiere ein regelmäßiges Verb wie „spielen“ und vergleiche mit „kommen“!'}</div>
                </div>`;
        }
        function gramSetVerb(i) { gramVerb = i; gramLabMaschine(); }

        // ---------- 2. Indirekte-Rede-Baukasten ----------
        const GRAM_BAU = [
            { d: 'Lena sagt: „Ich habe heute keine Zeit.“', t: 'Lena sagt, {0} {1} {2} keine Zeit.', s: [['sie', 'ich', 'du'], ['habe', 'hätte', 'hat'], ['an diesem Tag', 'heute', 'morgen']], e: 'ich → sie · „sie habe“ ist als Konjunktiv I erkennbar (Indikativ: sie hat) · heute → an diesem Tag.' },
            { d: 'Die Jungs sagen: „Wir haben morgen Training.“', t: 'Die Jungs sagen, {0} {1} {2} Training.', s: [['sie', 'wir', 'ihr'], ['hätten', 'haben', 'habe'], ['am nächsten Tag', 'morgen', 'am Vortag']], e: 'wir → sie · „sie haben“ (Konj. I) = Indikativ → Konjunktiv II „hätten“ · morgen → am nächsten Tag.' },
            { d: 'Herr Kaya erklärt: „Ich bin hier der neue Hausmeister.“', t: 'Herr Kaya erklärt, {0} {1} {2} der neue Hausmeister.', s: [['er', 'ich', 'sie'], ['sei', 'ist', 'wäre'], ['dort', 'hier', 'heute']], e: 'ich → er · Konjunktiv I von sein: „er sei“ · hier → dort.' },
            { d: 'Die Kinder erzählen: „Wir spielen jeden Tag Fußball.“', t: 'Die Kinder erzählen, sie {0}.', s: [['würden jeden Tag Fußball spielen', 'spielen jeden Tag Fußball', 'spielten jeden Tag Fußball']], e: '„sie spielen“ = Indikativ, „sie spielten“ = Präteritum → beide nicht erkennbar → würde-Form.' },
            { d: 'Mia sagte: „Ich war gestern im Kino.“', t: 'Mia sagte, {0} {1} {2} im Kino gewesen.', s: [['sie', 'ich', 'er'], ['sei', 'wäre', 'ist'], ['am Vortag', 'gestern', 'am nächsten Tag']], e: 'Vergangenheit: sei + Partizip II („sei gewesen“). Der Konjunktiv I ist erkennbar, darum nicht „wäre“ · gestern → am Vortag.' },
            { d: 'Der Trainer fragt das Team: „Habt ihr eure Schuhe dabei?“ – ein Spieler berichtet:', t: 'Der Trainer fragt, {0} {1} unsere Schuhe dabei {2}.', s: [['ob', 'dass', 'wann'], ['wir', 'ihr', 'sie'], ['hätten', 'habt', 'haben']], e: 'Ja/Nein-Frage → „ob“ · ihr → wir (der Spieler gehört zum Team) · „wir haben“ = Indikativ → „hätten“, Verb ans Ende.' },
            { d: 'Oma fragt die Enkel: „Wann kommt ihr mich besuchen?“ – ein Enkel berichtet:', t: 'Oma fragt, {0} {1} sie besuchen {2}.', s: [['wann', 'ob', 'dass'], ['wir', 'ihr', 'sie'], ['kämen', 'kommen', 'kommt']], e: 'W-Frage → Fragewort bleibt · ihr → wir · „wir kommen“ = Indikativ → Konjunktiv II „kämen“ (erkennbar am Umlaut).' },
            { d: 'Die Lehrerin ruft der Klasse zu: „Packt eure Sachen ein!“ – eine Schülerin berichtet:', t: 'Die Lehrerin ruft, {0} {1} unsere Sachen einpacken.', s: [['wir', 'ihr', 'sie'], ['sollten', 'sollen', 'packt']], e: 'Aufforderungen gibst du mit „sollen“ wieder · ihr → wir · „wir sollen“ = Indikativ → „sollten“.' }
        ];
        const gramBau = { i: 0, pick: {}, checked: false, right: 0, done: 0, orders: {} };

        function gramLabBaukasten() {
            const it = GRAM_BAU[gramBau.i];
            if (!gramBau.orders[gramBau.i]) gramBau.orders[gramBau.i] = it.s.map(o => shuffle(o.map((_, k) => k)));
            const ord = gramBau.orders[gramBau.i];
            const parts = it.t.split(/(\{\d\})/);
            const sentence = parts.map(p => {
                const m = p.match(/^\{(\d)\}$/);
                if (!m) return `<span>${p}</span>`;
                const si = +m[1], val = gramBau.pick[si];
                const cls = gramBau.checked ? (val === 0 ? 'is-ok' : 'is-bad') : '';
                return `<select class="exam-select gram-slot ${cls}" ${gramBau.checked ? 'disabled' : ''} onchange="gramBauPick(${si}, this.value)" aria-label="Lücke ${si + 1}">
                    <option value="">…</option>${ord[si].map(k => `<option value="${k}" ${val === k ? 'selected' : ''}>${it.s[si][k]}</option>`).join('')}</select>`;
            }).join(' ');
            const all = it.s.every((_, si) => gramBau.pick[si] !== undefined);
            const ok = gramBau.checked && it.s.every((_, si) => gramBau.pick[si] === 0);
            document.getElementById('gram-lab-body').innerHTML = `
                <div class="space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="eyebrow">Satz ${gramBau.i + 1} von ${GRAM_BAU.length} – baue die indirekte Rede</div>
                        <div class="text-xs font-extrabold text-slate-500"><i class="fa-solid fa-circle-check text-emerald-500"></i> ${gramBau.right} von ${gramBau.done} ganz richtig</div>
                    </div>
                    <div class="gram-direct"><i class="fa-solid fa-quote-left text-green-300 mr-2"></i>${it.d}</div>
                    <div class="gram-build">${sentence}</div>
                    ${gramBau.checked ? `
                        <div class="feedback ${ok ? 'ok' : 'bad'}"><strong>${ok ? '<i class="fa-solid fa-circle-check"></i> Alles richtig!' : '<i class="fa-solid fa-circle-xmark"></i> Richtig wäre: ' + it.t.replace(/\{(\d)\}/g, (_, n) => '<strong>' + it.s[+n][0] + '</strong>')}</strong><br>${it.e}</div>
                        <button type="button" class="btn btn-primary btn-sm" onclick="gramBauNext()">${gramBau.i + 1 < GRAM_BAU.length ? 'Nächster Satz <i class="fa-solid fa-arrow-right"></i>' : 'Noch einmal von vorn <i class="fa-solid fa-arrows-rotate"></i>'}</button>`
                    : `<button type="button" class="btn btn-primary btn-sm" ${all ? '' : 'disabled'} onclick="gramBauCheck()"><i class="fa-solid fa-check"></i> Prüfen</button>`}
                </div>`;
        }
        function gramBauPick(si, v) { if (gramBau.checked) return; if (v === '') delete gramBau.pick[si]; else gramBau.pick[si] = +v; gramLabBaukasten(); }
        function gramBauCheck() {
            const it = GRAM_BAU[gramBau.i];
            if (!it.s.every((_, si) => gramBau.pick[si] !== undefined)) return;
            gramBau.checked = true; gramBau.done++;
            if (it.s.every((_, si) => gramBau.pick[si] === 0)) gramBau.right++;
            gramLabBaukasten();
        }
        function gramBauNext() {
            gramBau.pick = {}; gramBau.checked = false;
            if (gramBau.i + 1 < GRAM_BAU.length) gramBau.i++;
            else { gramBau.i = 0; gramBau.right = 0; gramBau.done = 0; gramBau.orders = {}; }
            gramLabBaukasten();
        }

        // ---------- 3. Rechtschreib-Blitz ----------
        const GRAM_BLITZ = [
            { k: 'das/dass', s: 'Ich glaube, ___ es morgen regnet.', o: ['dass', 'das'], e: 'Nicht ersetzbar – Konjunktion nach „glauben“.' },
            { k: 'das/dass', s: 'Das Buch, ___ auf dem Tisch liegt, gehört mir.', o: ['das', 'dass'], e: 'Relativpronomen: „…, welches auf dem Tisch liegt“.' },
            { k: 'das/dass', s: '___ finde ich super!', o: ['Das', 'Dass'], e: 'Demonstrativpronomen: „Dieses finde ich super!“' },
            { k: 'das/dass', s: 'Er lernte so viel, ___ er eine Eins schrieb.', o: ['dass', 'das'], e: '„so … dass“ drückt eine Folge aus – nicht ersetzbar.' },
            { k: 'das/dass', s: 'Weißt du, ___ das Spiel abgesagt ist?', o: ['dass', 'das'], e: 'Konjunktion nach „wissen“ – „Weißt du, dieses …“ ergibt keinen Sinn.' },
            { k: 'das/dass', s: 'Wo ist das Heft, ___ ich dir geliehen habe?', o: ['das', 'dass'], e: 'Relativpronomen: „das Heft, welches ich dir geliehen habe“.' },
            { k: 'Doppelkonsonant', s: 'Wir spielen mit dem ___.', o: ['Ball', 'Bal'], e: 'Kurzes a, nur ein Konsonant hörbar → ll.' },
            { k: 'Doppelkonsonant', s: 'Gib mir bitte deine ___.', o: ['Hand', 'Hannd'], e: 'Nach dem kurzen a folgen n und d – zwei Konsonanten, also keine Verdopplung.' },
            { k: 'Doppelkonsonant', s: 'Im ___ ist es heiß.', o: ['Sommer', 'Somer'], e: 'Som-mer: kurzes o, ein Konsonant → mm.' },
            { k: 'Doppelkonsonant', s: 'Die ___ schläft auf dem Sofa.', o: ['Katze', 'Kazze', 'Katse'], e: 'Statt zz schreibt man tz.' },
            { k: 'Doppelkonsonant', s: 'Der Tee ist ohne ___.', o: ['Zucker', 'Zukker', 'Zuker'], e: 'Statt kk schreibt man ck.' },
            { k: 'Doppelkonsonant', s: 'Am Himmel zieht eine ___ vorbei.', o: ['Wolke', 'Wollke'], e: 'l und k – zwei Konsonanten, keine Verdopplung.' },
            { k: 'i/ie', s: 'Ich schreibe dir einen ___.', o: ['Brief', 'Brif'], e: 'Langes i → ie.' },
            { k: 'i/ie', s: 'Das ___ spielt im Garten.', o: ['Kind', 'Kiend'], e: 'Kurzes i → i.' },
            { k: 'i/ie', s: 'Wir gehen heute ins ___.', o: ['Kino', 'Kieno'], e: 'Fremdwort: langes i ohne e.' },
            { k: 'i/ie', s: 'Kannst du ___ helfen?', o: ['ihm', 'iem', 'im'], e: 'Pronomen mit ih: ihr, ihm, ihn, ihnen.' },
            { k: 'i/ie', s: 'Ich muss noch ___.', o: ['telefonieren', 'telefoniren'], e: 'Verben auf -ieren immer mit ie.' },
            { k: 'i/ie', s: 'Der ___ hat Streifen.', o: ['Tiger', 'Tieger'], e: 'Fremdwort: langes i ohne e.' },
            { k: 's/ss/ß', s: 'Wir gehen über die ___.', o: ['Straße', 'Strasse', 'Strase'], e: 'Langes a, zischendes s → ß.' },
            { k: 's/ss/ß', s: 'Im ___ schwimmen Fische.', o: ['Fluss', 'Fluß', 'Flus'], e: 'Kurzes u, zischendes s → ss (Flüsse).' },
            { k: 's/ss/ß', s: 'Die ___ duftet.', o: ['Rose', 'Rosse', 'Roße'], e: 'Summendes s → s.' },
            { k: 's/ss/ß', s: 'Ich ___ es nicht.', o: ['weiß', 'weiss', 'weis'], e: 'Nach ei steht bei zischendem s ß.' },
            { k: 's/ss/ß', s: 'Gestern ___ wir Pizza.', o: ['aßen', 'assen', 'asen'], e: 'Langes a, zischendes s → ß (aber: essen mit ss).' },
            { k: 's/ss/ß', s: 'Das ___ ist grün.', o: ['Gras', 'Grass', 'Graß'], e: 'Verlängern: Gräser – das s summt → s.' },
            { k: 'groß/klein', s: 'Beim ___ höre ich Musik.', o: ['Lesen', 'lesen'], e: '„beim“ = bei dem – versteckter Artikel → groß.' },
            { k: 'groß/klein', s: 'Sie springt am ___.', o: ['weitesten', 'Weitesten'], e: 'Superlativ mit „am“ → klein.' },
            { k: 'groß/klein', s: 'Ich wünsche dir alles ___.', o: ['Gute', 'gute'], e: 'Nach „alles“ wird das Adjektiv nominalisiert → groß.' },
            { k: 'groß/klein', s: 'Wir haben nichts ___ gesehen.', o: ['Neues', 'neues'], e: 'Nach „nichts“ → groß.' },
            { k: 'groß/klein', s: '___ ist gesund.', o: ['Schwimmen', 'schwimmen'], e: 'Artikelprobe: „Das Schwimmen ist gesund.“ → groß.' },
            { k: 'groß/klein', s: 'Welche Jacke nimmst du? – Die ___.', o: ['blaue', 'Blaue'], e: 'Das Nomen „Jacke“ ist mitgedacht → klein.' }
        ];
        const GRAM_BLITZ_KAT = ['Alle', 'das/dass', 'Doppelkonsonant', 'i/ie', 's/ss/ß', 'groß/klein'];
        const gramBlitz = { kat: 'Alle', order: null, i: 0, answered: null, right: 0, total: 0, opts: null };

        function gramBlitzStart(kat) {
            gramBlitz.kat = kat;
            gramBlitz.order = shuffle(GRAM_BLITZ.map((_, i) => i).filter(i => kat === 'Alle' || GRAM_BLITZ[i].k === kat));
            gramBlitz.i = 0; gramBlitz.answered = null; gramBlitz.right = 0; gramBlitz.total = 0; gramBlitz.opts = null;
            gramBlitzRender();
        }
        function gramLabBlitz() { if (!gramBlitz.order) gramBlitzStart('Alle'); else gramBlitzRender(); }
        function gramBlitzRender() {
            const it = GRAM_BLITZ[gramBlitz.order[gramBlitz.i]];
            if (!gramBlitz.opts) gramBlitz.opts = shuffle(it.o.map((_, k) => k));
            const ans = gramBlitz.answered;
            const filled = ans === null ? it.s.replace('___', '<span class="gram-gap">___</span>') : it.s.replace('___', `<span class="gram-gap ${ans === 0 ? 'ok' : 'bad'}">${it.o[0]}</span>`);
            document.getElementById('gram-lab-body').innerHTML = `
                <div class="space-y-4">
                    <div class="flex flex-wrap gap-2">${GRAM_BLITZ_KAT.map(k => `<button type="button" class="gram-chip ${k === gramBlitz.kat ? 'on' : ''}" onclick="gramBlitzStart('${k}')">${k}</button>`).join('')}</div>
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="eyebrow">Aufgabe ${gramBlitz.i + 1} von ${gramBlitz.order.length} · <span class="normal-case">${it.k}</span></div>
                        <div class="text-xs font-extrabold text-slate-500"><i class="fa-solid fa-circle-check text-emerald-500"></i> ${gramBlitz.right} von ${gramBlitz.total} richtig</div>
                    </div>
                    <div class="gram-direct text-lg">${filled}</div>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">${gramBlitz.opts.map(k => {
                        let cls = '';
                        if (ans !== null) cls = k === 0 ? 'correct' : (k === ans ? 'wrong' : 'dim');
                        return `<button type="button" class="opt ${cls}" ${ans !== null ? 'disabled' : ''} onclick="gramBlitzPick(${k})"><span class="flex-1 text-center font-extrabold">${it.o[k]}</span></button>`;
                    }).join('')}</div>
                    ${ans !== null ? `<div class="feedback ${ans === 0 ? 'ok' : 'bad'}"><strong>${ans === 0 ? '<i class="fa-solid fa-circle-check"></i> Richtig!' : `<i class="fa-solid fa-circle-xmark"></i> Richtig ist: ${it.o[0]}`}</strong><br>${it.e}</div>
                        <button type="button" class="btn btn-primary btn-sm" onclick="gramBlitzNext()">${gramBlitz.i + 1 < gramBlitz.order.length ? 'Weiter <i class="fa-solid fa-arrow-right"></i>' : 'Noch eine Runde <i class="fa-solid fa-arrows-rotate"></i>'}</button>` : ''}
                </div>`;
        }
        function gramBlitzPick(k) {
            if (gramBlitz.answered !== null) return;
            gramBlitz.answered = k; gramBlitz.total++;
            if (k === 0) gramBlitz.right++;
            gramBlitzRender();
        }
        function gramBlitzNext() {
            if (gramBlitz.i + 1 < gramBlitz.order.length) { gramBlitz.i++; gramBlitz.answered = null; gramBlitz.opts = null; gramBlitzRender(); }
            else gramBlitzStart(gramBlitz.kat);
        }
