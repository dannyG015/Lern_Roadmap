
        // ==========================================
        // PGW-LABOR (Wahl-Detektiv, Stimmzettel, Volksentscheid-Spiel, Schul-Mitbestimmung, Operatoren, Text-Check)
        // Alles lokal im Browser – kein Netz, Eingaben werden nie als HTML eingesetzt und nicht gespeichert.
        // Parteien und Personen auf dem Stimmzettel sind frei erfunden.
        // ==========================================
        function pgwEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
        function pgwNum(n) { return Number(n).toLocaleString('de-DE'); }

        // ---------- Lernbilder in den Level-Texten (data-pfig) ----------
        function pgwAfterRender(root) {
            root.querySelectorAll('[data-pfig]').forEach(el => {
                const k = el.getAttribute('data-pfig');
                if (k === 'stufen') el.innerHTML = pgwStufenSVG();
                else if (k === 'gremien') el.innerHTML = pgwGremienHTML(false);
                else if (k === 'schaubild') el.innerHTML = `<figure class="panel p-3 my-2">${pgwBarsSVG(PGW_UMFRAGE)}<figcaption class="text-[11px] text-slate-500 mt-1">Fiktives Beispiel für den Unterricht: Umfrage in einer 8. Klasse (25 Befragte, Mehrfachnennungen möglich).</figcaption></figure>`;
            });
        }

        const PGW_UMFRAGE = {
            title: 'Welche Beteiligung würdet ihr nutzen?',
            source: 'Umfrage Klasse 8b, 2026 · 25 Befragte · Mehrfachnennungen',
            unit: 'Anzahl der Nennungen',
            max: 25,
            bars: [['Online-Petition', 18], ['Wählen ab 16', 15], ['Demonstration', 9], ['Eingabe', 7], ['Partei', 3]]
        };

        function pgwBarsSVG(d) {
            const w = 560, h = 300, L = 46, B = h - 52, R = w - 14, T = 46;
            const n = d.bars.length, slot = (R - L) / n, bw = slot * 0.56;
            const sy = v => B - v / d.max * (B - T);
            let grid = '', bars = '';
            for (let v = 0; v <= d.max; v += 5) grid += `<line x1="${L}" y1="${sy(v)}" x2="${R}" y2="${sy(v)}" stroke="#e2e8f0" /><text x="${L - 8}" y="${sy(v) + 4}" text-anchor="end" fill="#64748b">${v}</text>`;
            d.bars.forEach(([label, v], i) => {
                const x = L + i * slot + (slot - bw) / 2;
                bars += `<rect x="${x.toFixed(1)}" y="${sy(v).toFixed(1)}" width="${bw.toFixed(1)}" height="${(B - sy(v)).toFixed(1)}" rx="6" fill="url(#pgwBar)" />`;
                bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(sy(v) - 6).toFixed(1)}" text-anchor="middle" font-weight="800" fill="#9f1239">${v}</text>`;
                bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${B + 18}" text-anchor="middle" fill="#334155" font-size="11.5">${pgwEsc(label)}</text>`;
            });
            return `<svg viewBox="0 0 ${w} ${h}" class="w-full h-auto block" role="img" aria-label="${pgwEsc(d.title)}" style="font-size:12px;font-family:inherit">
                <defs><linearGradient id="pgwBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fb7185" /><stop offset="1" stop-color="#e11d48" /></linearGradient></defs>
                <text x="${L}" y="20" font-weight="800" font-size="15" fill="#0f172a">${pgwEsc(d.title)}</text>
                <text x="${L}" y="36" fill="#64748b" font-size="11">${pgwEsc(d.source)}</text>
                ${grid}
                <line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="#475569" stroke-width="1.5" />
                ${bars}
                <text x="${R}" y="${h - 6}" text-anchor="end" fill="#64748b" font-size="11">${pgwEsc(d.unit)}</text>
            </svg>`;
        }

        function pgwStufenSVG() {
            const box = (x, title, sub, num, col) => `
                <g transform="translate(${x},28)">
                    <rect width="150" height="104" rx="16" fill="${col}" opacity=".12" stroke="${col}" stroke-width="2" />
                    <text x="75" y="30" text-anchor="middle" font-weight="800" font-size="15" fill="#0f172a">${title}</text>
                    <text x="75" y="56" text-anchor="middle" font-weight="800" font-size="16" fill="${col}">${num}</text>
                    <text x="75" y="80" text-anchor="middle" font-size="11.5" fill="#475569">${sub}</text>
                </g>`;
            const arrow = x => `<g transform="translate(${x},70)"><line x1="0" y1="10" x2="34" y2="10" stroke="#94a3b8" stroke-width="3" /><polygon points="34,3 46,10 34,17" fill="#94a3b8" /></g>`;
            return `<figure class="panel p-3 my-2"><svg viewBox="0 0 560 170" class="w-full h-auto block" role="img" aria-label="Volksgesetzgebung in drei Stufen" style="font-family:inherit">
                ${box(6, '1. Volksinitiative', 'Unterschriften', '10.000', '#e11d48')}
                ${arrow(160)}
                ${box(206, '2. Volksbegehren', 'in 3 Wochen', '5 %', '#db2777')}
                ${arrow(360)}
                ${box(406, '3. Volksentscheid', 'Mehrheit + Quorum', 'alle stimmen ab', '#7c3aed')}
                <text x="280" y="160" text-anchor="middle" font-size="11.5" fill="#64748b">Nach Stufe 1 und 2 kann die Bürgerschaft das Anliegen übernehmen – dann ist das Ziel erreicht.</text>
            </svg></figure>`;
        }

        const PGW_GREMIEN = [
            { id: 'klasse', name: 'Klasse / Klassenrat', who: 'alle Schüler einer Klasse', text: 'Bespricht Anliegen, stimmt ab und wählt die Klassensprecher.' },
            { id: 'ks', name: 'Klassensprecher (§ 63)', who: 'von der Klasse gewählt', text: 'Vertritt die Klasse gegenüber Lehrkräften und bringt Anliegen in den Schülerrat.' },
            { id: 'sr', name: 'Schülerrat (§ 64)', who: 'alle Klassensprecher, Schulsprecher, Vertreter im Kreisschülerrat', text: 'Vertritt die Interessen aller Schüler und wählt die Vertreter für die Schulkonferenz und den Kreisschülerrat.' },
            { id: 'ss', name: 'Schulsprecher (§ 65)', who: 'gewählt', text: 'Vertritt die Schüler nach den Beschlüssen des Schülerrats gegenüber Schulleitung, Lehrerkonferenz, Elternrat und Schulkonferenz.' },
            { id: 'sk', name: 'Schulkonferenz', who: 'Lehrkräfte, Eltern, Schüler, Schulleitung', text: 'Wichtigstes Gremium der Schule: berät und entscheidet gemeinsam über wichtige Schulangelegenheiten.' },
            { id: 'ksr', name: 'Kreisschülerrat (§ 67)', who: 'Vertreter der Schülerräte einer Region', text: 'Austausch und Interessenvertretung über die eigene Schule hinaus.' },
            { id: 'skh', name: 'SchülerInnenkammer Hamburg', who: 'gewählte Vertreter aus ganz Hamburg', text: 'Vertritt alle Hamburger Schüler gegenüber der Schulbehörde.' }
        ];

        function pgwGremienHTML(interactive) {
            const node = (id, extra) => {
                const g = PGW_GREMIEN.find(x => x.id === id);
                return `<${interactive ? `button type="button" onclick="pgwGremium('${id}')"` : 'div'} class="pgw-gremium ${extra || ''}" id="pgw-g-${id}"><span class="font-extrabold text-sm">${g.name}</span><span class="text-[11px] text-slate-500 block">${g.who}</span></${interactive ? 'button' : 'div'}>`;
            };
            const down = '<div class="text-center text-rose-400 font-extrabold leading-none">▼</div>';
            return `<div class="panel p-3 my-2 space-y-1.5">
                ${node('skh')}${down}
                ${node('ksr')}${down}
                <div class="grid grid-cols-2 gap-2">${node('ss')}${node('sk', 'is-key')}</div>${down}
                ${node('sr')}${down}
                ${node('ks')}${down}
                ${node('klasse')}
                ${interactive ? '' : '<p class="text-[11px] text-slate-500 pt-1">Die Pfeile zeigen den Weg der Vertretung von unten (Klasse) nach oben (ganz Hamburg).</p>'}
            </div>`;
        }

        // ==========================================
        // LABOR-RAHMEN
        // ==========================================
        const PGW_LAB_TABS = [
            ['fa-magnifying-glass', 'Wahl-Detektiv'],
            ['fa-check-to-slot', 'Stimmzettel Hamburg'],
            ['fa-people-group', 'Volksentscheid-Spiel'],
            ['fa-school-flag', 'Mitbestimmung Schule'],
            ['fa-list-check', 'Operatoren-Trainer'],
            ['fa-pen-fancy', 'Text-Check']
        ];

        function renderPgwLabor(idx) {
            idx = idx || 0;
            if (typeof stopLaborAnimations === 'function') stopLaborAnimations();
            const c = document.getElementById('visuals-tab-content');
            c.innerHTML = `
                <div class="glass-card p-6 rounded-3xl space-y-5">
                    <div>
                        <span class="chip">Interaktives PGW-Labor</span>
                        <h2 class="text-2xl font-extrabold text-slate-800 mt-3">Demokratie zum Ausprobieren</h2>
                        <p class="text-slate-600 text-sm mt-1">Fälle prüfen, wählen wie in Hamburg, einen Volksentscheid durchspielen und eigene Texte checken.</p>
                    </div>
                    <div class="flex flex-wrap gap-2 border-b border-slate-200/80 pb-3">
                        ${PGW_LAB_TABS.map((t, i) => `<button type="button" onclick="renderPgwLabor(${i})" class="${i === idx ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}"><i class="fa-solid ${t[0]}"></i> ${t[1]}</button>`).join('')}
                    </div>
                    <div id="pgw-lab-body"></div>
                </div>
            `;
            [pgwLabDetektiv, pgwLabStimmzettel, pgwLabVolk, pgwLabSchule, pgwLabOperatoren, pgwLabText][idx]();
        }

        // ---------- 1. Wahl-Detektiv ----------
        const PGW_FAELLE = [
            { t: 'Nur wer ein Haus besitzt, darf an der Wahl teilnehmen.', a: 'allgemein', e: 'Menschen ohne Hausbesitz werden ausgeschlossen – die Wahl ist nicht allgemein.' },
            { t: 'Ein Wahlhelfer schaut Frau B. in der Wahlkabine über die Schulter.', a: 'geheim', e: 'Das Wahlgeheimnis ist verletzt: Niemand darf sehen, wo man sein Kreuz macht.' },
            { t: 'Die Stimmen von Menschen mit Abitur zählen doppelt.', a: 'gleich', e: 'Nicht jede Stimme hat dasselbe Gewicht – die Wahl ist nicht gleich.' },
            { t: 'Die Bürger wählen Wahlleute, die dann über das Parlament abstimmen.', a: 'unmittelbar', e: 'Zwischen Wähler und Parlament steht eine Zwischenstufe – die Wahl ist nicht unmittelbar.' },
            { t: 'Ein Unternehmer droht: „Wer Partei X wählt, wird entlassen.“', a: 'frei', e: 'Drohungen setzen die Wähler unter Druck – die Wahl ist nicht frei.' },
            { t: 'Frauen dürfen nicht wählen.', a: 'allgemein', e: 'Eine Gruppe wird wegen ihres Geschlechts ausgeschlossen. Erst seit 1918 dürfen Frauen in Deutschland wählen.' },
            { t: 'Wer nicht zur Wahl geht, muss 50 Euro Strafe zahlen.', a: 'frei', e: 'Zur freien Wahl gehört auch die Freiheit, nicht zu wählen.' },
            { t: 'Die 16-jährige Sara wählt in Hamburg die Bürgerschaft.', a: 'kein Verstoß', e: 'In Hamburg darf man Bürgerschaft und Bezirksversammlungen ab 16 wählen. Ein Mindestalter gilt für alle gleich.' },
            { t: 'Herr K. wählt per Briefwahl und versichert, den Stimmzettel selbst und unbeobachtet ausgefüllt zu haben.', a: 'kein Verstoß', e: 'Die Briefwahl ist erlaubt – mit der Versicherung und dem verschlossenen Umschlag bleiben freie und geheime Wahl gewahrt.' },
            { t: 'Im Wahllokal muss man den Stimmzettel offen vor allen in die Urne werfen.', a: 'geheim', e: 'Wenn alle den Stimmzettel sehen, ist die Wahl nicht geheim.' },
            { t: 'Für jede Stimme einer bestimmten Partei bekommen Wähler 20 Euro.', a: 'frei', e: 'Stimmenkauf beeinflusst die Entscheidung – die Wahl ist nicht frei (und strafbar).' },
            { t: 'In Stadtteil A kommen auf einen Abgeordneten 10.000 Wähler, in Stadtteil B nur 1.000.', a: 'gleich', e: 'Die Stimmen in B haben zehnmal mehr Gewicht – Erfolgswert und Zählwert sind nicht gleich.' },
            { t: 'Wer keinen Schulabschluss hat, darf nicht wählen.', a: 'allgemein', e: 'Eine Gruppe wird wegen ihrer Bildung ausgeschlossen.' },
            { t: 'Die Wählerinnen und Wähler kreuzen eine Partei an, deren Kandidaten direkt ins Parlament einziehen.', a: 'kein Verstoß', e: 'Die Stimme wirkt direkt – das ist eine unmittelbare Wahl.' }
        ];
        const PGW_GRUNDSAETZE = ['allgemein', 'unmittelbar', 'frei', 'gleich', 'geheim', 'kein Verstoß'];
        const pgwDet = { order: null, i: 0, right: 0, total: 0, answered: null };

        function pgwLabDetektiv() {
            if (!pgwDet.order) pgwDet.order = shuffle(PGW_FAELLE.map((_, i) => i));
            pgwDetRender();
        }
        function pgwDetRender() {
            const f = PGW_FAELLE[pgwDet.order[pgwDet.i]];
            const ans = pgwDet.answered;
            document.getElementById('pgw-lab-body').innerHTML = `
                <div class="space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="eyebrow">Fall ${pgwDet.i + 1} von ${PGW_FAELLE.length} – welcher Wahlgrundsatz ist verletzt?</div>
                        <div class="text-xs font-extrabold text-slate-500"><i class="fa-solid fa-circle-check text-emerald-500"></i> ${pgwDet.right} von ${pgwDet.total} richtig</div>
                    </div>
                    <div class="pgw-case"><i class="fa-solid fa-quote-left text-rose-300 mr-2"></i>${f.t}</div>
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">${PGW_GRUNDSAETZE.map(g => {
                        let cls = '';
                        if (ans) cls = g === f.a ? 'correct' : (g === ans ? 'wrong' : 'dim');
                        return `<button type="button" class="opt ${cls}" ${ans ? 'disabled' : ''} onclick="pgwDetPick('${g}')"><span class="flex-1 text-center font-extrabold">${g}</span></button>`;
                    }).join('')}</div>
                    ${ans ? `<div class="feedback ${ans === f.a ? 'ok' : 'bad'}"><strong>${ans === f.a ? '<i class="fa-solid fa-circle-check"></i> Richtig!' : `<i class="fa-solid fa-circle-xmark"></i> Richtig wäre: ${f.a}`}</strong><br>${f.e}</div>
                        <button type="button" class="btn btn-primary btn-sm" onclick="pgwDetNext()">${pgwDet.i + 1 < PGW_FAELLE.length ? 'Nächster Fall <i class="fa-solid fa-arrow-right"></i>' : 'Noch einmal von vorn <i class="fa-solid fa-arrows-rotate"></i>'}</button>` : ''}
                </div>`;
        }
        function pgwDetPick(g) {
            if (pgwDet.answered) return;
            pgwDet.answered = g;
            pgwDet.total++;
            if (g === PGW_FAELLE[pgwDet.order[pgwDet.i]].a) pgwDet.right++;
            pgwDetRender();
        }
        function pgwDetNext() {
            pgwDet.answered = null;
            if (pgwDet.i + 1 < PGW_FAELLE.length) pgwDet.i++;
            else { pgwDet.order = shuffle(PGW_FAELLE.map((_, i) => i)); pgwDet.i = 0; pgwDet.right = 0; pgwDet.total = 0; }
            pgwDetRender();
        }

        // ---------- 2. Stimmzettel Hamburg (erfundene Parteien und Personen) ----------
        const PGW_LISTEN = ['Partei Blau', 'Partei Grün', 'Partei Gelb', 'Partei Lila', 'Partei Orange'];
        const PGW_PERSONEN = [['Anna Becker', 'Partei Blau'], ['Mehmet Yilmaz', 'Partei Blau'], ['Lea Hansen', 'Partei Grün'], ['Jonas Petersen', 'Partei Grün'], ['Sofia Ricci', 'Partei Gelb'], ['Tom Schulz', 'Partei Lila'], ['Nina Wolff', 'Partei Orange']];
        const pgwZettel = { land: PGW_LISTEN.map(() => 0), kreis: PGW_PERSONEN.map(() => 0), result: null };

        function pgwLabStimmzettel() {
            document.getElementById('pgw-lab-body').innerHTML = `
                <div class="space-y-4">
                    <p class="text-sm text-slate-600">Bei der Bürgerschaftswahl hast du <strong>10 Stimmen</strong>: 5 auf dem Landeslisten-Zettel und 5 auf dem Wahlkreis-Zettel. Du darfst <strong>kumulieren</strong> (bis zu 5 Stimmen auf eine Liste oder Person) und <strong>panaschieren</strong> (verteilen). Parteien und Personen sind erfunden.</p>
                    <div class="grid md:grid-cols-2 gap-4">
                        <div class="pgw-ballot"><div class="pgw-ballot-head">Landeslisten <span id="pgw-z-land-sum"></span></div><div id="pgw-z-land"></div></div>
                        <div class="pgw-ballot"><div class="pgw-ballot-head">Wahlkreis <span id="pgw-z-kreis-sum"></span></div><div id="pgw-z-kreis"></div></div>
                    </div>
                    <div class="flex flex-wrap gap-2">
                        <button type="button" class="btn btn-primary btn-sm" onclick="pgwZettelCheck()"><i class="fa-solid fa-box-archive"></i> Stimmzettel in die Urne</button>
                        <button type="button" class="btn btn-ghost btn-sm" onclick="pgwZettelReset()"><i class="fa-solid fa-rotate-left"></i> Neu ausfüllen</button>
                    </div>
                    <div id="pgw-z-result"></div>
                </div>`;
            pgwZettelRender();
        }
        function pgwZettelRender() {
            const row = (kind, i, label, sub) => {
                const v = pgwZettel[kind][i];
                return `<div class="pgw-ballot-row"><div class="flex-1 min-w-0"><div class="font-bold text-sm">${label}</div>${sub ? `<div class="text-[11px] text-slate-500">${sub}</div>` : ''}</div>
                    <div class="flex items-center gap-1">
                        <button type="button" class="pgw-step" onclick="pgwZettelSet('${kind}',${i},-1)" ${v ? '' : 'disabled'} aria-label="Stimme weg">−</button>
                        <span class="pgw-crosses" aria-label="${v} Stimmen">${v ? '✗'.repeat(v) : '<span class="text-slate-300">–</span>'}</span>
                        <button type="button" class="pgw-step" onclick="pgwZettelSet('${kind}',${i},1)" aria-label="Stimme dazu">+</button>
                    </div></div>`;
            };
            document.getElementById('pgw-z-land').innerHTML = PGW_LISTEN.map((l, i) => row('land', i, l, '')).join('');
            document.getElementById('pgw-z-kreis').innerHTML = PGW_PERSONEN.map((p, i) => row('kreis', i, p[0], p[1])).join('');
            ['land', 'kreis'].forEach(k => {
                const sum = pgwZettel[k].reduce((a, b) => a + b, 0);
                const el = document.getElementById(`pgw-z-${k}-sum`);
                el.textContent = `${sum} / 5`;
                el.className = 'pgw-sum ' + (sum > 5 ? 'bad' : sum === 5 ? 'ok' : '');
            });
        }
        function pgwZettelSet(kind, i, d) {
            pgwZettel[kind][i] = Math.max(0, Math.min(5, pgwZettel[kind][i] + d));
            document.getElementById('pgw-z-result').innerHTML = '';
            pgwZettelRender();
        }
        function pgwZettelReset() { pgwZettel.land = PGW_LISTEN.map(() => 0); pgwZettel.kreis = PGW_PERSONEN.map(() => 0); document.getElementById('pgw-z-result').innerHTML = ''; pgwZettelRender(); }
        function pgwZettelCheck() {
            const lines = [];
            let allOk = true;
            [['land', 'Landeslisten-Zettel'], ['kreis', 'Wahlkreis-Zettel']].forEach(([k, name]) => {
                const arr = pgwZettel[k], sum = arr.reduce((a, b) => a + b, 0), used = arr.filter(v => v > 0).length, maxOne = Math.max(...arr);
                if (sum > 5) { allOk = false; lines.push(`❌ <strong>${name}: ungültig</strong> – ${sum} Stimmen, erlaubt sind höchstens 5.`); }
                else if (sum === 0) lines.push(`⚪ <strong>${name}:</strong> keine Stimme vergeben – der Zettel zählt nicht für eine Partei oder Person.`);
                else {
                    const how = used > 1 && maxOne > 1 ? 'kumuliert und panaschiert' : used > 1 ? 'panaschiert (verteilt)' : maxOne > 1 ? 'kumuliert (gehäuft)' : 'eine Stimme vergeben';
                    lines.push(`✅ <strong>${name}: gültig</strong> – ${sum} von 5 Stimmen, ${how}.${sum < 5 ? ' Nicht genutzte Stimmen verfallen einfach.' : ''}`);
                }
            });
            document.getElementById('pgw-z-result').innerHTML = `<div class="feedback ${allOk ? 'ok' : 'bad'}">${lines.join('<br>')}</div>`;
        }

        // ---------- 3. Volksentscheid-Spiel ----------
        // Zahlen nach hamburg.de (Grundlage: Wahlberechtigte der letzten Bürgerschaftswahl)
        const PGW_VOLK = { berechtigte: 1316691, begehren: 65835, quorum: 263338, initiative: 10000 };
        const pgwVolk = { stufe: 1, sig1: 6000, sig2: 40000, ja: 200000, nein: 150000, log: [] };

        function pgwLabVolk() {
            document.getElementById('pgw-lab-body').innerHTML = `
                <div class="space-y-4">
                    <p class="text-sm text-slate-600">Eure erfundene Initiative <strong>„Mehr Trinkbrunnen für Hamburg“</strong> will ein Gesetz durchsetzen. Spielt die drei Stufen der Volksgesetzgebung durch. Die Hürden entsprechen den Hamburger Regeln (Grundlage: ${pgwNum(PGW_VOLK.berechtigte)} Wahlberechtigte).</p>
                    <div id="pgw-v-steps" class="grid grid-cols-3 gap-2"></div>
                    <div id="pgw-v-main"></div>
                    <div id="pgw-v-log" class="space-y-1"></div>
                </div>`;
            pgwVolkRender();
        }
        function pgwVolkRender() {
            const v = pgwVolk;
            document.getElementById('pgw-v-steps').innerHTML = ['Volksinitiative', 'Volksbegehren', 'Volksentscheid'].map((n, i) => `<div class="pgw-step-chip ${v.stufe === i + 1 ? 'on' : v.stufe > i + 1 ? 'done' : ''}">${i + 1}. ${n}</div>`).join('');
            const main = document.getElementById('pgw-v-main');
            const slider = (id, min, max, step, val, label) => `<label class="block"><div class="flex justify-between text-sm font-extrabold"><span>${label}</span><span id="${id}-v">${pgwNum(val)}</span></div><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}" class="w-full accent-rose-600"></label>`;
            if (v.stufe === 1) {
                main.innerHTML = `<div class="panel p-4 space-y-3"><div class="eyebrow">Stufe 1: Volksinitiative – mindestens ${pgwNum(PGW_VOLK.initiative)} Unterschriften</div>
                    ${slider('pgw-s1', 0, 20000, 500, v.sig1, 'Gesammelte Unterschriften')}
                    <button type="button" class="btn btn-primary btn-sm" onclick="pgwVolkStep1()">Unterschriften einreichen</button></div>`;
            } else if (v.stufe === 2) {
                main.innerHTML = `<div class="panel p-4 space-y-3"><div class="eyebrow">Stufe 2: Volksbegehren – ${pgwNum(PGW_VOLK.begehren)} Unterschriften (5 %) in drei Wochen</div>
                    ${slider('pgw-s2', 0, 120000, 1000, v.sig2, 'Unterschriften in drei Wochen')}
                    <button type="button" class="btn btn-primary btn-sm" onclick="pgwVolkStep2()">Volksbegehren abschließen</button></div>`;
            } else if (v.stufe === 3) {
                main.innerHTML = `<div class="panel p-4 space-y-3"><div class="eyebrow">Stufe 3: Volksentscheid (nicht am Tag einer Wahl)</div>
                    <p class="text-xs text-slate-500">Angenommen, wenn mehr Ja als Nein <strong>und</strong> mindestens ${pgwNum(PGW_VOLK.quorum)} Ja-Stimmen (ein Fünftel der Wahlberechtigten).</p>
                    ${slider('pgw-ja', 0, 500000, 5000, v.ja, 'Ja-Stimmen')}
                    ${slider('pgw-nein', 0, 500000, 5000, v.nein, 'Nein-Stimmen')}
                    <button type="button" class="btn btn-primary btn-sm" onclick="pgwVolkStep3()">Abstimmung auszählen</button></div>`;
            } else {
                main.innerHTML = `<div class="panel p-4 space-y-2"><div class="text-lg font-extrabold">${v.stufe === 4 ? '🎉 Ziel erreicht!' : '🛑 Die Initiative ist gescheitert.'}</div><button type="button" class="btn btn-ghost btn-sm" onclick="pgwVolkReset()"><i class="fa-solid fa-rotate-left"></i> Noch einmal spielen</button></div>`;
            }
            ['pgw-s1', 'pgw-s2', 'pgw-ja', 'pgw-nein'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.oninput = () => { document.getElementById(id + '-v').textContent = pgwNum(el.value); };
            });
            document.getElementById('pgw-v-log').innerHTML = v.log.map(l => `<div class="feedback ${l.ok ? 'ok' : 'bad'} !mt-0">${l.t}</div>`).join('');
        }
        function pgwVolkLog(ok, t) { pgwVolk.log.push({ ok, t }); }
        function pgwVolkBuergerschaft(nextStufe) {
            // Die Bürgerschaft entscheidet per Zufall – wie in echt kann sie das Anliegen übernehmen oder ablehnen
            if (Math.random() < 0.3) { pgwVolkLog(true, '🏛️ Die Bürgerschaft <strong>übernimmt</strong> euer Anliegen und beschließt das Gesetz selbst. Die weiteren Stufen sind nicht nötig!'); pgwVolk.stufe = 4; }
            else { pgwVolkLog(true, '🏛️ Die Bürgerschaft <strong>lehnt</strong> das Anliegen ab. Ihr dürft die nächste Stufe beantragen.'); pgwVolk.stufe = nextStufe; }
        }
        function pgwVolkStep1() {
            pgwVolk.sig1 = +document.getElementById('pgw-s1').value;
            if (pgwVolk.sig1 >= PGW_VOLK.initiative) { pgwVolkLog(true, `✅ Volksinitiative zustande gekommen: ${pgwNum(pgwVolk.sig1)} Unterschriften (nötig: ${pgwNum(PGW_VOLK.initiative)}).`); pgwVolkBuergerschaft(2); }
            else { pgwVolkLog(false, `❌ Nur ${pgwNum(pgwVolk.sig1)} Unterschriften – für eine Volksinitiative sind ${pgwNum(PGW_VOLK.initiative)} nötig.`); pgwVolk.stufe = 5; }
            pgwVolkRender();
        }
        function pgwVolkStep2() {
            pgwVolk.sig2 = +document.getElementById('pgw-s2').value;
            if (pgwVolk.sig2 >= PGW_VOLK.begehren) { pgwVolkLog(true, `✅ Volksbegehren erfolgreich: ${pgwNum(pgwVolk.sig2)} Unterschriften in drei Wochen (nötig: ${pgwNum(PGW_VOLK.begehren)} = 5 %).`); pgwVolkBuergerschaft(3); }
            else { pgwVolkLog(false, `❌ Nur ${pgwNum(pgwVolk.sig2)} Unterschriften – nötig sind ${pgwNum(PGW_VOLK.begehren)} (5 % der Wahlberechtigten) in drei Wochen.`); pgwVolk.stufe = 5; }
            pgwVolkRender();
        }
        function pgwVolkStep3() {
            const ja = +document.getElementById('pgw-ja').value, nein = +document.getElementById('pgw-nein').value;
            pgwVolk.ja = ja; pgwVolk.nein = nein;
            const mehr = ja > nein, quorum = ja >= PGW_VOLK.quorum;
            if (mehr && quorum) { pgwVolkLog(true, `✅ Volksentscheid angenommen: ${pgwNum(ja)} Ja gegen ${pgwNum(nein)} Nein – Mehrheit und Quorum (${pgwNum(PGW_VOLK.quorum)}) erreicht. Das Gesetz gilt!`); pgwVolk.stufe = 4; }
            else if (mehr) { pgwVolkLog(false, `❌ Zwar Mehrheit (${pgwNum(ja)} Ja zu ${pgwNum(nein)} Nein), aber das <strong>Quorum</strong> ist verfehlt: nötig sind ${pgwNum(PGW_VOLK.quorum)} Ja-Stimmen. Der Vorschlag gilt nicht.`); pgwVolk.stufe = 5; }
            else { pgwVolkLog(false, `❌ Keine Mehrheit: ${pgwNum(ja)} Ja gegen ${pgwNum(nein)} Nein. Der Vorschlag ist abgelehnt.`); pgwVolk.stufe = 5; }
            pgwVolkRender();
        }
        function pgwVolkReset() { pgwVolk.stufe = 1; pgwVolk.log = []; pgwVolkRender(); }

        // ---------- 4. Mitbestimmung in der Schule ----------
        const PGW_WER = [
            { t: 'Die Klasse möchte über das Ziel des Wandertags abstimmen.', a: 'Klasse / Klassenrat', e: 'Das betrifft nur die Klasse – sie bespricht und stimmt im Klassenrat ab.' },
            { t: 'Alle Klassensprecher wollen gemeinsam eine Aktion gegen Müll in der Pause planen.', a: 'Schülerrat', e: 'Der Schülerrat vertritt alle Schüler und kann solche Aktionen beschließen.' },
            { t: 'Wichtige Regeln für das Zusammenleben an der ganzen Schule sollen geändert werden.', a: 'Schulkonferenz', e: 'Über wichtige Angelegenheiten der Schule beraten und entscheiden Lehrkräfte, Eltern und Schüler gemeinsam in der Schulkonferenz.' },
            { t: 'Ein Schüler findet seine Mathenote ungerecht.', a: 'Lehrkraft', e: 'Noten vergibt die Lehrkraft. Man kann nachfragen und um ein Gespräch bitten – abstimmen kann man darüber nicht.' },
            { t: 'Die Schüler aller Hamburger Schulen wollen der Schulbehörde ihre Meinung zu einem neuen Gesetz mitteilen.', a: 'SchülerInnenkammer', e: 'Die SchülerInnenkammer vertritt die Schüler ganz Hamburgs gegenüber der Schulbehörde.' },
            { t: 'Der Schülerrat hat einen Wunsch beschlossen – wer trägt ihn der Schulleitung vor?', a: 'Schulsprecher', e: 'Die Schulsprecher vertreten die Beschlüsse des Schülerrats gegenüber der Schulleitung.' }
        ];
        const PGW_WER_OPTS = ['Klasse / Klassenrat', 'Schülerrat', 'Schulsprecher', 'Schulkonferenz', 'SchülerInnenkammer', 'Lehrkraft'];
        const pgwWer = { i: 0, answered: null, right: 0 };

        function pgwLabSchule() {
            document.getElementById('pgw-lab-body').innerHTML = `
                <div class="grid lg:grid-cols-2 gap-5 items-start">
                    <div class="space-y-2">
                        <div class="eyebrow">Tippe auf ein Gremium</div>
                        ${pgwGremienHTML(true)}
                        <div id="pgw-g-info" class="lesson lesson-simple"><p class="lesson-text">Wähle oben ein Gremium aus, um zu sehen, wer dazugehört und was es macht.</p></div>
                    </div>
                    <div class="space-y-3" id="pgw-wer"></div>
                </div>`;
            pgwWerRender();
        }
        function pgwGremium(id) {
            const g = PGW_GREMIEN.find(x => x.id === id);
            document.querySelectorAll('.pgw-gremium').forEach(b => b.classList.toggle('on', b.id === 'pgw-g-' + id));
            const box = document.getElementById('pgw-g-info');
            box.innerHTML = `<div class="lesson-title"><span>🏫</span> ${g.name}</div><p class="lesson-text"><strong>Wer:</strong> ${g.who}<br><strong>Aufgabe:</strong> ${g.text}</p>`;
        }
        function pgwWerRender() {
            const c = PGW_WER[pgwWer.i], ans = pgwWer.answered;
            document.getElementById('pgw-wer').innerHTML = `
                <div class="eyebrow">Wer ist zuständig? (${pgwWer.i + 1}/${PGW_WER.length})</div>
                <div class="pgw-case">${c.t}</div>
                <div class="grid grid-cols-2 gap-2">${PGW_WER_OPTS.map(o => {
                    let cls = '';
                    if (ans) cls = o === c.a ? 'correct' : (o === ans ? 'wrong' : 'dim');
                    return `<button type="button" class="opt ${cls}" ${ans ? 'disabled' : ''} onclick="pgwWerPick('${o}')"><span class="flex-1 text-center text-sm font-bold">${o}</span></button>`;
                }).join('')}</div>
                ${ans ? `<div class="feedback ${ans === c.a ? 'ok' : 'bad'}"><strong>${ans === c.a ? 'Richtig!' : 'Richtig wäre: ' + c.a}</strong><br>${c.e}</div>
                    <button type="button" class="btn btn-primary btn-sm" onclick="pgwWerNext()">${pgwWer.i + 1 < PGW_WER.length ? 'Nächster Fall' : 'Von vorn'} <i class="fa-solid fa-arrow-right"></i></button>` : ''}`;
        }
        function pgwWerPick(o) { if (pgwWer.answered) return; pgwWer.answered = o; if (o === PGW_WER[pgwWer.i].a) pgwWer.right++; pgwWerRender(); }
        function pgwWerNext() { pgwWer.answered = null; pgwWer.i = (pgwWer.i + 1) % PGW_WER.length; pgwWerRender(); }

        // ---------- 5. Operatoren-Trainer ----------
        const PGW_OPS = [
            ['nennen', 'I', 'Kurz aufzählen, ohne Erklärung.'],
            ['beschreiben', 'I', 'Sachlich und geordnet in eigenen Worten wiedergeben.'],
            ['zusammenfassen', 'I', 'Das Wichtigste kurz in eigenen Worten wiedergeben.'],
            ['darstellen', 'I', 'Einen Sachverhalt geordnet und verständlich wiedergeben.'],
            ['erklären', 'II', 'Gründe und Zusammenhänge verständlich machen.'],
            ['erläutern', 'II', 'Erklären und zusätzlich mit Beispielen veranschaulichen.'],
            ['analysieren', 'II', 'Material schrittweise untersuchen und die Kernaussage herausarbeiten.'],
            ['vergleichen', 'II', 'Gemeinsamkeiten und Unterschiede nach Kriterien gegenüberstellen.'],
            ['auswerten', 'II', 'Material (z. B. ein Schaubild) untersuchen und Ergebnisse formulieren.'],
            ['beurteilen', 'III', 'Ein begründetes Sachurteil mit Kriterien fällen.'],
            ['bewerten', 'III', 'Ein Urteil mit eigenen Wertmaßstäben begründen.'],
            ['Stellung nehmen', 'III', 'Eine eigene, begründete Meinung formulieren.'],
            ['erörtern', 'III', 'Pro und Contra abwägen und ein begründetes Fazit ziehen.']
        ];
        const pgwOp = { cur: null, answered: null, right: 0, total: 0 };
        function pgwLabOperatoren() { pgwOpNext(); }
        function pgwOpNext() {
            let n;
            do { n = PGW_OPS[Math.floor(Math.random() * PGW_OPS.length)]; } while (pgwOp.cur && n[0] === pgwOp.cur[0]);
            pgwOp.cur = n; pgwOp.answered = null;
            pgwOpRender();
        }
        function pgwOpRender() {
            const [op, afb, def] = pgwOp.cur, ans = pgwOp.answered;
            document.getElementById('pgw-lab-body').innerHTML = `
                <div class="space-y-4 max-w-xl">
                    <div class="flex flex-wrap items-center justify-between gap-2"><div class="eyebrow">Zu welchem Anforderungsbereich gehört der Operator?</div><div class="text-xs font-extrabold text-slate-500">${pgwOp.right} von ${pgwOp.total} richtig</div></div>
                    <div class="pgw-op">„${op}“</div>
                    <div class="grid grid-cols-3 gap-2">${['I', 'II', 'III'].map(a => {
                        let cls = '';
                        if (ans) cls = a === afb ? 'correct' : (a === ans ? 'wrong' : 'dim');
                        const sub = { I: 'wiedergeben', II: 'erklären & anwenden', III: 'urteilen' }[a];
                        return `<button type="button" class="opt ${cls}" ${ans ? 'disabled' : ''} onclick="pgwOpPick('${a}')"><span class="flex-1 text-center"><span class="block font-extrabold">AFB ${a}</span><span class="block text-[11px] opacity-80">${sub}</span></span></button>`;
                    }).join('')}</div>
                    ${ans ? `<div class="feedback ${ans === afb ? 'ok' : 'bad'}"><strong>„${op}“ = AFB ${afb}.</strong> ${def}</div><button type="button" class="btn btn-primary btn-sm" onclick="pgwOpNext()">Nächster Operator <i class="fa-solid fa-arrow-right"></i></button>` : ''}
                </div>`;
        }
        function pgwOpPick(a) { if (pgwOp.answered) return; pgwOp.answered = a; pgwOp.total++; if (a === pgwOp.cur[1]) pgwOp.right++; pgwOpRender(); }

        // ---------- 6. Text-Check (Heuristik, nichts wird gesendet oder gespeichert) ----------
        const PGW_TEXTSORTEN = {
            brief: { name: 'Brief/E-Mail an Bezirksamt oder Abgeordnete', formal: true },
            leser: { name: 'Leserbrief an eine Zeitung', formal: true },
            schueler: { name: 'Artikel für die Schülerzeitung', formal: false },
            rede: { name: 'Rede vor dem Schülerrat', formal: false }
        };
        let pgwTextSorte = 'brief';
        function pgwLabText() {
            document.getElementById('pgw-lab-body').innerHTML = `
                <div class="grid lg:grid-cols-5 gap-5 items-start">
                    <div class="lg:col-span-3 space-y-3">
                        <div class="flex flex-wrap gap-2" id="pgw-t-sorten"></div>
                        <textarea id="pgw-t-input" rows="10" maxlength="3000" class="notes-area !min-h-[220px]" placeholder="Schreibe hier deinen Text … (wird nicht gespeichert und nicht verschickt)" oninput="pgwTextCheck()"></textarea>
                        <p class="text-[11px] text-slate-500">Der Check sucht nach typischen Merkmalen (Anrede, Begründungen, Beispiele …). Er ersetzt keine Korrektur, zeigt dir aber, was noch fehlen könnte.</p>
                    </div>
                    <div class="lg:col-span-2 panel p-4 space-y-2" id="pgw-t-check"></div>
                </div>`;
            pgwTextSorteRender();
            pgwTextCheck();
        }
        function pgwTextSorteRender() {
            document.getElementById('pgw-t-sorten').innerHTML = Object.entries(PGW_TEXTSORTEN).map(([k, v]) => `<button type="button" class="btn btn-sm ${k === pgwTextSorte ? 'btn-primary' : 'btn-ghost'}" onclick="pgwTextSetSorte('${k}')">${v.name}</button>`).join('');
        }
        function pgwTextSetSorte(k) { pgwTextSorte = k; pgwTextSorteRender(); pgwTextCheck(); }
        function pgwTextCheck() {
            const box = document.getElementById('pgw-t-check');
            const inp = document.getElementById('pgw-t-input');
            if (!box || !inp) return;
            const t = inp.value, low = t.toLowerCase();
            const words = (t.match(/[A-Za-zÄÖÜäöüß]+/g) || []).length;
            const sorte = PGW_TEXTSORTEN[pgwTextSorte];
            const has = re => re.test(low);
            const checks = [
                [words >= 80, `Umfang: ${words} Wörter`, 'Mindestens etwa 80 Wörter für einen vollständigen Text.'],
                [has(/\b(weil|denn|da |deshalb|daher|deswegen)/), 'Begründungen („weil“, „denn“, „deshalb“)', 'Jede Behauptung braucht eine Begründung.'],
                [has(/(zum beispiel|z\. ?b\.|beispielsweise|etwa )/), 'Beispiel („zum Beispiel“)', 'Ein konkretes Beispiel macht dein Argument stark.'],
                [has(/\b(zwar|allerdings|jedoch|andererseits|natürlich)/), 'Gegenargument („Zwar …, aber …“)', 'Nimm ein Gegenargument auf und entkräfte es.'],
                [has(/(fordere|bitte|sollte|sollten|muss|müssen|lasst uns|macht mit|unterstützt|setzen sie sich)/), 'Forderung oder Appell am Schluss', 'Sag klar, was passieren soll.']
            ];
            if (sorte.formal) {
                checks.unshift([has(/(sehr geehrte|liebe redaktion)/), 'Höfliche Anrede („Sehr geehrte …“)', 'Förmliche Texte beginnen mit einer höflichen Anrede.']);
                checks.push([has(/(mit freundlichen grüßen|freundliche grüße|mit besten grüßen)/), 'Grußformel („Mit freundlichen Grüßen“)', 'Am Ende steht eine höfliche Grußformel mit deinem Namen.']);
                checks.push([!has(/(\bhey\b|\blg\b|!!!|\bkrass\b|\bmega\b)/), 'Keine Umgangssprache', 'Wörter wie „hey“, „mega“ oder „!!!“ passen nicht zu förmlichen Texten.']);
            } else {
                checks.push([has(/\b(du|ihr|euch|dich|dir|wir)\b/), 'Direkte Ansprache der Leser (du/ihr/wir)', 'Sprich deine Mitschüler direkt an.']);
            }
            const ok = checks.filter(c => c[0]).length;
            box.innerHTML = `<div class="eyebrow">Check: ${sorte.name}</div>
                <div class="text-lg font-extrabold">${ok} von ${checks.length} Merkmalen</div>
                <div class="bar"><span style="width:${Math.round(ok / checks.length * 100)}%"></span></div>
                <ul class="space-y-1.5 text-sm mt-2">${checks.map(([good, label, tip]) => `<li class="flex gap-2"><span>${good ? '✅' : '⬜'}</span><span><strong>${label}</strong>${good ? '' : `<br><span class="text-xs text-slate-500">${tip}</span>`}</span></li>`).join('')}</ul>`;
        }
