
        // ==========================================
        // DEUTSCH GRAMMATIK & RECHTSCHREIBUNG (7 ROADMAP-LEVEL nach der Themenliste)
        // Keine Schulunterlagen vorhanden → Grundlage: amtliches Regelwerk der deutschen Rechtschreibung
        // (Rat für deutsche Rechtschreibung), Duden-Regeln zu Konjunktiv und indirekter Rede, aufbereitet wie in
        // Deutschbüchern der 8. Klasse. Bewusst etwas schlanker als die anderen Kapitel.
        // ==========================================
        const GRAMMATIK_EXAM = '';

        const grammatikLevels = [
            {
                id: 1,
                title: "Indikativ & Konjunktiv I",
                subtitle: "Wirklichkeitsform und die Form der indirekten Rede",
                icon: "fa-comment-dots",
                color: "from-green-500 to-emerald-600",
                badge: "Level 1",
                summary: "Verben haben einen Modus: Indikativ für Wirkliches, Konjunktiv für Mögliches oder Wiedergegebenes. Du lernst, den Konjunktiv I zu bilden und zu erkennen.",
                simple: "Der Indikativ ist die ganz normale Form: „Er kommt.“ – so ist es. Mit dem Konjunktiv I zeigst du dagegen, dass du nur wiedergibst, was jemand anderes gesagt hat: „Er sagt, er komme später.“ Gebildet wird er ganz regelmäßig: Stamm des Verbs + e-Endung.",
                merke: "Konjunktiv I = Infinitivstamm + -e, -est, -e, -en, -et, -en (ich gehe, du gehest, er gehe …). Ausnahme sein: ich sei, du seist, er sei, wir seien, ihr seiet, sie seien. Am sichersten erkennst du den Konjunktiv I an der 3. Person Singular: er gehe statt er geht.",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-green-900 block text-sm">1. Die drei Modi (Aussageweisen) des Verbs</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Indikativ</strong> (Wirklichkeitsform): Etwas ist so. „Lena liest ein Buch.“</li>
                            <li><strong>Konjunktiv</strong> (Möglichkeitsform): Konjunktiv I für die indirekte Rede, Konjunktiv II für Unwirkliches (Level 2).</li>
                            <li><strong>Imperativ</strong> (Befehlsform): „Lies das Buch!“</li>
                        </ul>
                        <strong class="text-green-900 block text-sm mt-3">2. So bildest du den Konjunktiv I</strong>
                        <p>Nimm den Infinitiv, streiche <em>-en</em> bzw. <em>-n</em> und hänge die Konjunktiv-Endungen an. Das klappt bei <strong>allen</strong> Verben – auch bei unregelmäßigen.</p>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Person</th><th class="py-1 pr-2">Indikativ</th><th class="py-1 pr-2">Konjunktiv I</th><th class="py-1">sein (Konj. I)</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">ich</td><td class="pr-2">komme</td><td class="pr-2 text-slate-400">komme (gleich!)</td><td>sei</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">du</td><td class="pr-2">kommst</td><td class="pr-2 font-bold">kommest</td><td>seist</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">er/sie/es</td><td class="pr-2">kommt</td><td class="pr-2 font-bold">komme</td><td>sei</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">wir</td><td class="pr-2">kommen</td><td class="pr-2 text-slate-400">kommen (gleich!)</td><td>seien</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">ihr</td><td class="pr-2">kommt</td><td class="pr-2 font-bold">kommet</td><td>seiet</td></tr>
                                    <tr><td class="py-1 pr-2">sie</td><td class="pr-2">kommen</td><td class="pr-2 text-slate-400">kommen (gleich!)</td><td>seien</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <p>Bei unregelmäßigen Verben bleibt der Stamm im Konjunktiv I unverändert: <strong>er gibt → er gebe</strong>, <strong>er läuft → er laufe</strong>, <strong>er kann → er könne</strong>, <strong>er weiß → er wisse</strong>.</p>
                        <strong class="text-green-900 block text-sm mt-3">3. Wofür man den Konjunktiv I braucht</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Indirekte Rede</strong> (wichtigster Fall, Level 3): „Der Trainer sagt, das Spiel <strong>beginne</strong> um 15 Uhr.“</li>
                            <li>Feste Wendungen und Anleitungen: „Es <strong>lebe</strong> der Sport!“ · „Man <strong>nehme</strong> 200 g Mehl.“</li>
                        </ul>
                        <strong class="text-green-900 block text-sm mt-3">4. Zeitformen im Konjunktiv I</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>Gegenwart: er <strong>komme</strong></li>
                            <li>Vergangenheit: er <strong>sei</strong> gekommen · sie <strong>habe</strong> gelesen</li>
                            <li>Zukunft: er <strong>werde</strong> kommen</li>
                        </ul>
                    </div>
                `,
                example: "<strong>Indikativ:</strong> „Der Bus kommt um 8 Uhr.“ – Das ist eine Tatsache.<br><strong>Konjunktiv I:</strong> „Der Busfahrer sagt, der Bus <strong>komme</strong> um 8 Uhr.“ – Ich gebe nur wieder, was er gesagt hat.<br><strong>Test mit der 3. Person:</strong> kommt (Indikativ) ↔ komme (Konjunktiv I). Das fehlende <em>-t</em> verrät den Konjunktiv.",
                videos: [
                    { id: "GbfQ_11ZIVs", title: "Modi der Verben: Indikativ, Konjunktiv, Imperativ", channel: "Duden Learnattack" },
                    { id: "N_faVcrB5zw", title: "Konjunktiv einfach erklärt", channel: "musstewissen Deutsch" }
                ],
                questions: [
                    { type: "Verstehen", q: "Was drückt der Indikativ aus?", options: ["Etwas Wirkliches oder Tatsächliches", "Einen unerfüllbaren Wunsch", "Einen Befehl", "Eine fremde Aussage, die man nur wiedergibt"], correct: 0, exp: "Der Indikativ ist die Wirklichkeitsform: „Er kommt.“ – so ist es." },
                    { type: "Anwenden", q: "Wie lautet der Konjunktiv I von „er kommt“?", options: ["er komme", "er käme", "er kam", "er würde kommen"], correct: 0, exp: "Stamm „komm“ + Endung „-e“ = er komme. „käme“ ist Konjunktiv II, „kam“ Präteritum." },
                    { type: "Verstehen", q: "Wie bildet man den Konjunktiv I?", options: ["Infinitivstamm + -e, -est, -e, -en, -et, -en", "Präteritumstamm + Umlaut", "würde + Infinitiv", "Infinitiv + -te"], correct: 0, exp: "Konjunktiv I = Stamm des Infinitivs + Konjunktiv-Endungen. Das gilt für fast alle Verben, nur „sein“ ist anders." },
                    { type: "Anwenden", q: "Welche Form ist Konjunktiv I?", options: ["du gehest", "du gehst", "du gingst", "du würdest gehen"], correct: 0, exp: "„gehest“ hat die Konjunktiv-Endung -est. „gehst“ ist Indikativ, „gingst“ Präteritum, „würdest gehen“ die würde-Form." },
                    { type: "Verstehen", q: "Woran erkennst du den Konjunktiv I am sichersten?", options: ["An der 3. Person Singular ohne -t: „er gehe“ statt „er geht“", "An einem Umlaut", "Am Wort „würde“", "Am Fragezeichen"], correct: 0, exp: "In der 3. Person Singular unterscheiden sich Indikativ (er geht) und Konjunktiv I (er gehe) immer." },
                    { type: "Anwenden", q: "Konjunktiv I von „sein“ in der 3. Person Singular?", options: ["er sei", "er wäre", "er ist", "er seie"], correct: 0, exp: "„sein“ ist die große Ausnahme: ich sei, du seist, er sei, wir seien, ihr seiet, sie seien. „wäre“ ist Konjunktiv II." },
                    { type: "Verstehen", q: "Wofür braucht man den Konjunktiv I vor allem?", options: ["Für die indirekte Rede", "Für Befehle", "Für unerfüllbare Wünsche", "Für die Zukunft"], correct: 0, exp: "Mit dem Konjunktiv I gibst du wieder, was jemand gesagt hat – ohne es selbst zu behaupten." },
                    { type: "Transfer", q: "„Man nehme zwei Eier.“ – Welcher Modus steht im Rezept?", options: ["Konjunktiv I (Aufforderung)", "Indikativ", "Konjunktiv II", "Imperativ"], correct: 0, exp: "„nehme“ ist Konjunktiv I. In Rezepten und Anleitungen drückt er eine allgemeine Aufforderung aus." },
                    { type: "Begründen", q: "Warum ist „wir kommen“ als Konjunktiv I nicht erkennbar?", options: ["Weil die Form genauso aussieht wie der Indikativ", "Weil sie einen Umlaut hat", "Weil sie im Präteritum steht", "Weil „kommen“ ein Modalverb ist"], correct: 0, exp: "Bei ich, wir und sie (Plural) sind Konjunktiv I und Indikativ oft gleich. Dann braucht man einen Ersatz (Level 3)." },
                    { type: "Anwenden", q: "Welcher Satz steht im Indikativ?", options: ["Lina schreibt einen Brief.", "Lina schreibe einen Brief.", "Lina schriebe einen Brief.", "Lina würde einen Brief schreiben."], correct: 0, exp: "„schreibt“ ist Indikativ Präsens. „schreibe“ = Konjunktiv I, „schriebe“ = Konjunktiv II, „würde … schreiben“ = würde-Form." }
                ]
            },
            {
                id: 2,
                title: "Konjunktiv II & würde-Form",
                subtitle: "Wünsche, Bedingungen, höfliche Bitten",
                icon: "fa-wand-magic-sparkles",
                color: "from-emerald-500 to-green-600",
                badge: "Level 2",
                summary: "Mit dem Konjunktiv II sprichst du über Dinge, die nicht wirklich sind: „Wenn ich Zeit hätte, käme ich mit.“ Und du lernst, wann die würde-Form einspringt.",
                simple: "Der Konjunktiv II ist die Form für Träume, Wünsche und „Was wäre, wenn …“: „Ich wäre gern am Meer.“ Du bildest ihn aus dem Präteritum – oft mit Umlaut: kam → käme. Bei vielen Verben sieht er aber genauso aus wie das Präteritum (spielte). Dann nimmst du „würde“ + Infinitiv: „Ich würde gern spielen.“",
                merke: "Konjunktiv II = Präteritumstamm + e-Endung, a/o/u werden meist zu ä/ö/ü: kam → käme, gab → gäbe, war → wäre, hatte → hätte. Sieht er aus wie das Präteritum (spielte, machte) oder klingt er veraltet (hülfe), nimm die würde-Form: würde + Infinitiv. Bei sein, haben und Modalverben bleibt es bei wäre, hätte, könnte …",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-green-900 block text-sm">1. Wofür der Konjunktiv II steht</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Unwirkliche Wünsche:</strong> „Wenn ich doch fliegen <strong>könnte</strong>!“</li>
                            <li><strong>Unwirkliche Bedingungen:</strong> „Wenn ich mehr Zeit <strong>hätte</strong>, <strong>käme</strong> ich mit.“</li>
                            <li><strong>Vorstellungen und Vergleiche:</strong> „Er tut so, als <strong>wüsste</strong> er alles.“</li>
                            <li><strong>Höfliche Bitten:</strong> „<strong>Könnten</strong> Sie mir helfen?“ · „Ich <strong>hätte</strong> gern ein Eis.“</li>
                            <li><strong>Ersatz in der indirekten Rede</strong>, wenn der Konjunktiv I nicht erkennbar ist (Level 3).</li>
                        </ul>
                        <strong class="text-green-900 block text-sm mt-3">2. So bildest du den Konjunktiv II</strong>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Infinitiv</th><th class="py-1 pr-2">Präteritum</th><th class="py-1 pr-2">Konjunktiv II</th><th class="py-1">Hinweis</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">sein</td><td class="pr-2">war</td><td class="pr-2 font-bold">wäre</td><td>immer so</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">haben</td><td class="pr-2">hatte</td><td class="pr-2 font-bold">hätte</td><td>immer so</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">kommen</td><td class="pr-2">kam</td><td class="pr-2 font-bold">käme</td><td>Umlaut</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">geben</td><td class="pr-2">gab</td><td class="pr-2 font-bold">gäbe</td><td>Umlaut</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">können / wissen</td><td class="pr-2">konnte / wusste</td><td class="pr-2 font-bold">könnte / wüsste</td><td>Umlaut</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">gehen</td><td class="pr-2">ging</td><td class="pr-2 font-bold">ginge</td><td>nur -e</td></tr>
                                    <tr><td class="py-1 pr-2">spielen</td><td class="pr-2">spielte</td><td class="pr-2 text-slate-400">spielte (= Präteritum!)</td><td>→ <strong>würde spielen</strong></td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-green-900 block text-sm mt-3">3. Die würde-Ersatzform</strong>
                        <p><strong>würde</strong> (Konjunktiv II von „werden“) + <strong>Infinitiv</strong>: ich würde spielen, du würdest spielen, er würde spielen, wir würden spielen, ihr würdet spielen, sie würden spielen.</p>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Nötig</strong>, wenn der Konjunktiv II wie das Präteritum aussieht – bei allen regelmäßigen Verben (spielte, kaufte, machte).</li>
                            <li><strong>Üblich</strong>, wenn der Konjunktiv II altmodisch klingt: hülfe, schwämme, flöge → würde helfen, würde schwimmen, würde fliegen.</li>
                            <li><strong>Nicht nehmen</strong> bei sein, haben und den Modalverben: „Ich wäre froh“ statt „Ich würde froh sein“.</li>
                            <li>Stil-Tipp: nicht zweimal „würde“ in einem Satz – „Wenn ich Zeit <strong>hätte</strong>, <strong>würde</strong> ich kommen.“</li>
                        </ul>
                        <strong class="text-green-900 block text-sm mt-3">4. Konjunktiv II der Vergangenheit</strong>
                        <p><strong>hätte/wäre + Partizip II</strong>: „Wenn ich gelernt <strong>hätte</strong>, <strong>wäre</strong> die Arbeit besser gewesen.“ – Das ist nicht passiert, man stellt es sich nur vor.</p>
                    </div>
                `,
                example: "<strong>Wunsch:</strong> „Ich <strong>hätte</strong> gern einen Hund.“ (Ich habe keinen.)<br><strong>Bedingung:</strong> „Wenn ich mehr Zeit <strong>hätte</strong>, <strong>ginge</strong> ich öfter ins Kino.“<br><strong>Mit würde-Form:</strong> „Wenn ich mehr Zeit hätte, <strong>würde</strong> ich öfter Fußball <strong>spielen</strong>.“ – denn „spielte“ sähe aus wie das Präteritum.",
                videos: [
                    { id: "ojOQCR4J6-k", title: "Konjunktiv einfach erklärt – Konjunktiv I und II", channel: "EinfachSchule" },
                    { id: "XAgLBMk6Zzk", title: "Konjunktiv I & II endlich einfach erklärt", channel: "Benjamin - Der Deutschlehrer" }
                ],
                questions: [
                    { type: "Verstehen", q: "Wofür benutzt man den Konjunktiv II?", options: ["Für Unwirkliches (Wünsche, Bedingungen) und höfliche Bitten", "Nur für Befehle", "Für Tatsachen", "Nur für die Zukunft"], correct: 0, exp: "Der Konjunktiv II ist die Form für das, was nicht wirklich ist – und für höfliche Bitten wie „Könnten Sie …?“." },
                    { type: "Anwenden", q: "Konjunktiv II von „ich kam“?", options: ["ich käme", "ich komme", "ich kame", "ich kämte"], correct: 0, exp: "Präteritum „kam“ + e-Endung, a wird zu ä: ich käme." },
                    { type: "Verstehen", q: "Wie bildet man den Konjunktiv II starker Verben?", options: ["Präteritumstamm + e-Endung, a/o/u werden meist zu ä/ö/ü", "Infinitivstamm + -e", "Präsens + -te", "Immer mit „würde“"], correct: 0, exp: "Beispiele: gab → gäbe, flog → flöge, fuhr → führe." },
                    { type: "Begründen", q: "Warum sagt man „Ich würde gern spielen“ statt „Ich spielte gern“?", options: ["Weil der Konjunktiv II von „spielen“ genauso aussieht wie das Präteritum", "Weil „spielte“ ein Rechtschreibfehler ist", "Weil „würde“ immer höflicher ist", "Weil „spielen“ ein starkes Verb ist"], correct: 0, exp: "„Ich spielte gern“ klingt nach Vergangenheit. Die würde-Form macht klar, dass es um einen Wunsch geht." },
                    { type: "Anwenden", q: "Konjunktiv II von „haben“ in der 3. Person Singular?", options: ["er hätte", "er habe", "er hatte", "er hat"], correct: 0, exp: "hatte → hätte. „habe“ ist Konjunktiv I, „hatte“ Präteritum." },
                    { type: "Anwenden", q: "Welcher Satz drückt einen unwirklichen Wunsch aus?", options: ["Wenn ich doch fliegen könnte!", "Ich kann fliegen.", "Er sagt, er könne fliegen.", "Ich konnte fliegen."], correct: 0, exp: "„könnte“ ist Konjunktiv II – der Wunsch ist nicht erfüllbar." },
                    { type: "Verstehen", q: "Wann nimmt man die würde-Form normalerweise NICHT?", options: ["Bei sein, haben und Modalverben (wäre, hätte, könnte …)", "Bei regelmäßigen Verben", "Wenn Konjunktiv II und Präteritum gleich sind", "In höflichen Bitten mit „spielen“"], correct: 0, exp: "„Ich wäre froh“ ist besser als „Ich würde froh sein“. Bei sein, haben und Modalverben ist der Konjunktiv II gut erkennbar." },
                    { type: "Verstehen", q: "Welche Form gilt als veraltet und wird meist durch die würde-Form ersetzt?", options: ["er hülfe", "er wäre", "er hätte", "er könnte"], correct: 0, exp: "„hülfe“ (von helfen) klingt altmodisch. Heute sagt man: „er würde helfen“." },
                    { type: "Anwenden", q: "„Wenn ich früher losgegangen ___, ___ ich den Bus bekommen.“", options: ["wäre … hätte", "hätte … wäre", "würde … würde", "bin … habe"], correct: 0, exp: "Konjunktiv II der Vergangenheit: losgehen bildet das Perfekt mit „sein“ (wäre losgegangen), bekommen mit „haben“ (hätte bekommen)." },
                    { type: "Fehler finden", q: "Welche höfliche Bitte ist korrekt?", options: ["Könntest du mir bitte helfen?", "Konntest du mir bitte helfen?", "Könnest du mir bitte helfen?", "Kannst du mir bitte geholfen?"], correct: 0, exp: "Höfliche Bitten stehen im Konjunktiv II: könntest. „konntest“ ist Präteritum, „könnest“ Konjunktiv I." }
                ]
            },
            {
                id: 3,
                title: "Indirekte Rede",
                subtitle: "Konjunktiv I, Ersatzregel, Pronomen, Ort und Zeit",
                icon: "fa-quote-right",
                color: "from-lime-500 to-green-600",
                badge: "Level 3",
                summary: "Was hat jemand gesagt? In Berichten, Zeitungen und Inhaltsangaben gibst du Aussagen in der indirekten Rede wieder – mit Konjunktiv I und der Ersatzregel.",
                simple: "Bei der indirekten Rede erzählst du, was jemand gesagt hat – ohne Anführungszeichen. Aus „Ich bin müde“, sagt Ben, wird: Ben sagt, er sei müde. Dazu tauschst du die Pronomen (ich → er), passt Orts- und Zeitangaben an (heute → an diesem Tag) und setzt das Verb in den Konjunktiv I. Klingt der Konjunktiv I wie der Indikativ, nimmst du den Konjunktiv II – und wenn der wie das Präteritum klingt, die würde-Form.",
                merke: "Ersatzregel: Konjunktiv I = Indikativ → Konjunktiv II. Konjunktiv II = Präteritum → würde + Infinitiv. Zeiten: Gegenwart → er komme · Vergangenheit → er sei gekommen / er habe gesehen · Zukunft → er werde kommen. Die Zeitform von „sagt/sagte“ spielt keine Rolle.",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-green-900 block text-sm">1. Von der direkten zur indirekten Rede – in 5 Schritten</strong>
                        <ol class="list-decimal pl-5 space-y-1">
                            <li><strong>Redeeinleitung</strong> bilden: sagt, erklärt, behauptet, berichtet, fragt, meint … – danach ein Komma, keine Anführungszeichen.</li>
                            <li><strong>Pronomen anpassen:</strong> ich → er/sie · wir → sie · mein → sein/ihr · du → ich (wenn ich gemeint bin).</li>
                            <li><strong>Orts- und Zeitangaben anpassen:</strong> hier → dort · heute → an diesem Tag · morgen → am nächsten Tag · gestern → am Vortag · jetzt → in diesem Moment.</li>
                            <li><strong>Verb in den Konjunktiv I</strong> setzen.</li>
                            <li><strong>Ersatzregel prüfen:</strong> Ist der Konjunktiv I nicht vom Indikativ zu unterscheiden? Dann Konjunktiv II bzw. würde-Form.</li>
                        </ol>
                        <strong class="text-green-900 block text-sm mt-3">2. Die Ersatzregel an Beispielen</strong>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Direkte Rede</th><th class="py-1 pr-2">Konjunktiv I</th><th class="py-1">Indirekte Rede</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">„Ich habe Zeit.“ (Ben)</td><td class="pr-2">er habe ✔ erkennbar</td><td>Ben sagt, er <strong>habe</strong> Zeit.</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">„Wir haben Zeit.“</td><td class="pr-2">sie haben = Indikativ ✘</td><td>Sie sagen, sie <strong>hätten</strong> Zeit. (Konj. II)</td></tr>
                                    <tr><td class="py-1 pr-2">„Wir spielen Fußball.“</td><td class="pr-2">sie spielen = Indikativ ✘ · Konj. II spielten = Präteritum ✘</td><td>Sie sagen, sie <strong>würden</strong> Fußball <strong>spielen</strong>.</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-green-900 block text-sm mt-3">3. Zeitformen</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>Gegenwart: „Ich lerne.“ → er <strong>lerne</strong></li>
                            <li>Vergangenheit (egal ob Präteritum oder Perfekt): „Ich lernte / habe gelernt.“ → er <strong>habe gelernt</strong> · „Ich ging.“ → er <strong>sei gegangen</strong></li>
                            <li>Zukunft: „Ich werde lernen.“ → er <strong>werde lernen</strong></li>
                        </ul>
                        <strong class="text-green-900 block text-sm mt-3">4. Fragen und Aufforderungen</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>Ja/Nein-Frage → <strong>ob</strong>: „Kommst du?“ → Sie fragt, <strong>ob</strong> ich mitkäme.</li>
                            <li>W-Frage → <strong>Fragewort bleibt</strong>: „Wann beginnt das Spiel?“ → Er fragt, <strong>wann</strong> das Spiel beginne.</li>
                            <li>Aufforderung → <strong>sollen/mögen</strong>: „Komm her!“ → Sie sagt, ich <strong>solle</strong> herkommen.</li>
                        </ul>
                        <p>Mit „dass“ ist auch möglich: „Ben sagt, <strong>dass</strong> er Zeit habe.“ – dann rutscht das Verb ans Ende.</p>
                    </div>
                `,
                example: "<strong>Direkt:</strong> Die Klassensprecherin sagt: „Ich habe heute mit der Schulleitung gesprochen. Wir bekommen neue Fahrradständer.“<br><strong>Indirekt:</strong> Die Klassensprecherin sagt, sie <strong>habe</strong> an diesem Tag mit der Schulleitung gesprochen. Sie <strong>bekämen</strong> neue Fahrradständer.<br>➜ „sie bekommen“ wäre gleich dem Indikativ, darum Konjunktiv II „bekämen“.",
                videos: [
                    { id: "IQLcapUUUxM", title: "Indirekte Rede mit dem Konjunktiv 1", channel: "lernfoerderung" },
                    { id: "wT9wTX-OCYA", title: "Direkte und indirekte Rede – einfache Erklärung", channel: "Bewegtes Lernen - Schule mal anders" }
                ],
                questions: [
                    { type: "Verstehen", q: "Was ist indirekte Rede?", options: ["Man gibt wieder, was jemand gesagt hat – ohne Anführungszeichen, meist im Konjunktiv", "Ein wörtliches Zitat in Anführungszeichen", "Ein Befehl an eine andere Person", "Eine Frage, die man sich selbst stellt"], correct: 0, exp: "Die indirekte Rede berichtet über eine Aussage. Der Konjunktiv zeigt: Das sagt jemand anderes." },
                    { type: "Anwenden", q: "Anna sagt: „Ich bin müde.“ – Wie lautet die indirekte Rede?", options: ["Anna sagt, sie sei müde.", "Anna sagt, ich sei müde.", "Anna sagt, sie war müde.", "Anna sagt, „sie sei müde“."], correct: 0, exp: "Pronomen anpassen (ich → sie), Konjunktiv I von sein (sei), keine Anführungszeichen." },
                    { type: "Anwenden", q: "Die Kinder sagen: „Wir haben Durst.“ – Welche Form ist richtig?", options: ["Sie sagen, sie hätten Durst.", "Sie sagen, sie haben Durst.", "Sie sagen, sie habe Durst.", "Sie sagen, sie hatten Durst."], correct: 0, exp: "Konjunktiv I „sie haben“ ist gleich dem Indikativ – deshalb Ersatz durch Konjunktiv II: hätten." },
                    { type: "Verstehen", q: "Wie lautet die Ersatzregel?", options: ["Konj. I = Indikativ → Konj. II; Konj. II = Präteritum → würde-Form", "Konj. II = Indikativ → Konj. I", "Immer würde-Form, wenn es höflich sein soll", "Konj. I nur bei „sein“, sonst Indikativ"], correct: 0, exp: "Erst prüfen, ob der Konjunktiv I erkennbar ist. Wenn nicht: Konjunktiv II. Ist auch der nicht erkennbar: würde + Infinitiv." },
                    { type: "Anwenden", q: "Tom sagte: „Ich habe das Spiel gewonnen.“ – Indirekt:", options: ["Tom sagte, er habe das Spiel gewonnen.", "Tom sagte, er gewinne das Spiel.", "Tom sagte, er hat das Spiel gewonnen.", "Tom sagte, er würde das Spiel gewinnen."], correct: 0, exp: "Vergangenheit in der indirekten Rede: habe/sei + Partizip II. „habe“ ist in der 3. Person eindeutig Konjunktiv I." },
                    { type: "Anwenden", q: "Wie wird „morgen“ in der indirekten Rede meist angepasst?", options: ["am nächsten Tag", "gestern", "heute", "gar nicht – es bleibt immer gleich"], correct: 0, exp: "Wer später berichtet, kann nicht mehr „morgen“ sagen. Darum: am nächsten (folgenden) Tag." },
                    { type: "Anwenden", q: "„Kommst du mit?“, fragt Ben. – Indirekt:", options: ["Ben fragt, ob ich mitkäme.", "Ben fragt, dass ich mitkomme.", "Ben fragt, kommst du mit.", "Ben fragt, wann ich mitkomme."], correct: 0, exp: "Ja/Nein-Fragen werden mit „ob“ eingeleitet. „ich komme mit“ (Konj. I) = Indikativ, darum Konjunktiv II „mitkäme“." },
                    { type: "Anwenden", q: "Die Trainerin ruft: „Lauft schneller!“ – Ein Spieler berichtet:", options: ["Die Trainerin ruft, wir sollten schneller laufen.", "Die Trainerin ruft, lauft schneller.", "Die Trainerin ruft, wir laufen schneller.", "Die Trainerin ruft, wir würden schneller gelaufen."], correct: 0, exp: "Aufforderungen gibst du mit „sollen“ wieder. „wir sollen“ ist gleich dem Indikativ, darum Konjunktiv II „sollten“." },
                    { type: "Verstehen", q: "Spielt die Zeitform der Redeeinleitung („sagt“ oder „sagte“) eine Rolle für das Verb?", options: ["Nein – entscheidend ist die Zeitform der direkten Rede", "Ja – nach „sagte“ immer Konjunktiv II", "Ja – nach „sagt“ immer Indikativ", "Nur bei Fragen"], correct: 0, exp: "„Er sagt, er sei krank.“ und „Er sagte, er sei krank.“ sind beide richtig." },
                    { type: "Begründen", q: "Warum verwenden Zeitungen die indirekte Rede?", options: ["Sie zeigen damit, dass sie eine fremde Aussage nur wiedergeben", "Weil sie kürzer ist als die direkte Rede", "Weil Anführungszeichen in Zeitungen verboten sind", "Um ihre eigene Meinung zu zeigen"], correct: 0, exp: "„Der Minister sagt, die Steuern würden nicht steigen.“ – Die Zeitung behauptet es nicht selbst, sie berichtet nur." }
                ]
            },
            {
                id: 4,
                title: "das oder dass",
                subtitle: "Artikel, Pronomen oder Konjunktion?",
                icon: "fa-shuffle",
                color: "from-green-600 to-teal-600",
                badge: "Level 4",
                summary: "Einer der häufigsten Fehler überhaupt – und mit einer einzigen Probe vermeidbar. Du lernst die Ersatzprobe und die drei Gesichter von „das“.",
                simple: "„das“ kannst du immer durch „dieses“, „jenes“ oder „welches“ ersetzen: das Buch → dieses Buch; das Buch, das ich lese → das Buch, welches ich lese. „dass“ lässt sich durch nichts ersetzen – es verbindet einen Hauptsatz mit einem Nebensatz: Ich hoffe, dass du kommst.",
                merke: "Ersatzprobe: Passt „dieses“, „jenes“ oder „welches“ → das (mit einem s). Passt nichts → dass (Konjunktion). „dass“ leitet einen Nebensatz ein, das Verb steht am Ende; oft nach sagen, glauben, hoffen, wissen, meinen, fühlen. Merkspruch: Das „das“, das man ersetzen kann, schreibt man mit einem s.",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-green-900 block text-sm">1. Die drei Gesichter von „das“</strong>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Wortart</th><th class="py-1 pr-2">Beispiel</th><th class="py-1">Ersatzprobe</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Artikel</td><td class="pr-2"><strong>Das</strong> Fahrrad ist neu.</td><td><strong>Dieses</strong> Fahrrad ist neu.</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Relativpronomen</td><td class="pr-2">Das Rad, <strong>das</strong> dort steht, …</td><td>Das Rad, <strong>welches</strong> dort steht, …</td></tr>
                                    <tr><td class="py-1 pr-2 font-bold">Demonstrativpronomen</td><td class="pr-2"><strong>Das</strong> habe ich nicht gewusst.</td><td><strong>Dieses</strong> (Jenes) habe ich nicht gewusst.</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-green-900 block text-sm mt-3">2. „dass“ – die Konjunktion</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>Leitet einen <strong>Nebensatz</strong> ein: Ich weiß, <strong>dass</strong> du recht <em>hast</em>. (Verb am Ende)</li>
                            <li>Steht oft nach Verben des Sagens, Denkens und Fühlens: sagen, glauben, hoffen, wissen, meinen, fürchten.</li>
                            <li>Feste Verbindungen: so … <strong>dass</strong>, sodass, ohne <strong>dass</strong>, (an)statt <strong>dass</strong>.</li>
                            <li>Der dass-Satz wird mit <strong>Komma</strong> vom Hauptsatz getrennt – aber Achtung: Vor dem Relativpronomen „das“ steht auch ein Komma. Das Komma allein entscheidet also nicht, die <strong>Ersatzprobe</strong> schon!</li>
                        </ul>
                        <strong class="text-green-900 block text-sm mt-3">3. Schwierige Sätze Schritt für Schritt</strong>
                        <p>„Ich glaube, <strong>dass das</strong> Spiel, <strong>das</strong> heute läuft, spannend wird.“</p>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>1. Lücke: „Ich glaube, dieses …“ ergibt keinen Sinn → <strong>dass</strong>.</li>
                            <li>2. Lücke: „dieses Spiel“ → Artikel <strong>das</strong>.</li>
                            <li>3. Lücke: „das Spiel, welches heute läuft“ → Relativpronomen <strong>das</strong>.</li>
                        </ul>
                    </div>
                `,
                example: "„Mein Bruder sagt, <strong>dass</strong> er <strong>das</strong> Buch, <strong>das</strong> ich ihm geschenkt habe, schon gelesen hat. <strong>Das</strong> freut mich!“<br>➜ dass (nicht ersetzbar) · das Buch (dieses Buch) · das ich … (welches ich …) · Das freut mich (Dieses freut mich).",
                videos: [
                    { id: "7hXNs5sYnT8", title: "das oder dass? Deutsch – Rechtschreibung", channel: "Lehrerschmidt" },
                    { id: "KQYsDgEH1nk", title: "Das oder Dass – Unterschied", channel: "musstewissen Deutsch" }
                ],
                questions: [
                    { type: "Verstehen", q: "Welche Probe hilft bei „das“ oder „dass“?", options: ["Ersatzprobe: Passt „dieses“, „jenes“ oder „welches“, schreibt man „das“", "Kommaprobe: Nach einem Komma steht immer „dass“", "Lautprobe: „dass“ spricht man länger", "Großschreibprobe"], correct: 0, exp: "Nur „das“ lässt sich ersetzen. „dass“ ist eine Konjunktion und hat keinen Ersatz." },
                    { type: "Anwenden", q: "„Ich hoffe, ___ du morgen kommst.“", options: ["dass – Konjunktion, nicht ersetzbar", "das – Artikel", "das – Relativpronomen", "das – Demonstrativpronomen"], correct: 0, exp: "„Ich hoffe, dieses du kommst“ ergibt keinen Sinn → dass." },
                    { type: "Anwenden", q: "„Das Fahrrad, ___ mir gehört, ist rot.“", options: ["das – Relativpronomen (welches)", "dass – Konjunktion", "das – Artikel", "dass – Relativpronomen"], correct: 0, exp: "„Das Fahrrad, welches mir gehört …“ – das Relativpronomen bezieht sich auf „das Fahrrad“." },
                    { type: "Anwenden", q: "„___ habe ich nicht gewusst.“", options: ["Das – Demonstrativpronomen (dieses)", "Dass – Konjunktion", "Das – Relativpronomen", "Dass – Artikel"], correct: 0, exp: "„Dieses habe ich nicht gewusst.“ – es zeigt auf etwas Bekanntes → das." },
                    { type: "Fehler finden", q: "Wie viele Fehler enthält der Satz? „Ich weiß, das das Buch, dass du liest, spannend ist.“", options: ["2", "0", "1", "3"], correct: 0, exp: "Richtig: „Ich weiß, dass das Buch, das du liest, spannend ist.“ – das erste „das“ muss „dass“ heißen, das „dass“ vor „du liest“ muss „das“ heißen." },
                    { type: "Verstehen", q: "Welche Wortart ist „dass“?", options: ["Konjunktion (Bindewort), die einen Nebensatz einleitet", "Artikel", "Relativpronomen", "Nomen"], correct: 0, exp: "„dass“ verbindet Haupt- und Nebensatz. Im dass-Satz steht das Verb am Ende." },
                    { type: "Verstehen", q: "Nach welchen Verben folgt besonders oft „dass“?", options: ["sagen, glauben, hoffen, wissen", "laufen, springen, fahren", "sein, haben, werden", "essen, trinken, schlafen"], correct: 0, exp: "Verben des Sagens, Denkens und Fühlens leiten oft einen dass-Satz ein: Ich glaube, dass …" },
                    { type: "Anwenden", q: "„Er lief so schnell, ___ er den Bus noch bekam.“", options: ["dass (so … dass)", "das (welches)", "das (dieses)", "das (Artikel)"], correct: 0, exp: "„so … dass“ drückt eine Folge aus. Ersetzen ist nicht möglich → dass." },
                    { type: "Fehler finden", q: "Welcher Satz ist richtig?", options: ["Das Haus, das dort steht, ist alt.", "Das Haus, dass dort steht, ist alt.", "Dass Haus, das dort steht, ist alt.", "Das Haus das dort steht, ist alt."], correct: 0, exp: "Artikel „Das“, Relativpronomen „das“ (welches) – und der Relativsatz steht zwischen zwei Kommas." },
                    { type: "Begründen", q: "Warum hilft das Komma allein nicht bei der Entscheidung?", options: ["Weil auch vor dem Relativpronomen „das“ ein Komma steht", "Weil vor „dass“ nie ein Komma steht", "Weil Kommas freiwillig sind", "Weil nach „das“ immer ein Punkt kommt"], correct: 0, exp: "Sowohl der dass-Satz als auch der Relativsatz mit „das“ wird mit Komma abgetrennt. Sicher ist nur die Ersatzprobe." }
                ]
            },
            {
                id: 5,
                title: "Doppelkonsonanten & i oder ie",
                subtitle: "Kurz oder lang? Auf den Vokal kommt es an",
                icon: "fa-ruler-horizontal",
                color: "from-emerald-500 to-teal-600",
                badge: "Level 5",
                summary: "Ob „Ball“ oder „Bal“, „Biene“ oder „Bine“ – beide Regeln hängen davon ab, ob du den Vokal davor kurz oder lang sprichst.",
                simple: "Sprich das Wort deutlich und hör auf den betonten Vokal. Ist er kurz und hörst du danach nur einen Konsonanten, wird dieser verdoppelt: Ball, Sonne, rennen. Ist das i lang, schreibst du meistens ie: Biene, liegen. Ist es kurz, nur i: Kind, Mitte.",
                merke: "Kurzer betonter Vokal + nur ein hörbarer Konsonant → Doppelkonsonant (Ball, Wasser, kommen); statt kk → ck, statt zz → tz. Hörst du zwei verschiedene Konsonanten, wird nichts verdoppelt (Hand, Wolke). Langes i → meist ie (Biene); kurzes i → i (Kind). Ausnahmen: ihr, ihm, ihn, ihnen und viele Fremdwörter (Kino, Maschine, Musik). Verben auf -ieren immer mit ie.",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-green-900 block text-sm">1. Doppelkonsonanten</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>Nach einem <strong>kurzen, betonten Vokal</strong> wird ein einzelner hörbarer Konsonant verdoppelt: Ba<strong>ll</strong>, So<strong>nn</strong>e, Wa<strong>ss</strong>er, ko<strong>mm</strong>en, Mu<strong>tt</strong>er.</li>
                            <li><strong>Silbenprobe:</strong> Beim Klatschen hörst du den Konsonanten in beiden Silben: Son-ne, Bril-le, Ret-tung.</li>
                            <li><strong>ck und tz:</strong> statt kk und zz – Zu<strong>ck</strong>er, Ka<strong>tz</strong>e, pa<strong>ck</strong>en, si<strong>tz</strong>en (nur Fremdwörter wie Pizza oder Jazz haben zz).</li>
                            <li><strong>Keine Verdopplung</strong>, wenn nach dem kurzen Vokal schon zwei verschiedene Konsonanten folgen: Ha<strong>nd</strong>, Wo<strong>lk</strong>e, Ka<strong>nt</strong>e, ha<strong>lt</strong>en.</li>
                            <li><strong>Wortstamm bleibt:</strong> rennen → er rennt, die Rennbahn · kommen → er kommt. Am Wortende hilft <strong>Verlängern</strong>: Fall → fallen, Schiff → Schiffe.</li>
                            <li>Kleine Funktionswörter verdoppeln nicht: an, in, mit, ab, um, bis, was, das, es, hat, ob.</li>
                        </ul>
                        <strong class="text-green-900 block text-sm mt-3">2. i oder ie</strong>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Regel</th><th class="py-1">Beispiele</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">langes i → <strong>ie</strong></td><td>Biene, Spiegel, liegen, spielen, Brief, tief</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">kurzes i → <strong>i</strong></td><td>Kind, Mitte, bitten, Fisch, Wind, Himmel</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">Pronomen mit <strong>ih</strong></td><td>ihr, ihm, ihn, ihnen, ihre</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">Fremdwörter & Ausnahmen: langes i ohne e</td><td>Kino, Maschine, Musik, Krokodil, Benzin, Tiger, Igel · Pronomen mir, dir, wir</td></tr>
                                    <tr><td class="py-1 pr-2">Verben auf <strong>-ieren</strong></td><td>telefonieren, probieren, reparieren, informieren</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <p><strong>Wortfamilie nutzen:</strong> liegen → er liegt, die Liege · spielen → das Spiel, der Spieler. Achtung bei gleich klingenden Wörtern: <strong>Stiel</strong> (vom Besen) ↔ <strong>Stil</strong> (Art, etwas zu tun).</p>
                    </div>
                `,
                example: "„Im So<strong>mm</strong>er schwi<strong>mm</strong>en wir gern im See. Die Wellen gli<strong>tz</strong>ern, und wir spi<strong>e</strong>len mit dem Ba<strong>ll</strong>.“<br>➜ Sommer, schwimmen, Ball: kurzer Vokal + ein Konsonant → verdoppelt · glitzern: tz statt zz · spielen: langes i → ie.",
                videos: [
                    { id: "khsPXKrL7KM", title: "Doppelkonsonanten – wann und wofür du sie brauchst", channel: "lernfoerderung" },
                    { id: "u-89I4W7H4c", title: "ie oder i? – mit dieser einfachen Regel kein Problem", channel: "Frau Weber digital" }
                ],
                questions: [
                    { type: "Verstehen", q: "Wann verdoppelt man einen Konsonanten?", options: ["Nach einem kurzen, betonten Vokal, wenn nur ein Konsonant zu hören ist", "Nach jedem langen Vokal", "Immer am Wortende", "Nur in Fremdwörtern"], correct: 0, exp: "Kurzer Vokal + ein hörbarer Konsonant → verdoppeln: Ball, Sonne, rennen." },
                    { type: "Anwenden", q: "Welches Wort ist richtig geschrieben?", options: ["die Sonne", "die Sone", "die Sohne", "die Sonnne"], correct: 0, exp: "Das o ist kurz und betont, danach hört man nur n → nn. Silbenprobe: Son-ne." },
                    { type: "Begründen", q: "Warum schreibt man „Hand“ nicht mit nn?", options: ["Nach dem kurzen Vokal folgen schon zwei verschiedene Konsonanten (n und d)", "Weil das a lang ist", "Weil Nomen nie verdoppeln", "Weil „Hand“ ein Fremdwort ist"], correct: 0, exp: "Hörst du nach dem kurzen Vokal zwei verschiedene Konsonanten, wird nichts verdoppelt: Hand, Wolke, Kante." },
                    { type: "Verstehen", q: "Was schreibt man statt kk und zz?", options: ["ck und tz", "k und z", "kh und zh", "gg und ss"], correct: 0, exp: "Zucker, packen, Katze, sitzen. Nur Fremdwörter wie Pizza behalten zz." },
                    { type: "Anwenden", q: "Wie prüfst du „er schwimmt“?", options: ["Wortstamm: schwimmen – der Stamm „schwimm“ bleibt erhalten", "Gar nicht – man schreibt nach Gefühl", "Mit der Ersatzprobe", "Man zählt die Buchstaben"], correct: 0, exp: "Der Wortstamm bleibt in der ganzen Wortfamilie gleich: schwimmen, er schwimmt, das Schwimmbad." },
                    { type: "Verstehen", q: "Wann schreibt man meistens „ie“?", options: ["Bei einem lang gesprochenen i", "Bei einem kurz gesprochenen i", "Nur am Wortanfang", "Nur in Fremdwörtern"], correct: 0, exp: "Langes i → ie: Biene, liegen, Brief. Kurzes i → i: Kind, Mitte." },
                    { type: "Anwenden", q: "Welches Wort ist richtig geschrieben?", options: ["die Maschine", "die Maschiene", "die Mashine", "die Maschihne"], correct: 0, exp: "„Maschine“ ist ein Fremdwort: langes i, aber ohne e – wie Kino, Musik, Benzin." },
                    { type: "Verstehen", q: "Welche Wörter schreibt man mit „ih“?", options: ["ihr, ihm, ihn, ihnen", "Igel, Tiger", "Kino, Musik", "Biene, Spiegel"], correct: 0, exp: "Nur die Pronomen ihr, ihm, ihn, ihnen (und ihre, ihres …) haben ih." },
                    { type: "Verstehen", q: "Verben auf -ieren schreibt man …", options: ["immer mit ie (telefonieren, probieren)", "immer mit i (telefoniren)", "mit ih (telefonihren)", "je nach Person verschieden"], correct: 0, exp: "Die Endung -ieren wird immer mit ie geschrieben: reparieren, informieren, diskutieren." },
                    { type: "Fehler finden", q: "Welches Wort ist FALSCH geschrieben?", options: ["der Tieger", "der Spiegel", "das Kino", "die Mitte"], correct: 0, exp: "Richtig ist „der Tiger“ – ein Fremdwort mit langem i ohne e." }
                ]
            },
            {
                id: 6,
                title: "s-Laut: s, ss oder ß",
                subtitle: "Summend oder zischend? Kurz oder lang?",
                icon: "fa-s",
                color: "from-green-500 to-lime-600",
                badge: "Level 6",
                summary: "Rose, Kuss oder Fuß? Zwei Fragen genügen: Summt das s? Und ist der Vokal davor kurz oder lang?",
                simple: "Summt das s wie eine Biene (Rose, lesen)? Dann schreibst du ein einfaches s. Zischt es (stimmlos)? Dann kommt es auf den Vokal davor an: nach einem kurzen Vokal ss (Kuss, Wasser), nach einem langen Vokal oder nach au, ei, eu ß (Fuß, Straße, heißen).",
                merke: "Stimmhaft (summend) → s: Rose, Hase, lesen. Stimmlos nach kurzem Vokal → ss: Kuss, Fluss, essen, dass. Stimmlos nach langem Vokal oder nach au/ei/eu/äu → ß: Fuß, Straße, groß, heißen, außen. Am Wortende verlängern: Gras → Gräser (s), Fluss → Flüsse (ss), Fuß → Füße (ß).",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-green-900 block text-sm">1. Zwei Fragen – drei Schreibungen</strong>
                        <ol class="list-decimal pl-5 space-y-1">
                            <li><strong>Klingt das s summend (stimmhaft)?</strong> Halte die Hand an den Hals – es vibriert. → <strong>s</strong>: Ro<strong>s</strong>e, Ha<strong>s</strong>e, le<strong>s</strong>en, Mu<strong>s</strong>ik.</li>
                            <li><strong>Klingt es zischend (stimmlos)?</strong> Dann hör auf den Vokal davor:
                                <ul class="list-disc pl-5 mt-1 space-y-1">
                                    <li>kurzer Vokal → <strong>ss</strong>: Ku<strong>ss</strong>, Wa<strong>ss</strong>er, Flu<strong>ss</strong>, e<strong>ss</strong>en, wi<strong>ss</strong>en, mu<strong>ss</strong></li>
                                    <li>langer Vokal oder au/ei/eu/äu → <strong>ß</strong>: Fu<strong>ß</strong>, Stra<strong>ß</strong>e, gro<strong>ß</strong>, Gru<strong>ß</strong>, hei<strong>ß</strong>en, drau<strong>ß</strong>en, äu<strong>ß</strong>ern</li>
                                </ul>
                            </li>
                        </ol>
                        <strong class="text-green-900 block text-sm mt-3">2. Am Wortende: verlängern!</strong>
                        <p>Am Wortende klingt jedes s zischend. Deshalb das Wort verlängern (Plural, Infinitiv, Steigerung):</p>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Wort</th><th class="py-1 pr-2">verlängert</th><th class="py-1">also</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">Gra?</td><td class="pr-2">Gräser – summend</td><td><strong>Gras</strong></td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">Hau?</td><td class="pr-2">Häuser – summend</td><td><strong>Haus</strong></td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">Flu?</td><td class="pr-2">Flüsse – zischend, kurz</td><td><strong>Fluss</strong></td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2">Fu?</td><td class="pr-2">Füße – zischend, lang</td><td><strong>Fuß</strong></td></tr>
                                    <tr><td class="py-1 pr-2">er lie?</td><td class="pr-2">lesen – summend</td><td><strong>er liest</strong></td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-green-900 block text-sm mt-3">3. Achtung: Wechsel in der Wortfamilie</strong>
                        <p>Ändert sich die Länge des Vokals, wechselt auch die Schreibung: <strong>fließen – floss – geflossen</strong> · <strong>essen – aß</strong> · <strong>wissen – weiß – wusste</strong> · <strong>schließen – Schloss</strong> · <strong>reißen – riss</strong> · <strong>genießen – genoss</strong>.</p>
                        <p>In Großbuchstaben schreibt man SS oder das große ẞ: STRASSE oder STRAẞE.</p>
                    </div>
                `,
                example: "„Am Flu<strong>ss</strong> sa<strong>ß</strong>en wir im Gra<strong>s</strong> und a<strong>ß</strong>en drau<strong>ß</strong>en. Es war hei<strong>ß</strong>, also lie<strong>ß</strong>en wir die Fü<strong>ß</strong>e ins Wa<strong>ss</strong>er.“<br>➜ Fluss/Wasser: kurz → ss · saßen/aßen/Füße: lang → ß · draußen/heiß: nach au/ei → ß · Gras: Gräser summt → s.",
                videos: [
                    { id: "eXsgKpaEqvk", title: "s, ss oder ß einfach erklärt", channel: "EinfachSchule" },
                    { id: "i4_VIKPo9u0", title: "S, ss oder ß? Wann benutzt man was?", channel: "schoolseasy" }
                ],
                questions: [
                    { type: "Verstehen", q: "Wann schreibt man immer ein einfaches „s“?", options: ["Wenn man das s summend (stimmhaft) spricht", "Nach jedem kurzen Vokal", "Nach au, ei und eu", "Am Ende jedes Nomens"], correct: 0, exp: "Ein summendes s wird immer mit einfachem s geschrieben: Rose, Hase, lesen." },
                    { type: "Verstehen", q: "Wann schreibt man „ss“?", options: ["Bei zischendem s nach kurzem Vokal", "Bei summendem s", "Nach langem Vokal", "Nach au, ei, eu"], correct: 0, exp: "Kurzer Vokal + zischendes s → ss: Kuss, Wasser, essen." },
                    { type: "Verstehen", q: "Wann schreibt man „ß“?", options: ["Bei zischendem s nach langem Vokal oder nach au, ei, eu", "Bei zischendem s nach kurzem Vokal", "Bei summendem s", "Nur am Satzanfang"], correct: 0, exp: "Langer Vokal oder Doppellaut + zischendes s → ß: Straße, Fuß, heißen, draußen." },
                    { type: "Anwenden", q: "Welches Wort ist richtig geschrieben?", options: ["der Fuß", "der Fuss", "der Fus", "der Fuhs"], correct: 0, exp: "Verlängern: Füße – das u ist lang, das s zischt → ß." },
                    { type: "Anwenden", q: "Wie prüfst du das Wortende bei „Gra?“?", options: ["Verlängern: Gräser – das s summt, also Gras", "Verlängern: Grasse – also Grass", "Gar nicht, am Ende steht immer ß", "Mit der Ersatzprobe"], correct: 0, exp: "In „Gräser“ hörst du ein summendes s → einfaches s: Gras." },
                    { type: "Begründen", q: "„essen“ – „er aß“: Warum wechselt ss zu ß?", options: ["Weil der Vokal in „aß“ lang ist", "Weil Präteritum immer ß hat", "Weil das s in „aß“ summt", "Weil „aß“ ein Nomen ist"], correct: 0, exp: "In „essen“ ist das e kurz (ss), in „aß“ ist das a lang (ß). Die Schreibung folgt der Vokallänge." },
                    { type: "Anwenden", q: "Welches Wort ist richtig geschrieben?", options: ["der Fluss", "der Fluß", "der Flus", "der Fluhs"], correct: 0, exp: "Verlängern: Flüsse – kurzer Vokal, zischendes s → ss. „Fluß“ war die alte Schreibung vor 1996." },
                    { type: "Fehler finden", q: "Welcher Satz ist richtig geschrieben?", options: ["Wir aßen Eis und genossen die Sonne.", "Wir assen Eis und genossen die Sonne.", "Wir aßen Eis und genoßen die Sonne.", "Wir aßen Eiß und genossen die Sonne."], correct: 0, exp: "aßen: langes a → ß · genossen: kurzes o → ss · Eis: Eises, summend → s." },
                    { type: "Anwenden", q: "„hei?en“ – welcher Buchstabe fehlt?", options: ["ß – nach dem Doppellaut ei", "ss – nach kurzem Vokal", "s – weil es summt", "sz"], correct: 0, exp: "Nach au, ei, eu und äu steht bei zischendem s immer ß: heißen, außen, beißen." },
                    { type: "Anwenden", q: "Bei welchem Wort summt das s, wenn du es verlängerst?", options: ["das Haus – die Häuser", "der Kuss – die Küsse", "der Gruß – die Grüße", "das Schloss – die Schlösser"], correct: 0, exp: "In „Häuser“ summt das s → Haus mit einfachem s. Bei Küsse, Grüße, Schlösser zischt es." }
                ]
            },
            {
                id: 7,
                title: "Groß oder klein? Nominalisierung & „am“",
                subtitle: "Begleitwörter erkennen – und die Ausnahme beim Superlativ",
                icon: "fa-font",
                color: "from-teal-500 to-green-600",
                badge: "Level 7",
                summary: "Verben und Adjektive können zu Nomen werden – dann schreibt man sie groß. Du lernst die Signalwörter, die Artikelprobe und warum „am schnellsten“ trotzdem klein bleibt.",
                simple: "Wird ein Verb oder Adjektiv wie ein Nomen benutzt, schreibst du es groß: das Lesen, beim Laufen, etwas Schönes. Oft zeigt ein Begleitwort davor die Nominalisierung an. Fehlt es, hilft die Artikelprobe: „Schwimmen ist gesund“ → „Das Schwimmen ist gesund.“ Aber: Der Superlativ mit „am“ bleibt klein – am schnellsten, am besten.",
                merke: "Signalwörter: Artikel (das Lesen), versteckte Artikel (beim, zum, im, vom, ins), Pronomen (sein Lachen), unbestimmte Mengenwörter (etwas, nichts, viel, wenig, alles + Adjektiv → etwas Neues, alles Gute), Adjektiv davor (lautes Rufen). Ohne Begleitwort: Artikelprobe. Ausnahme: „am“ + Superlativ wird kleingeschrieben (Frage „Wie?“): am schnellsten, am besten.",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-green-900 block text-sm">1. Nominalisierung mit Begleitwort</strong>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Begleitwort</th><th class="py-1">Beispiele</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Artikel</td><td>das <strong>L</strong>esen, ein lautes <strong>K</strong>nallen, das <strong>G</strong>ute</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">versteckter Artikel</td><td>beim <strong>L</strong>aufen (bei dem), zum <strong>L</strong>ernen (zu dem), im <strong>D</strong>unkeln, ins <strong>B</strong>laue</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Pronomen</td><td>sein <strong>L</strong>achen, dieses <strong>W</strong>arten, euer <strong>S</strong>ingen</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Mengenwort</td><td>etwas <strong>N</strong>eues, nichts <strong>G</strong>utes, viel <strong>S</strong>chönes, wenig <strong>I</strong>nteressantes, alles <strong>L</strong>iebe</td></tr>
                                    <tr><td class="py-1 pr-2 font-bold">Adjektiv davor</td><td>lautes <strong>R</strong>ufen, schnelles <strong>R</strong>ennen</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-green-900 block text-sm mt-3">2. Nominalisierung ohne Begleitwort</strong>
                        <p>Manchmal fehlt das Begleitwort. Dann hilft die <strong>Artikelprobe</strong>: Kannst du einen Artikel davorsetzen und der Satz bleibt sinnvoll, schreibst du groß.</p>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>„<strong>S</strong>chwimmen ist gesund.“ → „<em>Das</em> Schwimmen ist gesund.“ ✔</li>
                            <li>„<strong>L</strong>ernen braucht Zeit.“ → „<em>Das</em> Lernen braucht Zeit.“ ✔</li>
                            <li>„<strong>R</strong>auchen verboten!“ → „<em>Das</em> Rauchen …“ ✔</li>
                        </ul>
                        <strong class="text-green-900 block text-sm mt-3">3. Die Ausnahme: Superlativ mit „am“</strong>
                        <p>„am“ sieht aus wie ein versteckter Artikel – beim <strong>Superlativ</strong> schreibt man trotzdem <strong>klein</strong>. Er antwortet auf die Frage <strong>„Wie?“</strong>: „Sie läuft <strong>am schnellsten</strong>.“ · „Das gefällt mir <strong>am besten</strong>.“</p>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>Vergleiche: „Er ist <strong>am Lernen</strong>.“ – hier ist ein Verb nominalisiert (Was tut er?) → groß.</li>
                            <li>Vergleiche: „Das <strong>Beste</strong> kommt zum Schluss.“ – nominalisiertes Adjektiv mit Artikel → groß.</li>
                            <li>Achtung: Ist ein Nomen mitgedacht, bleibt das Adjektiv klein: „Welches Kleid nimmst du? – Das <strong>rote</strong> (Kleid).“</li>
                        </ul>
                    </div>
                `,
                example: "„Beim <strong>W</strong>andern haben wir viel <strong>S</strong>chönes gesehen. Das <strong>K</strong>lettern war anstrengend, aber <strong>a</strong>m <strong>s</strong>chönsten war die Aussicht. <strong>F</strong>otografieren durften wir überall.“<br>➜ beim (versteckter Artikel) · viel (Mengenwort) · das (Artikel) · am schönsten (Superlativ → klein) · Fotografieren (Artikelprobe: Das Fotografieren …).",
                videos: [
                    { id: "aOKXyLaNjSw", title: "Groß- und Kleinschreibung: Substantivierung einfach erklärt", channel: "musstewissen Deutsch" },
                    { id: "64jIK0BSooo", title: "Groß- und Kleinschreibung: Regeln", channel: "Studyflix" }
                ],
                questions: [
                    { type: "Verstehen", q: "Was ist eine Nominalisierung?", options: ["Ein Verb oder Adjektiv wird als Nomen gebraucht und großgeschrieben", "Ein Nomen wird zu einem Verb", "Ein Wort wird abgekürzt", "Ein Nomen wird kleingeschrieben"], correct: 0, exp: "lesen → das Lesen, gut → das Gute. Als Nomen gebraucht → groß." },
                    { type: "Verstehen", q: "Welches Wort zeigt eine Nominalisierung an?", options: ["beim (bei dem)", "und", "schnell", "weil"], correct: 0, exp: "„beim“ enthält den Artikel „dem“ – ein versteckter Artikel: beim Laufen." },
                    { type: "Anwenden", q: "„Beim (L/l)aufen bekomme ich Seitenstiche.“", options: ["Laufen – „beim“ ist ein versteckter Artikel", "laufen – es ist ein Verb", "Laufen – am Satzanfang", "laufen – nach „beim“ immer klein"], correct: 0, exp: "bei dem Laufen → nominalisiertes Verb → groß." },
                    { type: "Anwenden", q: "„Ich wünsche dir alles (G/g)ute.“", options: ["Gute – nach „alles“ wird das Adjektiv zum Nomen", "gute – Adjektive schreibt man klein", "Gute – weil es ein Wunsch ist", "gute – nach „alles“ immer klein"], correct: 0, exp: "Nach etwas, nichts, viel, wenig, alles werden Adjektive großgeschrieben: alles Gute, etwas Neues." },
                    { type: "Anwenden", q: "„Sie läuft am (S/s)chnellsten.“", options: ["schnellsten – Superlativ mit „am“ wird kleingeschrieben", "Schnellsten – „am“ ist ein versteckter Artikel", "Schnellsten – weil es ein Rekord ist", "schnellsten – weil es ein Nomen ist"], correct: 0, exp: "Der Superlativ mit „am“ antwortet auf „Wie läuft sie?“ und bleibt klein." },
                    { type: "Verstehen", q: "Wie prüfst du „(L/l)esen macht Spaß.“ ohne Begleitwort?", options: ["Artikelprobe: „Das Lesen macht Spaß.“ – passt, also groß", "Ersatzprobe mit „welches“", "Verlängerungsprobe", "Gar nicht – Verben sind immer klein"], correct: 0, exp: "Lässt sich ein Artikel davorsetzen, ist das Wort ein Nomen → groß." },
                    { type: "Fehler finden", q: "Welcher Satz ist richtig?", options: ["Er ist gerade am Lernen.", "Er ist gerade am lernen.", "Er lernt am Besten.", "Wir haben viel neues erfahren."], correct: 0, exp: "„am Lernen“: nominalisiertes Verb → groß. Richtig wäre auch „am besten“ (klein) und „viel Neues“ (groß)." },
                    { type: "Fehler finden", q: "Welcher Satz ist richtig?", options: ["Das Beste kommt zum Schluss.", "Das beste kommt zum Schluss.", "Sie singt am Schönsten.", "Ich habe nichts neues gehört."], correct: 0, exp: "„Das Beste“: Artikel + Adjektiv als Nomen → groß. Richtig: am schönsten, nichts Neues." },
                    { type: "Transfer", q: "„Welches Kleid nimmst du? – Das (R/r)ote.“", options: ["rote – das Nomen „Kleid“ ist mitgedacht", "Rote – nach „das“ immer groß", "Rote – weil es eine Farbe ist", "rote – Farben schreibt man immer klein"], correct: 0, exp: "„Das rote (Kleid)“ – das Adjektiv bezieht sich auf ein mitgedachtes Nomen und bleibt klein." },
                    { type: "Begründen", q: "Warum schreibt man „am besten“ klein, obwohl „am“ wie ein Begleitwort aussieht?", options: ["Weil der Superlativ mit „am“ auf „Wie?“ antwortet und kein Nomen ist", "Weil Adjektive nie großgeschrieben werden", "Weil „am“ kein richtiges Wort ist", "Weil es nur in der Schweiz anders ist"], correct: 0, exp: "„am besten“ beschreibt, wie etwas geschieht. Es ist eine Steigerungsform des Adjektivs – kein Nomen." }
                ]
            }
        ];

        // ==========================================
        // 15 ÜBUNGEN (Grundlagen → Anwenden → Transfer → Klausur)
        // ==========================================
        const grammatikExercises = [
            { id: 1, level: "Grundlagen", title: "Modus bestimmen", task: "Bestimme den Modus: Indikativ, Konjunktiv I oder Konjunktiv II?<br>a) Er sagt, er komme später. · b) Wenn ich reich wäre, kaufte ich ein Pferd. · c) Der Zug fährt um 9 Uhr. · d) Man nehme 300 g Zucker. · e) Ich hätte gern ein Eis.", steps: [
                "<strong>a) komme</strong> – Konjunktiv I (indirekte Rede, 3. Person ohne -t).",
                "<strong>b) wäre, kaufte</strong> – Konjunktiv II (unwirkliche Bedingung). „kaufte“ sieht aus wie Präteritum, darum besser: „würde … kaufen“.",
                "<strong>c) fährt</strong> – Indikativ (Tatsache).",
                "<strong>d) nehme</strong> – Konjunktiv I (Aufforderung im Rezept).",
                "<strong>e) hätte</strong> – Konjunktiv II (höflicher Wunsch)."
            ] },
            { id: 2, level: "Grundlagen", title: "Konjunktiv I bilden", task: "Bilde den Konjunktiv I von „gehen“ und „sein“ für alle sechs Personen. Markiere die Formen, die mit dem Indikativ gleich sind.", steps: [
                "<strong>gehen:</strong> ich gehe* · du gehest · er gehe · wir gehen* · ihr gehet · sie gehen* (* = gleich wie Indikativ).",
                "<strong>sein:</strong> ich sei · du seist · er sei · wir seien · ihr seiet · sie seien – keine Form ist gleich dem Indikativ.",
                "<strong>Folge:</strong> Bei „gehen“ musst du in der indirekten Rede bei ich, wir und sie (Plural) auf den Konjunktiv II ausweichen."
            ] },
            { id: 3, level: "Grundlagen", title: "Konjunktiv II bilden", task: "Bilde den Konjunktiv II (3. Person Singular). Wo brauchst du die würde-Form?<br>kommen · haben · wissen · fahren · spielen · kaufen", steps: [
                "<strong>kommen</strong> → kam → <strong>er käme</strong> · <strong>haben</strong> → hatte → <strong>er hätte</strong>",
                "<strong>wissen</strong> → wusste → <strong>er wüsste</strong> · <strong>fahren</strong> → fuhr → <strong>er führe</strong> (heute oft: er würde fahren)",
                "<strong>spielen</strong> → spielte = Präteritum → <strong>er würde spielen</strong> · <strong>kaufen</strong> → kaufte = Präteritum → <strong>er würde kaufen</strong>"
            ] },
            { id: 4, level: "Grundlagen", title: "das oder dass?", task: "Setze ein und begründe mit der Ersatzprobe:<br>„Ich finde es toll, ___ du mitkommst. ___ Konzert, ___ wir besuchen, beginnt um acht. ___ hat mir Lea erzählt. Sie meint, ___ es ausverkauft ist.“", steps: [
                "<strong>dass</strong> du mitkommst – nicht ersetzbar (Konjunktion).",
                "<strong>Das</strong> Konzert – Artikel (dieses Konzert) · <strong>das</strong> wir besuchen – Relativpronomen (welches).",
                "<strong>Das</strong> hat mir Lea erzählt – Demonstrativpronomen (dieses).",
                "<strong>dass</strong> es ausverkauft ist – nach „meint“, nicht ersetzbar."
            ] },
            { id: 5, level: "Grundlagen", title: "s, ss oder ß?", task: "Ergänze und begründe kurz: Fu?ball · Ha?e · Wa?er · Gru? · Glä?er · drau?en · er wei? · der Bi? (beißen)", steps: [
                "<strong>Fußball</strong> (langes u, zischend) · <strong>Hase</strong> (summend) · <strong>Wasser</strong> (kurzes a, zischend)",
                "<strong>Gruß</strong> (Grüße: lang) · <strong>Gläser</strong> (summend) · <strong>draußen</strong> (nach au)",
                "<strong>er weiß</strong> (nach ei) · <strong>der Biss</strong> (kurzes i – obwohl „beißen“ ß hat: Wechsel in der Wortfamilie!)"
            ] },
            { id: 6, level: "Anwenden", title: "Doppelkonsonant oder nicht?", task: "Entscheide: Ba?(l) · Ha?(n)d · Ste?(l)e (Platz) · Wo?(l)ke · Ka?(t)ze · Zu?(k)er · si?(t)zen · Ma?(n)tel", steps: [
                "<strong>Ball</strong> – kurz + ein Konsonant → ll · <strong>Hand</strong> – n und d sind zwei Konsonanten → kein nn",
                "<strong>Stelle</strong> – Stel-le → ll · <strong>Wolke</strong> – l und k → kein ll",
                "<strong>Katze, sitzen</strong> – tz statt zz · <strong>Zucker</strong> – ck statt kk",
                "<strong>Mantel</strong> – n und t → kein nn"
            ] },
            { id: 7, level: "Anwenden", title: "i oder ie?", task: "Ergänze: der Sp?gel · das K?no · w?r · das K?nd · telefon?ren · der Br?f · ?hnen · die Masch?ne", steps: [
                "<strong>Spiegel, Brief</strong> – langes i → ie · <strong>Kind</strong> – kurzes i → i",
                "<strong>Kino, Maschine</strong> – Fremdwörter: langes i ohne e",
                "<strong>wir</strong> – Pronomen, langes i ohne e (wie mir, dir) · <strong>ihnen</strong> – Pronomen mit ih",
                "<strong>telefonieren</strong> – Endung -ieren immer mit ie"
            ] },
            { id: 8, level: "Anwenden", title: "Nominalisierungen erkennen", task: "Groß oder klein? Begründe jede Entscheidung:<br>„Beim (s)chwimmen habe ich etwas (t)olles erlebt. Das (t)auchen klappt am (b)esten mit Brille. (l)aufen am Strand ist verboten. Wir haben viel (n)eues gelernt.“", steps: [
                "<strong>Schwimmen</strong> – „beim“ = versteckter Artikel · <strong>Tolles</strong> – nach „etwas“",
                "<strong>Tauchen</strong> – Artikel „das“ · <strong>besten</strong> – Superlativ mit „am“ → klein",
                "<strong>Laufen</strong> – Artikelprobe: „Das Laufen am Strand ist verboten.“",
                "<strong>Neues</strong> – nach „viel“"
            ] },
            { id: 9, level: "Anwenden", title: "In indirekte Rede umformen", task: "Forme um:<br>a) Max sagt: „Ich spiele gern Schach.“<br>b) Die Lehrerin sagt: „Die Klassenfahrt ist teuer.“<br>c) Sara erzählt: „Ich habe gestern einen Fuchs gesehen.“<br>d) Paul fragt: „Wann beginnt der Film?“", steps: [
                "<strong>a)</strong> Max sagt, er <strong>spiele</strong> gern Schach. (3. Person – Konjunktiv I erkennbar)",
                "<strong>b)</strong> Die Lehrerin sagt, die Klassenfahrt <strong>sei</strong> teuer.",
                "<strong>c)</strong> Sara erzählt, sie <strong>habe</strong> am Vortag einen Fuchs gesehen. (Vergangenheit: habe + Partizip II; gestern → am Vortag)",
                "<strong>d)</strong> Paul fragt, wann der Film <strong>beginne</strong>. (W-Frage: Fragewort bleibt, Verb ans Ende)"
            ] },
            { id: 10, level: "Anwenden", title: "Die Ersatzregel anwenden", task: "Forme in indirekte Rede um und begründe die Verbform:<br>a) Die Schüler sagen: „Wir haben keine Lust.“<br>b) Die Eltern sagen: „Wir kaufen ein Auto.“<br>c) Die Zwillinge sagen: „Wir kommen später.“<br>d) Die Kinder rufen: „Wir gehen nach Hause.“", steps: [
                "<strong>a)</strong> Sie sagen, sie <strong>hätten</strong> keine Lust. – „sie haben“ = Indikativ → Konjunktiv II.",
                "<strong>b)</strong> Sie sagen, sie <strong>würden</strong> ein Auto <strong>kaufen</strong>. – „kaufen“ = Indikativ, „kauften“ = Präteritum → würde-Form.",
                "<strong>c)</strong> Sie sagen, sie <strong>kämen</strong> später. – „kommen“ = Indikativ → Konjunktiv II „kämen“ (erkennbar am Umlaut).",
                "<strong>d)</strong> Die Kinder rufen, sie <strong>würden</strong> nach Hause <strong>gehen</strong>. – „sie gehen“ = Indikativ, Konjunktiv II „gingen“ = Präteritum → würde-Form."
            ] },
            { id: 11, level: "Transfer", title: "Eine Zeitungsmeldung schreiben", task: "Die Bürgermeisterin sagt beim Fest: „Ich freue mich über die vielen Gäste. Wir eröffnen heute den neuen Spielplatz. Er hat 200.000 Euro gekostet. Morgen beginnt das Sommerfest.“ Schreibe eine kurze Zeitungsmeldung in indirekter Rede.", steps: [
                "Die Bürgermeisterin sagte, sie <strong>freue</strong> sich über die vielen Gäste.",
                "Sie <strong>würden</strong> an diesem Tag den neuen Spielplatz <strong>eröffnen</strong>. („sie eröffnen“ = Indikativ, „eröffneten“ = Präteritum → würde-Form; wir → sie)",
                "Er <strong>habe</strong> 200.000 Euro <strong>gekostet</strong>.",
                "Am nächsten Tag <strong>beginne</strong> das Sommerfest. – Zeitangaben angepasst: heute → an diesem Tag, morgen → am nächsten Tag."
            ] },
            { id: 12, level: "Transfer", title: "Fehlertext verbessern", task: "Finde und verbessere die 8 Fehler:<br>„Ich hoffe, das du am wochenende Zeit hast. Wir wollen am Fluß grillen und danach schwimen. Das esen bringt jeder selbst mit. Danach spihlen wir Karten. Am bessten kommst du gegen drei. Ich weis noch nicht, ob Tim kommt.“", steps: [
                "<strong>dass</strong> du (Konjunktion) · <strong>Wochenende</strong> (Nomen mit „am“ = an dem)",
                "<strong>Fluss</strong> (kurzes u → ss) · <strong>schwimmen</strong> (kurzes i, ein Konsonant → mm)",
                "<strong>Essen</strong> (Artikel „das“ → groß, kurzes e → ss) · <strong>spielen</strong> (langes i → ie)",
                "<strong>besten</strong> (nur ein s – und als Superlativ mit „am“ klein) · <strong>weiß</strong> (nach ei → ß)"
            ] },
            { id: 13, level: "Transfer", title: "Wünsche und Bedingungen", task: "Schreibe vier Sätze im Konjunktiv II: zwei unwirkliche Wünsche, eine unwirkliche Bedingung, eine höfliche Bitte. Achte darauf, wann du die würde-Form brauchst.", steps: [
                "<strong>Wunsch:</strong> „Wenn ich doch schon 18 <strong>wäre</strong>!“ · „Ich <strong>hätte</strong> gern mehr Freizeit.“",
                "<strong>Bedingung:</strong> „Wenn ich mehr Geld <strong>hätte</strong>, <strong>würde</strong> ich ein Fahrrad <strong>kaufen</strong>.“ – „kaufte“ sähe aus wie Präteritum, darum würde-Form.",
                "<strong>Bitte:</strong> „<strong>Könnten</strong> Sie mir bitte den Weg zeigen?“",
                "Prüfe: Nicht zweimal „würde“ in einem Satz; bei sein, haben, Modalverben den echten Konjunktiv II nehmen."
            ] },
            { id: 14, level: "Klausur", title: "Rechtschreib-Check", task: "Ergänze alle Lücken und nenne jeweils die Regel:<br>„Ich wei?, da? du gern Ra?(d) fährst. Beim (f)ahren solltest du immer einen Helm tragen. Am (s)ichersten ist es auf dem Radweg. Die Stra?e am Flu? ist bei Regen gla?(t). Das (g)ute ist: Das neue Schild, da? die Stadt aufgestellt hat, warnt vor Glätte.“", steps: [
                "<strong>weiß</strong> (nach ei → ß) · <strong>dass</strong> (Konjunktion) · <strong>Rad</strong> (Räder – nur ein d, langes a)",
                "<strong>Fahren</strong> (beim = versteckter Artikel) · <strong>sichersten</strong> (am + Superlativ → klein)",
                "<strong>Straße</strong> (langes a → ß) · <strong>Fluss</strong> (kurzes u → ss) · <strong>glatt</strong> (kurzes a, ein Konsonant → tt)",
                "<strong>Gute</strong> (Artikel „das“ → groß) · Das Schild, <strong>das</strong> die Stadt aufgestellt hat – Relativpronomen (welches) → das."
            ] },
            { id: 15, level: "Klausur", title: "Großaufgabe: Interview wiedergeben", task: "Schreibe das Interview als Bericht in indirekter Rede:<br>Reporterin: „Wie lange spielst du schon Basketball?“<br>Jonas: „Ich spiele seit vier Jahren. Wir trainieren dreimal pro Woche. Letztes Jahr haben wir die Meisterschaft gewonnen. Kommt doch zu unserem nächsten Spiel!“", steps: [
                "<strong>Frage:</strong> Die Reporterin fragte Jonas, wie lange er schon Basketball <strong>spiele</strong>.",
                "<strong>Antwort 1:</strong> Er antwortete, er <strong>spiele</strong> seit vier Jahren. (3. Person – Konjunktiv I erkennbar)",
                "<strong>Antwort 2:</strong> Sie <strong>würden</strong> dreimal pro Woche <strong>trainieren</strong>. („sie trainieren“ = Indikativ, „trainierten“ = Präteritum → würde-Form)",
                "<strong>Antwort 3:</strong> Im Jahr davor <strong>hätten</strong> sie die Meisterschaft <strong>gewonnen</strong>. („sie haben“ = Indikativ → hätten; letztes Jahr → im Jahr davor)",
                "<strong>Aufforderung:</strong> Alle <strong>sollten</strong> doch zu ihrem nächsten Spiel kommen. (Aufforderung mit „sollen“; unser → ihr)"
            ] }
        ];

        // ==========================================
        // MATCH-PUZZLE (10 Paare)
        // ==========================================
        const grammatikPuzzle = [
            { term: "Indikativ", exp: "Wirklichkeitsform: So ist es – „er kommt“" },
            { term: "Konjunktiv I", exp: "Form der indirekten Rede: „er komme“, „sie habe“" },
            { term: "Konjunktiv II", exp: "Form für Unwirkliches und höfliche Bitten: „er käme“, „sie hätte“" },
            { term: "würde-Form", exp: "würde + Infinitiv, wenn Konjunktiv II = Präteritum" },
            { term: "Ersatzregel", exp: "Konjunktiv I gleich Indikativ → Konjunktiv II nehmen" },
            { term: "dass", exp: "Konjunktion – lässt sich durch nichts ersetzen" },
            { term: "das", exp: "Artikel oder Pronomen – ersetzbar durch „dieses“ oder „welches“" },
            { term: "ß", exp: "zischendes s nach langem Vokal oder nach au, ei, eu" },
            { term: "Nominalisierung", exp: "Verb oder Adjektiv wird zum Nomen – großgeschrieben" },
            { term: "am + Superlativ", exp: "wird kleingeschrieben: am schnellsten, am besten" }
        ];

        // ==========================================
        // SPICKZETTEL (8 Karten)
        // ==========================================
        const grammatikCheatsheet = [
            { q: "1. Die drei Modi", a: "<strong>Indikativ</strong> – Wirklichkeit: er kommt · <strong>Konjunktiv</strong> – Möglichkeit: er komme (I) / er käme (II) · <strong>Imperativ</strong> – Befehl: Komm!<br>Erkennungstest: 3. Person Singular – Indikativ mit -t (er geht), Konjunktiv I ohne -t (er gehe)." },
            { q: "2. Konjunktiv I bilden", a: "Infinitivstamm + <strong>-e, -est, -e, -en, -et, -en</strong>: ich gehe, du gehest, er gehe, wir gehen, ihr gehet, sie gehen.<br><strong>sein:</strong> sei, seist, sei, seien, seiet, seien.<br>Vergangenheit: er habe gesagt / sei gegangen · Zukunft: er werde kommen." },
            { q: "3. Konjunktiv II & würde-Form", a: "Präteritumstamm + e-Endung, oft Umlaut: kam → <strong>käme</strong>, gab → <strong>gäbe</strong>, war → <strong>wäre</strong>, hatte → <strong>hätte</strong>, konnte → <strong>könnte</strong>.<br><strong>würde + Infinitiv</strong>, wenn Konj. II = Präteritum (spielte, kaufte) oder veraltet (hülfe). Nicht bei sein, haben, Modalverben.<br>Vergangenheit: hätte/wäre + Partizip II." },
            { q: "4. Indirekte Rede", a: "Redeeinleitung + Komma · Pronomen anpassen (ich → er) · Ort/Zeit anpassen (heute → an diesem Tag, morgen → am nächsten Tag, hier → dort) · Konjunktiv I.<br><strong>Ersatzregel:</strong> Konj. I = Indikativ → Konj. II · Konj. II = Präteritum → würde-Form.<br>Fragen: ob / Fragewort · Aufforderung: sollen." },
            { q: "5. das oder dass", a: "<strong>das</strong> = Artikel, Relativ- oder Demonstrativpronomen → ersetzbar durch <em>dieses, jenes, welches</em>.<br><strong>dass</strong> = Konjunktion → nicht ersetzbar, leitet Nebensatz ein (Verb am Ende), oft nach sagen, glauben, hoffen, wissen.<br>Das Komma entscheidet nicht – die Ersatzprobe schon!" },
            { q: "6. Doppelkonsonanten & i/ie", a: "Kurzer betonter Vokal + ein Konsonant → verdoppeln (Ball, Sonne); <strong>ck</strong> statt kk, <strong>tz</strong> statt zz. Zwei verschiedene Konsonanten → nicht verdoppeln (Hand).<br>Langes i → <strong>ie</strong> (Biene) · kurzes i → <strong>i</strong> (Kind) · <strong>ih</strong>: ihr, ihm, ihn, ihnen · Fremdwörter ohne e (Kino, Maschine) · <strong>-ieren</strong> immer ie." },
            { q: "7. s, ss oder ß", a: "Summend → <strong>s</strong> (Rose) · zischend nach kurzem Vokal → <strong>ss</strong> (Kuss) · zischend nach langem Vokal oder au/ei/eu → <strong>ß</strong> (Fuß, heißen).<br>Wortende: verlängern (Gras – Gräser, Fluss – Flüsse, Fuß – Füße).<br>Wechsel: fließen – floss, essen – aß, wissen – weiß – wusste." },
            { q: "8. Groß oder klein", a: "<strong>Groß</strong> nach Artikel (das Lesen), versteckten Artikeln (beim, zum, im), Pronomen (sein Lachen), Mengenwörtern (etwas Neues, alles Gute), Adjektiv (lautes Rufen). Ohne Begleitwort: <strong>Artikelprobe</strong>.<br><strong>Klein:</strong> am + Superlativ (am schnellsten) · Adjektiv mit mitgedachtem Nomen (das rote [Kleid])." }
        ];
