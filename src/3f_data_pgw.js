
        // ==========================================
        // PGW DATA (9 ROADMAP LEVELS – ein Level je Punkt der Checkliste)
        // Keine Schulunterlagen vorhanden → Grundlage: Grundgesetz (Art. 8, 17, 20, 38), Hamburgische Verfassung,
        // hamburg.de (Volksabstimmungen, Bürgerbegehren), Hamburgisches Schulgesetz (§§ 63–67), Bezirksverwaltungsgesetz
        // (§ 33), bpb (Bürgerschaftswahl Hamburg), Hamburger Operatoren für die Gesellschaftswissenschaften,
        // Berichte zum Hamburger Zukunftsentscheid 2025. Aufbereitet wie in Schulbüchern der 8. Klasse.
        // ==========================================
        const PGW_EXAM = '';

        const pgwLevels = [
            {
                id: 1,
                title: "Operatoren verstehen",
                subtitle: "Was verlangt die Aufgabe von mir? (Anforderungsbereiche I–III)",
                icon: "fa-list-check",
                color: "from-rose-500 to-pink-600",
                badge: "Level 1",
                summary: "Nennen, erläutern, beurteilen – jedes Aufgaben-Verb verlangt etwas anderes. Wer die Operatoren kennt, verschenkt keine Punkte.",
                simple: "Operatoren sind die Verben in einer Aufgabe, zum Beispiel „nenne“, „erkläre“ oder „beurteile“. Sie sind wie eine Gebrauchsanweisung: Sie sagen dir genau, was du tun sollst und wie ausführlich deine Antwort sein muss. Je höher der Anforderungsbereich, desto mehr musst du selbst denken und begründen.",
                merke: "AFB I = wiedergeben (nennen, beschreiben, zusammenfassen) · AFB II = erklären und anwenden (erklären, erläutern, analysieren, vergleichen) · AFB III = urteilen (beurteilen, bewerten/Stellung nehmen, erörtern). Erst den Operator markieren, dann antworten!",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-rose-900 block text-sm">1. Drei Anforderungsbereiche (AFB)</strong>
                        <p>In Hamburg sind die Operatoren in den Gesellschaftswissenschaften drei Anforderungsbereichen zugeordnet. Für eine gute Note musst du in allen drei Bereichen sicher sein – vor allem in II und III.</p>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Operator</th><th class="py-1 pr-2">Das musst du tun</th><th class="py-1">AFB</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">nennen</td><td class="pr-2">Kurz aufzählen, ohne Erklärung (Stichworte reichen).</td><td>I</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">beschreiben / darstellen</td><td class="pr-2">Sachlich und geordnet in eigenen Worten wiedergeben, ohne zu werten.</td><td>I</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">zusammenfassen</td><td class="pr-2">Das Wichtigste kurz und in eigenen Worten wiedergeben.</td><td>I</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">erklären</td><td class="pr-2">Gründe und Zusammenhänge verständlich machen („weil“, „deshalb“).</td><td>II</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">erläutern</td><td class="pr-2">Wie erklären, aber zusätzlich mit <strong>Beispielen</strong> und Belegen veranschaulichen.</td><td>II</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">analysieren / auswerten</td><td class="pr-2">Material (z. B. Schaubild, Fall) schrittweise untersuchen und die Kernaussage herausarbeiten.</td><td>II</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">vergleichen</td><td class="pr-2">Gemeinsamkeiten und Unterschiede nach Kriterien gegenüberstellen.</td><td>II</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">beurteilen</td><td class="pr-2">Ein begründetes <strong>Sachurteil</strong> fällen: mit Kriterien prüfen, ob etwas wirksam, sinnvoll oder richtig ist.</td><td>III</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">bewerten / Stellung nehmen</td><td class="pr-2">Wie beurteilen, aber zusätzlich mit <strong>eigenen Werten</strong> (z. B. Gerechtigkeit, Freiheit) eine persönliche Meinung begründen.</td><td>III</td></tr>
                                    <tr><td class="py-1 pr-2 font-bold">erörtern</td><td class="pr-2">Pro- und Contra-Argumente abwägen und mit einem begründeten <strong>Fazit</strong> abschließen.</td><td>III</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-rose-900 block text-sm mt-3">2. Häufige Verwechslungen</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Nennen vs. beschreiben:</strong> Beim Nennen reicht „allgemein, frei, gleich …“. Beim Beschreiben schreibst du ganze Sätze.</li>
                            <li><strong>Erklären vs. erläutern:</strong> Erläutern = erklären <em>plus</em> Beispiel. Fehlt das Beispiel, fehlen Punkte.</li>
                            <li><strong>Beurteilen vs. bewerten:</strong> Beurteilen prüft sachlich mit Kriterien („Ist das wirksam?“). Bewerten bringt zusätzlich deine Wertmaßstäbe ein („Finde ich das gerecht?“).</li>
                            <li><strong>Erörtern:</strong> Immer beide Seiten – und am Ende ein eigenes, begründetes Ergebnis.</li>
                        </ul>
                        <strong class="text-rose-900 block text-sm mt-3">3. So gehst du bei jeder Aufgabe vor</strong>
                        <ol class="list-decimal pl-5 space-y-1">
                            <li>Operator markieren und den AFB bestimmen.</li>
                            <li>Das Thema der Aufgabe unterstreichen (Worum genau geht es?).</li>
                            <li>Umfang planen: AFB I kurz, AFB II mit Begründung und Beispiel, AFB III mit Argumenten und Fazit.</li>
                            <li>Am Ende prüfen: Habe ich genau das gemacht, was der Operator verlangt?</li>
                        </ol>
                        <strong class="text-rose-900 block text-sm mt-3">4. Satzanfänge, die helfen</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>erklären/erläutern:</strong> „Das liegt daran, dass …“ · „Ein Beispiel dafür ist …“</li>
                            <li><strong>beurteilen:</strong> „Gemessen am Kriterium … ist … wirksam, weil …“</li>
                            <li><strong>Stellung nehmen:</strong> „Meiner Meinung nach …, denn …“ · „Zwar …, aber …“</li>
                            <li><strong>erörtern:</strong> „Für … spricht … Dagegen spricht … Insgesamt komme ich zu dem Ergebnis, dass …“</li>
                        </ul>
                    </div>
                `,
                example: "<strong>Ein Thema – drei Operatoren:</strong><br><strong>„Nenne die Wahlgrundsätze.“ (AFB I)</strong> → allgemein, unmittelbar, frei, gleich, geheim.<br><strong>„Erläutere den Grundsatz der geheimen Wahl.“ (AFB II)</strong> → Niemand darf erfahren, wen ich gewählt habe. Das schützt mich vor Druck, zum Beispiel vom Chef oder von der Familie. Deshalb gibt es Wahlkabinen und verschlossene Wahlurnen.<br><strong>„Beurteile, ob das Wahlalter 16 sinnvoll ist.“ (AFB III)</strong> → Kriterien nennen (z. B. Interesse, Betroffenheit), Argumente dafür und dagegen abwägen, dann ein begründetes Urteil: „Insgesamt halte ich … für …, weil …“",
                videos: [
                    { id: "keuKESsYJOk", title: "Arbeitsaufträge verständlich gemacht – Der Operator Nennen", channel: "Fettes Phi" },
                    { id: "luAXBMFxzJA", title: "Arbeitsaufträge verständlich gemacht – Der Operator Erläutern", channel: "Fettes Phi" },
                    { id: "ii-loGa7TMM", title: "Arbeitsaufträge verständlich gemacht – Der Operator Beurteilen", channel: "Fettes Phi" }
                ],
                questions: [
                    { type: "Verstehen", q: "Was verlangt der Operator „nennen“?", options: ["Kurz aufzählen, ohne Erklärung", "Ausführlich mit Beispielen erklären", "Pro und Contra abwägen", "Eine eigene Meinung begründen"], correct: 0, exp: "Nennen gehört zum AFB I: Du zählst nur auf – Stichworte reichen, Erklärungen sind nicht verlangt." },
                    { type: "Verstehen", q: "Was unterscheidet „erläutern“ von „erklären“?", options: ["Beim Erläutern kommen zusätzlich Beispiele oder Belege dazu", "Erläutern ist kürzer als erklären", "Beim Erläutern gibt man seine Meinung ab", "Es gibt keinen Unterschied"], correct: 0, exp: "Erläutern = erklären + veranschaulichen. Ohne Beispiel fehlt beim Erläutern ein wichtiger Teil." },
                    { type: "Anwenden", q: "Zu welchem Anforderungsbereich gehört „beurteilen“?", options: ["AFB III", "AFB I", "AFB II", "Zu keinem"], correct: 0, exp: "Beurteilen verlangt ein eigenes, begründetes Urteil – das ist der höchste Bereich, AFB III." },
                    { type: "Verstehen", q: "Was gehört bei „erörtern“ unbedingt dazu?", options: ["Argumente dafür und dagegen und ein begründetes Fazit", "Nur die Argumente, die man selbst gut findet", "Eine reine Aufzählung von Fakten", "Eine Zusammenfassung des Materials"], correct: 0, exp: "Beim Erörtern wägst du beide Seiten ab und kommst am Ende zu einem eigenen Ergebnis." },
                    { type: "Fehler finden", q: "Aufgabe: „Erläutere, warum Wahlen geheim sein müssen.“ Lea schreibt nur: „Damit niemand Druck machen kann.“ Was fehlt?", options: ["Ein Beispiel bzw. eine genauere Begründung", "Eine Aufzählung aller Wahlgrundsätze", "Ihre persönliche Meinung", "Nichts – die Antwort ist vollständig"], correct: 0, exp: "Erläutern verlangt Erklärung plus Veranschaulichung, z. B.: „… etwa der Chef, der wissen will, was man gewählt hat. Deshalb gibt es Wahlkabinen.“" },
                    { type: "Anwenden", q: "Welcher Operator gehört zum AFB I?", options: ["beschreiben", "analysieren", "erörtern", "beurteilen"], correct: 0, exp: "Beschreiben heißt: sachlich wiedergeben, ohne zu deuten oder zu werten – das ist AFB I." },
                    { type: "Verstehen", q: "Was unterscheidet „bewerten“ von „beurteilen“?", options: ["Beim Bewerten kommen eigene Wertmaßstäbe dazu", "Bewerten ist AFB I, beurteilen AFB III", "Beim Bewerten darf man keine Meinung haben", "Beurteilen braucht keine Begründung"], correct: 0, exp: "Beurteilen = Sachurteil mit Kriterien. Bewerten/Stellung nehmen = zusätzlich ein Werturteil nach eigenen Maßstäben wie Gerechtigkeit oder Freiheit." },
                    { type: "Anwenden", q: "„Vergleiche die Volksinitiative mit der Eingabe.“ Was musst du tun?", options: ["Gemeinsamkeiten und Unterschiede nach Kriterien gegenüberstellen", "Beide nur nennen", "Sagen, was dir besser gefällt", "Nur die Volksinitiative beschreiben"], correct: 0, exp: "Vergleichen (AFB II) heißt: nach Kriterien (z. B. Wer darf? Wie verbindlich?) Gemeinsamkeiten und Unterschiede herausarbeiten." },
                    { type: "Begründen", q: "Warum lohnt es sich, den Operator vor dem Schreiben zu markieren?", options: ["Weil er festlegt, was und wie ausführlich man antworten muss", "Weil die Lehrkraft das verlangt, es aber keine Punkte bringt", "Damit die Antwort kürzer wird", "Weil man dann keine Beispiele mehr braucht"], correct: 0, exp: "Wer statt zu „beurteilen“ nur „beschreibt“, verfehlt die Aufgabe – auch wenn alles richtig ist. Der Operator entscheidet über die Punkte." },
                    { type: "Transfer", q: "Welche Antwort passt zu „Nimm Stellung zur Forderung nach Handyverbot in der Pause“?", options: ["„Ich bin dagegen, weil … Zwar …, aber … Deshalb …“", "„Ein Handyverbot bedeutet, dass …“", "„Handys, Pause, Verbot“", "„Es gibt Schulen mit und ohne Verbot.“"], correct: 0, exp: "Stellung nehmen (AFB III) verlangt eine eigene, begründete Meinung – am besten mit Gegenargument und Fazit." },
                    { type: "Anwenden", q: "„Analysiere das Schaubild.“ Was ist gefordert?", options: ["Das Schaubild schrittweise untersuchen und die Kernaussage herausarbeiten", "Nur den Titel abschreiben", "Sagen, ob man das Thema mag", "Ein eigenes Schaubild zeichnen"], correct: 0, exp: "Analysieren (AFB II): Thema, Quelle, Werte, Entwicklung beschreiben und daraus die zentrale Aussage ableiten." }
                ]
            },
            {
                id: 2,
                title: "Die Wahlgrundsätze",
                subtitle: "allgemein · unmittelbar · frei · gleich · geheim",
                icon: "fa-check-to-slot",
                color: "from-pink-500 to-rose-600",
                badge: "Level 2",
                summary: "Fünf Regeln machen eine Wahl demokratisch. Du lernst, was sie bedeuten – und erkennst in Fallbeispielen, welcher Grundsatz verletzt wird.",
                simple: "Damit eine Wahl fair ist, gelten fünf Regeln: Alle dürfen wählen (allgemein). Man wählt die Abgeordneten direkt (unmittelbar). Niemand darf einen zwingen oder unter Druck setzen (frei). Jede Stimme zählt gleich viel (gleich). Und niemand darf erfahren, was du gewählt hast (geheim).",
                merke: "allgemein = alle Staatsbürger ab dem Wahlalter dürfen wählen · unmittelbar = direkt, ohne Zwischenstufe (keine Wahlmänner) · frei = ohne Zwang und Druck · gleich = jede Stimme hat dasselbe Gewicht · geheim = niemand darf erfahren, wie du gewählt hast. Festgelegt in Art. 38 des Grundgesetzes – und genauso für die Hamburger Bürgerschaft.",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <p>Das Grundgesetz schreibt in <strong>Artikel 38</strong> vor, dass der Bundestag in „allgemeiner, unmittelbarer, freier, gleicher und geheimer Wahl“ gewählt wird. Auch die Hamburgische Verfassung verlangt diese Grundsätze für die Wahl der Bürgerschaft. Merkhilfe: <strong>„Alle Unsere Freunde Gehen Gern“</strong> (allgemein, unmittelbar, frei, gleich, geheim).</p>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Grundsatz</th><th class="py-1 pr-2">Bedeutung</th><th class="py-1">Verstoß wäre z. B. …</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">allgemein</td><td class="pr-2">Alle Staatsbürgerinnen und -bürger ab dem Wahlalter dürfen wählen – unabhängig von Geschlecht, Einkommen, Religion oder Bildung.</td><td>„Nur wer Steuern zahlt, darf wählen.“</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">unmittelbar</td><td class="pr-2">Die Stimme geht direkt an Kandidaten oder Parteien – ohne Wahlmänner dazwischen.</td><td>„Ihr wählt Wahlmänner, die dann die Abgeordneten bestimmen.“</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">frei</td><td class="pr-2">Niemand darf zwingen, drohen oder bestechen. In Deutschland gibt es keine Wahlpflicht.</td><td>„Wer nicht Partei X wählt, verliert seinen Job.“</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">gleich</td><td class="pr-2">Jede Stimme zählt gleich viel – egal, wer sie abgibt.</td><td>„Die Stimmen von Akademikern zählen doppelt.“</td></tr>
                                    <tr><td class="py-1 pr-2 font-bold">geheim</td><td class="pr-2">Niemand darf erfahren, wie du gewählt hast. Dafür gibt es Wahlkabine, gefalteten Stimmzettel und verschlossene Urne.</td><td>„Zeig mir vor dem Einwerfen deinen Stimmzettel.“</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-rose-900 block text-sm mt-3">Wie die Grundsätze abgesichert werden</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Wahlkabine und Urne</strong> schützen das Wahlgeheimnis.</li>
                            <li><strong>Briefwahl:</strong> Man versichert, den Stimmzettel selbst und unbeobachtet ausgefüllt zu haben.</li>
                            <li><strong>Öffentliche Auszählung:</strong> Jede und jeder darf beim Auszählen zuschauen – das schafft Vertrauen.</li>
                        </ul>
                        <strong class="text-rose-900 block text-sm mt-3">Ein Blick in die Geschichte</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>Frauen dürfen in Deutschland erst seit 1918 wählen – vorher war die Wahl nicht <strong>allgemein</strong>.</li>
                            <li>Im preußischen Dreiklassenwahlrecht (bis 1918) zählten die Stimmen reicher Bürger mehr – die Wahl war nicht <strong>gleich</strong>.</li>
                            <li>In der DDR wurde der Stimmzettel oft offen gefaltet und eingeworfen, eine echte Auswahl gab es nicht – die Wahl war weder <strong>frei</strong> noch wirklich <strong>geheim</strong>.</li>
                        </ul>
                        <strong class="text-rose-900 block text-sm mt-3">Wahlalter</strong>
                        <p>Bundestag: wählen ab 18. In Hamburg dürfen Jugendliche die <strong>Bürgerschaft</strong> und die <strong>Bezirksversammlungen schon ab 16</strong> wählen. Gewählt werden (kandidieren) kann man ab 18. Das widerspricht dem Grundsatz „allgemein“ nicht: Ein Mindestalter gilt für alle gleich.</p>
                        <strong class="text-rose-900 block text-sm mt-3">So wendest du die Grundsätze auf Beispiele an</strong>
                        <ol class="list-decimal pl-5 space-y-1">
                            <li>Fall genau lesen: Was passiert?</li>
                            <li>Wer wird ausgeschlossen, benachteiligt oder unter Druck gesetzt?</li>
                            <li>Welcher Grundsatz schützt genau davor?</li>
                            <li>Begründen: „Hier wird gegen den Grundsatz der … Wahl verstoßen, weil …“</li>
                        </ol>
                    </div>
                `,
                example: "<strong>Fall:</strong> Bei einer Wahl fotografiert Tom im Wahllokal seinen Stimmzettel und schickt das Foto an seinen Onkel, der ihm dafür 20 Euro versprochen hat.<br><strong>Prüfung:</strong> Toms Stimme wurde „gekauft“ – er wählt nicht mehr frei. Außerdem gibt er sein Wahlgeheimnis preis, damit kontrolliert werden kann, was er gewählt hat.<br><strong>Ergebnis:</strong> Verstoß gegen die Grundsätze der <strong>freien</strong> und der <strong>geheimen</strong> Wahl. Stimmenkauf ist in Deutschland sogar strafbar.",
                videos: [
                    { id: "iosBBBSlh4g", title: "Junge Wa(h)lforscherInnen – Fünf Wahlgrundsätze einfach erklärt", channel: "Die Kopilot*innen e.V." },
                    { id: "usrwyI1_Blo", title: "Was bedeuten die Wahlgrundsätze?", channel: "Landeszentrale für politische Bildung Baden-Württemberg" }
                ],
                questions: [
                    { type: "Anwenden", q: "„Nur wer Steuern zahlt, darf wählen.“ Gegen welchen Grundsatz verstößt das?", options: ["allgemein", "geheim", "unmittelbar", "frei"], correct: 0, exp: "Allgemein heißt: Alle Staatsbürger ab dem Wahlalter dürfen wählen – unabhängig vom Einkommen." },
                    { type: "Anwenden", q: "Ein Chef verlangt von seinen Mitarbeitern ein Foto ihres Stimmzettels. Welche Grundsätze sind verletzt?", options: ["frei und geheim", "allgemein und gleich", "unmittelbar und allgemein", "gleich und unmittelbar"], correct: 0, exp: "Der Chef übt Druck aus (frei) und will wissen, wie gewählt wurde (geheim)." },
                    { type: "Anwenden", q: "In einem Land zählen die Stimmen von Hausbesitzern doppelt. Welcher Grundsatz ist verletzt?", options: ["gleich", "frei", "geheim", "unmittelbar"], correct: 0, exp: "Gleich heißt: Jede Stimme hat dasselbe Gewicht. Wie im preußischen Dreiklassenwahlrecht wäre das ungleich." },
                    { type: "Anwenden", q: "Die Bürger wählen Wahlleute, und diese wählen dann das Parlament. Welcher Grundsatz fehlt?", options: ["unmittelbar", "geheim", "allgemein", "frei"], correct: 0, exp: "Unmittelbar heißt: Die Stimme wirkt direkt, ohne zwischengeschaltete Wahlleute." },
                    { type: "Verstehen", q: "Gibt es in Deutschland eine Wahlpflicht?", options: ["Nein – „frei“ bedeutet auch, dass man nicht wählen muss", "Ja, wer nicht wählt, zahlt eine Strafe", "Nur bei der Bundestagswahl", "Nur für Erwachsene über 25"], correct: 0, exp: "Zur freien Wahl gehört auch die Freiheit, nicht zu wählen." },
                    { type: "Verstehen", q: "Ab welchem Alter darf man in Hamburg die Bürgerschaft wählen?", options: ["ab 16", "ab 18", "ab 14", "ab 21"], correct: 0, exp: "In Hamburg wählt man Bürgerschaft und Bezirksversammlungen ab 16. Den Bundestag wählt man ab 18." },
                    { type: "Begründen", q: "Warum ist ein Mindestalter kein Verstoß gegen den Grundsatz „allgemein“?", options: ["Weil es für alle gleich gilt und niemanden wegen einer Eigenschaft wie Geschlecht oder Einkommen ausschließt", "Weil Kinder keine Staatsbürger sind", "Weil das Grundgesetz Ausnahmen verbietet", "Es ist doch ein Verstoß"], correct: 0, exp: "Das Wahlalter ist eine gleiche Grenze für alle. „Allgemein“ verbietet, Gruppen wegen Merkmalen wie Geschlecht, Religion oder Einkommen auszuschließen." },
                    { type: "Was passiert, wenn …?", q: "Eine Familie geht gemeinsam in die Wahlkabine, und der Vater kreuzt für alle an. Was stimmt?", options: ["Verstoß gegen frei und geheim – jeder muss allein und selbst wählen", "Erlaubt, wenn alle einverstanden sind", "Verstoß nur gegen allgemein", "Erlaubt, weil es eine Familie ist"], correct: 0, exp: "Wählen ist höchstpersönlich: Jeder kreuzt selbst und unbeobachtet an. Sonst sind freie und geheime Wahl nicht gesichert." },
                    { type: "Verstehen", q: "Wozu gibt es die Wahlkabine?", options: ["Um das Wahlgeheimnis zu schützen", "Damit man schneller wählt", "Damit die Wahlhelfer zusehen können", "Um zu prüfen, ob man wahlberechtigt ist"], correct: 0, exp: "In der Kabine ist man unbeobachtet – niemand sieht, wo man sein Kreuz macht." },
                    { type: "Transfer", q: "Seit wann dürfen Frauen in Deutschland wählen – und welcher Grundsatz wurde damit erst erfüllt?", options: ["Seit 1918 – allgemein", "Seit 1949 – geheim", "Seit 1990 – gleich", "Seit 1871 – frei"], correct: 0, exp: "Erst mit dem Frauenwahlrecht 1918 war die Wahl wirklich allgemein." },
                    { type: "Fehler finden", q: "Max sagt: „Briefwahl verstößt gegen das Wahlgeheimnis, weil man zu Hause wählt.“ Was stimmt?", options: ["Falsch – man versichert, den Stimmzettel selbst und unbeobachtet ausgefüllt zu haben", "Richtig – Briefwahl ist deshalb verboten", "Richtig – aber nur bei Landtagswahlen", "Falsch – bei der Briefwahl gibt es gar keine Geheimhaltung"], correct: 0, exp: "Die Briefwahl ist erlaubt. Man gibt eine Versicherung ab, selbst und unbeobachtet gewählt zu haben, und der Stimmzettel kommt in einen verschlossenen Umschlag." }
                ]
            },
            {
                id: 3,
                title: "Warum Wahlen wichtig sind",
                subtitle: "Funktionen von Wahlen & Wählen in Hamburg",
                icon: "fa-landmark",
                color: "from-fuchsia-500 to-pink-600",
                badge: "Level 3",
                summary: "Wahlen geben Macht auf Zeit, ermöglichen friedliche Wechsel und machen Politik kontrollierbar. Dazu: Wie wählt man in Hamburg mit zehn Stimmen?",
                simple: "In einer Demokratie gehört die Macht dem Volk. Weil nicht alle Menschen jede Frage selbst entscheiden können, wählen wir Vertreterinnen und Vertreter – aber nur für eine bestimmte Zeit. Wer schlecht regiert, kann bei der nächsten Wahl abgewählt werden. So wechselt die Macht friedlich, ohne Gewalt.",
                merke: "Wahlen haben fünf Aufgaben: Sie geben den Gewählten die Erlaubnis zu regieren (Legitimation), vertreten die Interessen der Bürger (Repräsentation), kontrollieren die Macht (Macht auf Zeit), ermöglichen einen friedlichen Machtwechsel und lassen alle mitbestimmen (Beteiligung). Grundgesetz Art. 20: „Alle Staatsgewalt geht vom Volke aus.“",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-rose-900 block text-sm">1. Die Funktionen von Wahlen</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Legitimation:</strong> Wer gewählt wird, hat die Erlaubnis des Volkes, Entscheidungen zu treffen.</li>
                            <li><strong>Repräsentation:</strong> Abgeordnete vertreten die Interessen und Meinungen der Bürgerinnen und Bürger im Parlament.</li>
                            <li><strong>Kontrolle – Macht auf Zeit:</strong> Die Gewählten müssen sich bei der nächsten Wahl verantworten. Wer enttäuscht, wird abgewählt.</li>
                            <li><strong>Friedlicher Machtwechsel:</strong> Regierungen wechseln durch Stimmzettel, nicht durch Gewalt.</li>
                            <li><strong>Beteiligung:</strong> Jede und jeder Wahlberechtigte kann mitbestimmen, in welche Richtung sich das Land entwickelt.</li>
                        </ul>
                        <strong class="text-rose-900 block text-sm mt-3">2. Demokratie und Diktatur im Vergleich</strong>
                        <p>In einer Diktatur gibt es keine echten Wahlen: Oppositionsparteien sind verboten, Ergebnisse stehen vorher fest, und Kritiker werden verfolgt. Die Macht wird nicht kontrolliert. In der Demokratie dagegen gibt es echte Auswahl, freie Medien und regelmäßige Wahlen.</p>
                        <strong class="text-rose-900 block text-sm mt-3">3. Warum wählen gehen?</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>Wer nicht wählt, überlässt die Entscheidung anderen.</li>
                            <li>Je weniger Menschen wählen, desto größer wird der Einfluss kleiner, gut organisierter Gruppen.</li>
                            <li>Eine hohe Wahlbeteiligung stärkt das Vertrauen in die Gewählten.</li>
                        </ul>
                        <strong class="text-rose-900 block text-sm mt-3">4. Wählen in Hamburg</strong>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Wahl</th><th class="py-1 pr-2">Was wird gewählt?</th><th class="py-1">Wahlalter</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Bürgerschaftswahl</td><td class="pr-2">Das Hamburger Landesparlament (mindestens 121 Abgeordnete), alle 5 Jahre</td><td>ab 16</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Bezirksversammlungswahl</td><td class="pr-2">Die Versammlungen der 7 Bezirke (Altona, Bergedorf, Eimsbüttel, Hamburg-Mitte, Hamburg-Nord, Harburg, Wandsbek)</td><td>ab 16</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Bundestagswahl</td><td class="pr-2">Das Parlament für ganz Deutschland</td><td>ab 18</td></tr>
                                    <tr><td class="py-1 pr-2 font-bold">Europawahl</td><td class="pr-2">Das Europäische Parlament</td><td>ab 16</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-rose-900 block text-sm mt-3">5. Zehn Stimmen bei der Bürgerschaftswahl</strong>
                        <p>Bei der Bürgerschaftswahl hat jede Wählerin und jeder Wähler <strong>zehn Stimmen</strong>: <strong>fünf</strong> für Kandidatinnen und Kandidaten im eigenen <strong>Wahlkreis</strong> (Hamburg hat 17 Wahlkreise) und <strong>fünf</strong> für die <strong>Landeslisten</strong> der Parteien. Die Stimmen dürfen beliebig verteilt werden:</p>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Kumulieren</strong> = mehrere Stimmen (bis zu fünf) auf eine Person oder Liste häufen.</li>
                            <li><strong>Panaschieren</strong> = die Stimmen auf verschiedene Parteien oder Personen verteilen.</li>
                        </ul>
                        <p>Wer mehr als fünf Kreuze auf einem Stimmzettel macht, dessen Stimmzettel ist ungültig. Wie viele Sitze eine Partei bekommt, hängt von ihrem Anteil an den Landesstimmen ab.</p>
                    </div>
                `,
                example: "<strong>Kumulieren und panaschieren mit fünf Landesstimmen:</strong> Mia gibt 3 Stimmen der Liste von Partei A, weil sie deren Ideen zum Klimaschutz gut findet. Die restlichen 2 Stimmen gibt sie der Liste von Partei B, weil ihr deren Schulpolitik gefällt. Zusammen: 5 Stimmen – gültig. Auf dem Wahlkreis-Stimmzettel vergibt sie ihre anderen 5 Stimmen an Personen, die sie aus ihrem Stadtteil kennt.<br><strong>Warum das wichtig ist:</strong> Mit zehn Stimmen kann sie sehr genau ausdrücken, wen sie im Parlament sehen möchte.",
                videos: [
                    { id: "XlpndDnol9U", title: "Warum ist WÄHLEN so wichtig? (Erklär's mir)", channel: "planet schule (ARD)" },
                    { id: "Fvp6jGInRqE", title: "#kurzerklärt: Warum wählen wichtig ist", channel: "tagesschau" }
                ],
                questions: [
                    { type: "Verstehen", q: "Was bedeutet „Macht auf Zeit“?", options: ["Gewählte regieren nur bis zur nächsten Wahl und können dann abgewählt werden", "Regierungen bleiben für immer im Amt", "Nur der älteste Abgeordnete hat Macht", "Die Macht wechselt jeden Monat"], correct: 0, exp: "Regelmäßige Wahlen begrenzen die Macht: Wer enttäuscht, kann abgewählt werden." },
                    { type: "Verstehen", q: "Was meint „Legitimation“ als Funktion von Wahlen?", options: ["Die Gewählten erhalten vom Volk die Erlaubnis zu regieren", "Jeder darf Gesetze selbst schreiben", "Die Regierung bestimmt, wer wählen darf", "Wahlen werden von Gerichten genehmigt"], correct: 0, exp: "Durch die Wahl sind die Abgeordneten vom Volk beauftragt – ihre Macht ist dadurch erlaubt (legitimiert)." },
                    { type: "Anwenden", q: "Wie viele Stimmen hat man bei der Hamburger Bürgerschaftswahl?", options: ["10 – fünf für den Wahlkreis und fünf für die Landeslisten", "2 – Erst- und Zweitstimme", "1", "5"], correct: 0, exp: "Hamburg hat ein besonderes Wahlrecht: 5 Wahlkreisstimmen und 5 Landesstimmen." },
                    { type: "Verstehen", q: "Was heißt „kumulieren“?", options: ["Mehrere Stimmen auf eine Person oder Liste häufen", "Stimmen auf verschiedene Parteien verteilen", "Nicht wählen gehen", "Den Stimmzettel ungültig machen"], correct: 0, exp: "Kumulieren = anhäufen. Panaschieren = auf verschiedene verteilen." },
                    { type: "Was passiert, wenn …?", q: "Jonas macht auf dem Landeslisten-Stimmzettel sieben Kreuze. Was passiert?", options: ["Der Stimmzettel ist ungültig – erlaubt sind höchstens fünf", "Die ersten fünf Kreuze zählen", "Alle sieben zählen", "Die Wahlhelfer streichen zwei Kreuze"], correct: 0, exp: "Pro Stimmzettel sind höchstens fünf Stimmen erlaubt. Mehr Kreuze machen ihn ungültig." },
                    { type: "Begründen", q: "Warum ist ein friedlicher Machtwechsel durch Wahlen so wichtig?", options: ["Weil Regierungen ohne Gewalt ersetzt werden können", "Weil dann immer dieselbe Partei regiert", "Weil so Wahlen überflüssig werden", "Weil die Opposition verboten wird"], correct: 0, exp: "In Diktaturen kann ein Wechsel oft nur durch Gewalt passieren. In der Demokratie entscheidet der Stimmzettel." },
                    { type: "Verstehen", q: "Was steht in Artikel 20 des Grundgesetzes?", options: ["„Alle Staatsgewalt geht vom Volke aus.“", "„Wahlen sind Pflicht.“", "„Nur Erwachsene über 21 dürfen wählen.“", "„Die Regierung ernennt das Parlament.“"], correct: 0, exp: "Das ist der Grundsatz der Volkssouveränität: Das Volk ist die Quelle aller Macht und übt sie unter anderem durch Wahlen aus." },
                    { type: "Transfer", q: "Was unterscheidet Wahlen in einer Diktatur von Wahlen in einer Demokratie?", options: ["In der Diktatur gibt es keine echte Auswahl, und das Ergebnis steht oft vorher fest", "In der Diktatur dürfen alle kandidieren", "In der Demokratie gibt es nur eine Partei", "Es gibt keinen Unterschied"], correct: 0, exp: "Ohne echte Auswahl und freie Opposition sind Wahlen nur Schein – sie erfüllen keine Kontrollfunktion." },
                    { type: "Anwenden", q: "Wie viele Bezirke hat Hamburg?", options: ["7", "12", "5", "17"], correct: 0, exp: "Altona, Bergedorf, Eimsbüttel, Hamburg-Mitte, Hamburg-Nord, Harburg und Wandsbek. (17 ist die Zahl der Wahlkreise!)" },
                    { type: "Begründen", q: "Warum schwächt eine niedrige Wahlbeteiligung die Demokratie?", options: ["Weil dann wenige Menschen für viele entscheiden und die Gewählten weniger Rückhalt haben", "Weil die Wahl dann wiederholt werden muss", "Weil Nichtwähler automatisch einer Partei zugerechnet werden", "Weil dann keine Abgeordneten gewählt werden"], correct: 0, exp: "Je weniger wählen, desto stärker entscheiden kleine Gruppen – und desto weniger Menschen fühlen sich vertreten." },
                    { type: "Verstehen", q: "Wie lange dauert eine Wahlperiode der Hamburger Bürgerschaft?", options: ["5 Jahre", "4 Jahre", "2 Jahre", "10 Jahre"], correct: 0, exp: "Die Bürgerschaft wird alle fünf Jahre gewählt (zuletzt 2025)." }
                ]
            },
            {
                id: 4,
                title: "Bürgerbeteiligung in Hamburg",
                subtitle: "Volksentscheid, Bürgerentscheid, Eingabe & mehr",
                icon: "fa-people-group",
                color: "from-rose-500 to-orange-500",
                badge: "Level 4",
                summary: "Hamburgerinnen und Hamburger können nicht nur wählen, sondern auch direkt über Gesetze abstimmen. Du lernst die Formen kennen und unterscheidest sie sicher.",
                simple: "Neben den Wahlen gibt es in Hamburg viele Wege, sich einzumischen. Man kann selbst ein Gesetz vorschlagen und alle darüber abstimmen lassen (Volksentscheid), im eigenen Bezirk abstimmen (Bürgerentscheid), sich mit einer Bitte an die Bürgerschaft wenden (Eingabe), demonstrieren oder in einer Bürgerinitiative mitmachen. Kinder und Jugendliche werden im Bezirk an Planungen beteiligt.",
                merke: "Repräsentative Demokratie = wir wählen Vertreter · direkte Demokratie = wir stimmen selbst ab. Volksgesetzgebung in 3 Stufen: Volksinitiative (10.000 Unterschriften) → Volksbegehren (5 % der Wahlberechtigten in 3 Wochen) → Volksentscheid (alle Wahlberechtigten stimmen ab). Im Bezirk: Bürgerbegehren → Bürgerentscheid. Eine Eingabe (Petition) darf jeder schreiben – egal wie alt.",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-rose-900 block text-sm">1. Die Formen im Überblick</strong>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Form</th><th class="py-1 pr-2">Wer?</th><th class="py-1 pr-2">Ebene</th><th class="py-1">Wirkung</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Wahlen</td><td class="pr-2">Wahlberechtigte (Hamburg: ab 16)</td><td class="pr-2">Bürgerschaft, Bezirke</td><td>bestimmen die Vertreter</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Volksinitiative → Volksbegehren → Volksentscheid</td><td class="pr-2">Wahlberechtigte</td><td class="pr-2">ganz Hamburg</td><td>Volksentscheid ist verbindlich wie ein Gesetz</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Bürgerschaftsreferendum</td><td class="pr-2">Bürgerschaft legt Frage vor (Zweidrittelmehrheit), alle stimmen ab</td><td class="pr-2">ganz Hamburg</td><td>verbindlich</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Bürgerbegehren → Bürgerentscheid</td><td class="pr-2">Wahlberechtigte im Bezirk</td><td class="pr-2">Bezirk</td><td>wirkt wie ein Beschluss der Bezirksversammlung</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Eingabe (Petition)</td><td class="pr-2">jeder Mensch, jedes Alter</td><td class="pr-2">Bürgerschaft (Eingabenausschuss)</td><td>wird geprüft und beantwortet, aber nicht verbindlich</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Demonstration</td><td class="pr-2">alle (Versammlungsfreiheit, Art. 8 GG)</td><td class="pr-2">überall</td><td>macht ein Anliegen öffentlich sichtbar</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Bürgerinitiative, Verein, Partei</td><td class="pr-2">alle Interessierten</td><td class="pr-2">überall</td><td>organisiert Druck und Ideen auf Dauer</td></tr>
                                    <tr><td class="py-1 pr-2 font-bold">Kinder- und Jugendbeteiligung</td><td class="pr-2">Kinder und Jugendliche</td><td class="pr-2">Bezirk</td><td>Bezirksämter müssen sie bei Planungen beteiligen, die sie betreffen (§ 33 Bezirksverwaltungsgesetz)</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-rose-900 block text-sm mt-3">2. Die Volksgesetzgebung in drei Stufen</strong>
                        <div data-pfig="stufen"></div>
                        <ol class="list-decimal pl-5 space-y-1">
                            <li><strong>Volksinitiative:</strong> Eine Gruppe schlägt ein Gesetz oder eine Frage vor und sammelt mindestens <strong>10.000 Unterschriften</strong> von Wahlberechtigten. Die Bürgerschaft befasst sich damit. Übernimmt sie das Anliegen, ist das Ziel erreicht.</li>
                            <li><strong>Volksbegehren:</strong> Lehnt die Bürgerschaft ab, können die Initiatoren das Volksbegehren beantragen: In <strong>drei Wochen</strong> müssen <strong>5 % der Wahlberechtigten</strong> (rund 66.000 Menschen) unterschreiben. Wieder kann die Bürgerschaft das Anliegen übernehmen.</li>
                            <li><strong>Volksentscheid:</strong> Alle Wahlberechtigten stimmen mit Ja oder Nein ab. Angenommen ist der Vorschlag, wenn die <strong>Mehrheit</strong> zustimmt <strong>und</strong> genug Menschen mit Ja stimmen (<strong>Quorum</strong>): Findet der Volksentscheid nicht am Tag einer Wahl statt, müssen mindestens <strong>ein Fünftel aller Wahlberechtigten</strong> (rund 263.000) mit Ja stimmen. Für eine Änderung der Verfassung gelten strengere Regeln (Zweidrittelmehrheit).</li>
                        </ol>
                        <strong class="text-rose-900 block text-sm mt-3">3. Beispiele aus Hamburg</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>2010 – Schulreform:</strong> Per Volksentscheid wurde die geplante sechsjährige Primarschule gestoppt.</li>
                            <li><strong>2013 – Energienetze:</strong> Die Mehrheit stimmte dafür, dass die Stadt die Strom-, Gas- und Fernwärmenetze zurückkauft.</li>
                            <li><strong>2015 – Olympia-Referendum:</strong> Die Bürgerschaft legte die Frage vor, ob sich Hamburg für Olympische Spiele bewerben soll. Eine knappe Mehrheit stimmte mit Nein.</li>
                            <li><strong>2025 – Zukunftsentscheid:</strong> Am 12. Oktober 2025 stimmte eine Mehrheit (rund 53 %) dafür, dass Hamburg schon <strong>2040</strong> statt 2045 klimaneutral werden muss – obwohl der Senat und fast alle Fraktionen dagegen waren. Das Quorum wurde erreicht, das Klimaschutzgesetz wurde geändert.</li>
                        </ul>
                        <strong class="text-rose-900 block text-sm mt-3">4. Im Bezirk und für alle</strong>
                        <p>Ein <strong>Bürgerbegehren</strong> braucht Unterschriften von einem kleinen Teil der Wahlberechtigten im Bezirk (gesammelt innerhalb von sechs Monaten). Danach folgt der <strong>Bürgerentscheid</strong>, an dem alle Wahlberechtigten des Bezirks teilnehmen. Eine <strong>Eingabe</strong> nach Art. 17 GG darf dagegen <em>jeder</em> schreiben – auch Kinder oder Menschen ohne deutschen Pass. Die Bürgerschaft muss sie prüfen und beantworten.</p>
                    </div>
                `,
                example: "<strong>Der Hamburger Zukunftsentscheid 2025 – Schritt für Schritt:</strong><br>1. Eine Initiative sammelte Unterschriften für eine Volksinitiative: Hamburg soll früher klimaneutral werden.<br>2. Die Bürgerschaft übernahm das Anliegen nicht. Im Volksbegehren unterschrieben genug Wahlberechtigte.<br>3. Am 12. Oktober 2025 kam es zum Volksentscheid: Rund 53 % stimmten mit Ja, das Quorum wurde erreicht.<br>4. Ergebnis: Das Klimaschutzgesetz wurde geändert – Ziel Klimaneutralität 2040 mit jährlichen Obergrenzen für den CO₂-Ausstoß.<br><strong>Daran siehst du:</strong> Ein Volksentscheid ist verbindlich – er kann sich auch gegen die Mehrheit im Parlament durchsetzen.",
                videos: [
                    { id: "SHAGhOwLXU0", title: "Bürgerentscheid und Volksentscheid einfach erklärt", channel: "Crowdspondent – Deine Reporterinnen" },
                    { id: "d4Zqs8cp4lY", title: "#kurzerklärt: Was spricht für und was gegen Volksabstimmungen?", channel: "tagesschau" }
                ],
                questions: [
                    { type: "Verstehen", q: "Wie viele Unterschriften braucht eine Volksinitiative in Hamburg?", options: ["mindestens 10.000", "mindestens 1.000", "5 % aller Wahlberechtigten", "die Hälfte aller Wahlberechtigten"], correct: 0, exp: "Für die Volksinitiative, die erste Stufe, sind 10.000 Unterschriften von Wahlberechtigten nötig." },
                    { type: "Verstehen", q: "In welcher Reihenfolge läuft die Volksgesetzgebung ab?", options: ["Volksinitiative → Volksbegehren → Volksentscheid", "Volksentscheid → Volksbegehren → Volksinitiative", "Volksbegehren → Volksinitiative → Volksentscheid", "Bürgerentscheid → Volksinitiative → Wahl"], correct: 0, exp: "Erst die Initiative (10.000), dann das Begehren (5 % in drei Wochen), dann die Abstimmung aller (Volksentscheid)." },
                    { type: "Anwenden", q: "Wer darf eine Eingabe (Petition) an die Hamburgische Bürgerschaft schicken?", options: ["Jeder Mensch, egal wie alt", "Nur Wahlberechtigte ab 16", "Nur Mitglieder einer Partei", "Nur Erwachsene mit deutschem Pass"], correct: 0, exp: "Das Petitionsrecht (Art. 17 GG) gilt für jeden – auch für Kinder und Menschen ohne deutschen Pass." },
                    { type: "Verstehen", q: "Was ist der Unterschied zwischen Volksentscheid und Bürgerentscheid?", options: ["Der Volksentscheid gilt für ganz Hamburg, der Bürgerentscheid für einen Bezirk", "Es gibt keinen Unterschied", "Beim Bürgerentscheid stimmt die Bürgerschaft ab", "Der Bürgerentscheid ist nur für Kinder"], correct: 0, exp: "Volksentscheid = Landesebene (ganz Hamburg). Bürgerentscheid = Bezirksebene." },
                    { type: "Was passiert, wenn …?", q: "Eine Volksinitiative hat 10.000 Unterschriften gesammelt, und die Bürgerschaft übernimmt ihr Anliegen. Was passiert?", options: ["Das Ziel ist erreicht – Volksbegehren und Volksentscheid sind nicht mehr nötig", "Trotzdem muss ein Volksentscheid stattfinden", "Die Initiative wird verboten", "Die Bürgerschaft wird aufgelöst"], correct: 0, exp: "Nach jeder Stufe kann die Bürgerschaft das Anliegen übernehmen. Dann entfallen die weiteren Schritte." },
                    { type: "Verstehen", q: "Was bedeutet „Quorum“ beim Volksentscheid?", options: ["Eine Mindestzahl an Ja-Stimmen, damit der Vorschlag gilt", "Die Zahl der Abgeordneten", "Die Frist für Unterschriften", "Ein anderes Wort für Wahlkabine"], correct: 0, exp: "Neben der Mehrheit muss ein Mindestanteil der Wahlberechtigten zustimmen – sonst gilt der Vorschlag trotz Mehrheit nicht." },
                    { type: "Anwenden", q: "Worum ging es beim Hamburger Zukunftsentscheid 2025?", options: ["Hamburg soll schon 2040 klimaneutral werden", "Hamburg soll sich für Olympia bewerben", "Die Primarschule soll eingeführt werden", "Das Wahlalter soll auf 14 sinken"], correct: 0, exp: "Am 12. Oktober 2025 stimmte eine Mehrheit dafür, das Ziel der Klimaneutralität von 2045 auf 2040 vorzuziehen." },
                    { type: "Verstehen", q: "Was ist ein Bürgerschaftsreferendum?", options: ["Die Bürgerschaft legt den Bürgern selbst eine Frage zur Abstimmung vor", "Eine Wahl der Bürgerschaft", "Eine Eingabe an den Senat", "Eine Demonstration vor dem Rathaus"], correct: 0, exp: "Beispiel: das Olympia-Referendum 2015. Die Bürgerschaft braucht dafür eine Zweidrittelmehrheit." },
                    { type: "Transfer", q: "Eine 13-Jährige will, dass in ihrem Stadtteil ein Skatepark gebaut wird. Was kann sie selbst tun?", options: ["Eine Eingabe schreiben und sich an der Kinder- und Jugendbeteiligung im Bezirk beteiligen", "Beim Volksentscheid abstimmen", "Bei der Bürgerschaftswahl kandidieren", "Nichts – Kinder dürfen sich nicht beteiligen"], correct: 0, exp: "Eingaben sind ohne Altersgrenze möglich, und die Bezirke müssen Kinder und Jugendliche bei Planungen beteiligen, die sie betreffen." },
                    { type: "Begründen", q: "Warum gibt es beim Volksentscheid ein Quorum?", options: ["Damit nicht eine kleine Minderheit über alle entscheidet", "Damit Volksentscheide nie erfolgreich sind", "Damit nur Erwachsene abstimmen", "Damit die Bürgerschaft mehr Sitze bekommt"], correct: 0, exp: "Das Quorum stellt sicher, dass ein Gesetz von genug Menschen getragen wird, auch wenn nur wenige abstimmen." },
                    { type: "Verstehen", q: "Wie viele Wahlberechtigte müssen beim Volksbegehren unterschreiben – und in welcher Zeit?", options: ["5 % der Wahlberechtigten in drei Wochen", "10.000 in einem Jahr", "Die Hälfte in einer Woche", "1 % in sechs Monaten"], correct: 0, exp: "Beim Volksbegehren sind es 5 % (ein Zwanzigstel) der Wahlberechtigten, gesammelt in 21 Tagen – in Hamburg rund 66.000 Menschen." }
                ]
            },
            {
                id: 5,
                title: "Mitwirkung beurteilen",
                subtitle: "Politische Mitwirkungsmöglichkeiten beurteilen & Meinung begründen",
                icon: "fa-scale-unbalanced",
                color: "from-orange-500 to-rose-500",
                badge: "Level 5",
                summary: "Welche Form der Beteiligung passt zu welchem Anliegen? Du lernst, mit Kriterien zu urteilen und deine Meinung überzeugend zu begründen.",
                simple: "Nicht jede Beteiligungsform ist für jedes Anliegen gleich gut. Eine Demonstration macht schnell Aufmerksamkeit, ist aber nicht verbindlich. Ein Volksentscheid ist verbindlich, braucht aber viel Zeit und viele Unterschriften. Beim Beurteilen prüfst du solche Vor- und Nachteile mit Kriterien – und begründest dann deine Meinung.",
                merke: "Kriterien zum Beurteilen: Wirksamkeit (Wie viel Einfluss?), Verbindlichkeit (Muss die Politik sich daran halten?), Aufwand (Zeit, Geld, Leute), Zugang (Wer darf mitmachen? Ab welchem Alter?), Reichweite (Wie viele erreicht es?). Ein Urteil = Behauptung + Begründung + Beispiel, Gegenargument abwägen, Fazit.",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-rose-900 block text-sm">1. Formen mit Kriterien vergleichen</strong>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Form</th><th class="py-1 pr-2">Stärken</th><th class="py-1">Schwächen</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Wahl</td><td class="pr-2">gleiche Stimme für alle, bestimmt das Parlament</td><td>nur alle paar Jahre, kein Einfluss auf einzelne Fragen</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Volksentscheid</td><td class="pr-2">verbindlich, Bürger entscheiden direkt</td><td>großer Aufwand, dauert lange, nur Ja oder Nein</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Eingabe</td><td class="pr-2">jeder darf, wenig Aufwand, muss beantwortet werden</td><td>nicht verbindlich</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Demonstration</td><td class="pr-2">schnell, sichtbar, Medienaufmerksamkeit</td><td>nicht verbindlich, Wirkung unsicher</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Bürgerinitiative / Verein</td><td class="pr-2">dauerhaft, viele Ideen, gemeinsam stärker</td><td>braucht Zeit und Engagement</td></tr>
                                    <tr><td class="py-1 pr-2 font-bold">Jugendbeteiligung im Bezirk</td><td class="pr-2">für Kinder und Jugendliche gemacht, direkte Gespräche</td><td>beratend, Entscheidung trifft der Bezirk</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-rose-900 block text-sm mt-3">2. Sachurteil und Werturteil</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Sachurteil (beurteilen):</strong> „Eine Demonstration ist <em>wirksam</em>, um Aufmerksamkeit zu erzeugen, aber <em>nicht verbindlich</em>.“ – geprüft mit Kriterien.</li>
                            <li><strong>Werturteil (bewerten, Stellung nehmen):</strong> „Ich finde es <em>gerecht</em>, dass Jugendliche ab 16 wählen dürfen, weil …“ – mit eigenen Wertmaßstäben.</li>
                        </ul>
                        <strong class="text-rose-900 block text-sm mt-3">3. So begründest du deine Meinung</strong>
                        <ol class="list-decimal pl-5 space-y-1">
                            <li><strong>Behauptung:</strong> Was ist deine Position?</li>
                            <li><strong>Begründung:</strong> Warum? („…, weil …“)</li>
                            <li><strong>Beispiel:</strong> Ein konkreter Fall macht dein Argument stark.</li>
                            <li><strong>Gegenargument:</strong> „Zwar …, aber …“ – zeigt, dass du beide Seiten kennst.</li>
                            <li><strong>Fazit:</strong> „Insgesamt halte ich … für …, weil …“</li>
                        </ol>
                        <strong class="text-rose-900 block text-sm mt-3">4. Typische Fehler</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>Nur eine Meinung ohne Begründung („Ich finde Demos gut.“).</li>
                            <li>Nur eine Seite betrachten.</li>
                            <li>Kein Beispiel – das Argument bleibt abstrakt.</li>
                            <li>Kein Fazit – das Urteil fehlt.</li>
                        </ul>
                    </div>
                `,
                example: "<strong>Aufgabe: „Beurteile, ob eine Eingabe für Jugendliche eine gute Möglichkeit ist, politisch mitzuwirken.“</strong><br><strong>Dafür:</strong> Jede und jeder darf eine Eingabe schreiben, auch mit 13. Der Aufwand ist gering, und die Bürgerschaft muss sie prüfen und beantworten. Beispiel: Eine Klasse bittet um eine sichere Ampel vor der Schule.<br><strong>Dagegen:</strong> Eine Eingabe ist nicht verbindlich – die Politik muss dem Wunsch nicht folgen.<br><strong>Fazit:</strong> Gemessen an Zugang und Aufwand halte ich die Eingabe für eine sehr gute Möglichkeit für Jugendliche, weil sie ohne Altersgrenze funktioniert. Für mehr Wirkung sollte man sie mit anderen Formen verbinden, zum Beispiel mit einem Bericht in der Lokalzeitung.",
                videos: [
                    { id: "7qzLLUIq05Y", title: "Funktion von Wahlen & Möglichkeiten zur Partizipation", channel: "Study History" },
                    { id: "ii-loGa7TMM", title: "Arbeitsaufträge verständlich gemacht – Der Operator Beurteilen", channel: "Fettes Phi" }
                ],
                questions: [
                    { type: "Verstehen", q: "Welches Kriterium fragt: „Muss sich die Politik an das Ergebnis halten?“", options: ["Verbindlichkeit", "Reichweite", "Aufwand", "Zugang"], correct: 0, exp: "Verbindlich ist z. B. ein Volksentscheid. Eine Eingabe oder Demonstration ist es nicht." },
                    { type: "Anwenden", q: "Welche Form ist verbindlich?", options: ["Volksentscheid", "Demonstration", "Eingabe", "Leserbrief"], correct: 0, exp: "Ein erfolgreicher Volksentscheid hat die Wirkung eines Gesetzes." },
                    { type: "Anwenden", q: "Welche Form ist für eine 13-Jährige ohne Altersgrenze möglich?", options: ["Eingabe an die Bürgerschaft", "Abstimmung beim Volksentscheid", "Bürgerschaftswahl", "Kandidatur für die Bezirksversammlung"], correct: 0, exp: "Eingaben haben keine Altersgrenze. Wählen und abstimmen darf man in Hamburg erst ab 16." },
                    { type: "Fehler finden", q: "Ben schreibt: „Demonstrationen sind gut.“ Warum bekommt er für ein Urteil kaum Punkte?", options: ["Begründung, Beispiel und Abwägung fehlen", "Weil Demonstrationen verboten sind", "Weil er die Meinung der Lehrkraft nicht trifft", "Weil der Satz zu lang ist"], correct: 0, exp: "Ein Urteil braucht Begründung („weil …“), ein Beispiel und idealerweise ein Gegenargument mit Fazit." },
                    { type: "Verstehen", q: "Was ist ein Werturteil?", options: ["Ein Urteil, das eigene Wertmaßstäbe wie Gerechtigkeit einbezieht", "Eine reine Aufzählung von Fakten", "Eine Zusammenfassung des Textes", "Ein Urteil ohne Begründung"], correct: 0, exp: "Werturteile (bewerten, Stellung nehmen) beziehen deine Werte ein – Sachurteile prüfen mit sachlichen Kriterien." },
                    { type: "Anwenden", q: "Was ist eine Schwäche des Volksentscheids?", options: ["Er braucht viel Zeit und Aufwand und erlaubt nur Ja oder Nein", "Er ist nicht verbindlich", "Jeder darf ohne Altersgrenze abstimmen", "Er erreicht nur wenige Menschen"], correct: 0, exp: "Unterschriften sammeln, Fristen, Kampagnen – das kostet viel Zeit. Komplizierte Fragen werden auf Ja oder Nein verkürzt." },
                    { type: "Begründen", q: "Warum sollte man beim Urteilen auch ein Gegenargument nennen?", options: ["Weil es zeigt, dass man beide Seiten abgewogen hat", "Weil man dann seine Meinung ändern muss", "Weil das Urteil dann kürzer wird", "Weil Gegenargumente immer stärker sind"], correct: 0, exp: "Wer Gegenargumente kennt und entkräftet, urteilt überzeugender – das ist typisch für AFB III." },
                    { type: "Transfer", q: "Eine Schule will schnell Aufmerksamkeit für fehlende Fahrradwege erzeugen. Welche Form passt dafür am besten?", options: ["Eine angemeldete Demonstration mit Presse", "Ein Volksentscheid", "Abwarten bis zur nächsten Wahl", "Ein Bürgerschaftsreferendum"], correct: 0, exp: "Für schnelle Aufmerksamkeit ist eine Demonstration wirksam. Für eine verbindliche Entscheidung bräuchte man andere Wege." },
                    { type: "Anwenden", q: "Welcher Satz ist ein gut aufgebautes Argument?", options: ["„Eingaben sind sinnvoll, weil jeder sie schreiben darf – zum Beispiel konnte eine Klasse so eine Ampel vor ihrer Schule erreichen.“", "„Eingaben sind sinnvoll.“", "„Eingaben gibt es in Hamburg.“", "„Ich mag Eingaben, Punkt.“"], correct: 0, exp: "Behauptung + Begründung (weil …) + Beispiel = vollständiges Argument." },
                    { type: "Begründen", q: "Warum ist die Wahl trotz ihrer Schwächen besonders wichtig?", options: ["Weil alle Wahlberechtigten gleich viel Einfluss haben und das Parlament bestimmen", "Weil man jede Woche wählen kann", "Weil man über jede einzelne Frage abstimmt", "Weil nur Experten wählen dürfen"], correct: 0, exp: "Wahlen sind die Grundlage der repräsentativen Demokratie – mit gleicher Stimme für alle." },
                    { type: "Verstehen", q: "Wie beginnt ein gutes Fazit?", options: ["„Insgesamt halte ich … für …, weil …“", "„Es gibt viele Formen.“", "„Ich weiß es nicht.“", "„Das Thema ist schwierig.“"], correct: 0, exp: "Das Fazit fasst dein begründetes Urteil zusammen – mit klarer Position und Begründung." }
                ]
            },
            {
                id: 6,
                title: "Mitbestimmung in der Schule",
                subtitle: "Klassensprecher, Schülerrat, Schulkonferenz & Co. (Hamburgisches Schulgesetz)",
                icon: "fa-school-flag",
                color: "from-pink-500 to-fuchsia-600",
                badge: "Level 6",
                summary: "Schülerinnen und Schüler haben in Hamburg gesetzlich festgelegte Mitspracherechte. Du lernst die Gremien kennen und weißt, wer wo mitentscheidet.",
                simple: "Auch in der Schule gibt es eine kleine Demokratie: Jede Klasse wählt Klassensprecher. Alle Klassensprecher zusammen bilden den Schülerrat. Der Schülerrat wählt die Schulsprecher und schickt Vertreter in die Schulkonferenz, wo Lehrkräfte, Eltern und Schüler gemeinsam wichtige Dinge entscheiden.",
                merke: "Klasse → Klassensprecher (§ 63) → Schülerrat aus allen Klassensprechern (§ 64) → Schulsprecher (§ 65) und Vertreter in Schulkonferenz und Kreisschülerrat (§ 67) → SchülerInnenkammer für ganz Hamburg. Die Schulkonferenz ist das wichtigste Gremium der Schule: Lehrkräfte, Eltern und Schüler beraten und entscheiden dort gemeinsam.",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <p>Die Mitwirkung der Schülerinnen und Schüler ist im <strong>Hamburgischen Schulgesetz</strong> geregelt (5. Abschnitt, §§ 63–67).</p>
                        <div data-pfig="gremien"></div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Gremium</th><th class="py-1 pr-2">Wer gehört dazu?</th><th class="py-1">Aufgaben</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Klassensprecher (§ 63)</td><td class="pr-2">von der Klasse gewählt</td><td>vertritt die Klasse gegenüber Lehrkräften, bringt Anliegen in den Schülerrat, vermittelt bei Konflikten</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Schülerrat (§ 64)</td><td class="pr-2">alle Klassensprecher, die Schulsprecher und die Vertreter im Kreisschülerrat</td><td>vertritt die Interessen aller Schüler gegenüber Schule und Behörde, wählt die Vertreter für die Schulkonferenz und den Kreisschülerrat</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Schulsprecher (§ 65)</td><td class="pr-2">gewählt</td><td>vertritt die Schüler nach den Beschlüssen des Schülerrats gegenüber Schulleitung, Lehrerkonferenz, Elternrat und Schulkonferenz</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Vollversammlung (§ 66)</td><td class="pr-2">alle Schüler einer Schule oder Stufe</td><td>informiert und berät über wichtige Fragen</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Schulkonferenz</td><td class="pr-2">Vertreter von Lehrkräften, Eltern und Schülern sowie die Schulleitung</td><td>wichtigstes Gremium der Schule: berät und entscheidet über wichtige Schulangelegenheiten, z. B. Regeln des Zusammenlebens</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Kreisschülerrat (§ 67)</td><td class="pr-2">Vertreter der Schülerräte einer Region</td><td>Austausch und Interessenvertretung über die eigene Schule hinaus</td></tr>
                                    <tr><td class="py-1 pr-2 font-bold">SchülerInnenkammer Hamburg</td><td class="pr-2">gewählte Schülervertreter aus ganz Hamburg</td><td>vertritt alle Hamburger Schüler gegenüber der Schulbehörde</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-rose-900 block text-sm mt-3">Stufen der Beteiligung</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Information:</strong> Ihr werdet informiert (z. B. über neue Regeln).</li>
                            <li><strong>Anhörung/Mitsprache:</strong> Eure Meinung wird gehört, bevor entschieden wird.</li>
                            <li><strong>Mitentscheidung:</strong> Ihr stimmt mit ab (z. B. in der Schulkonferenz).</li>
                            <li><strong>Selbstbestimmung:</strong> Ihr entscheidet allein (z. B. Klassenfahrtsideen im Klassenrat vorschlagen, Aktionen des Schülerrats planen).</li>
                        </ul>
                        <strong class="text-rose-900 block text-sm mt-3">Grenzen der Mitbestimmung</strong>
                        <p>Noten vergeben die Lehrkräfte, die Unterrichtsinhalte legt der Bildungsplan fest. Hier können Schüler zwar Fragen stellen und Feedback geben, aber nicht mitentscheiden.</p>
                        <strong class="text-rose-900 block text-sm mt-3">Wichtige Personen</strong>
                        <p>Eine <strong>Vertrauenslehrkraft</strong> unterstützt die Schülervertretung und hilft bei Problemen. Die <strong>Schulleitung</strong> ist Ansprechpartner für Anliegen, die die ganze Schule betreffen.</p>
                    </div>
                `,
                example: "<strong>Wunsch: ein Wasserspender in der Pausenhalle.</strong><br>1. Im <strong>Klassenrat</strong> sammelt die 8b den Vorschlag und stimmt ab.<br>2. Die <strong>Klassensprecherin</strong> bringt ihn in den <strong>Schülerrat</strong>, wo auch andere Klassen zustimmen.<br>3. Der Schülerrat beschließt, dass die <strong>Schulsprecher</strong> mit der <strong>Schulleitung</strong> sprechen.<br>4. Weil es um Geld und das ganze Schulgebäude geht, kommt das Thema in die <strong>Schulkonferenz</strong>, wo Schüler, Eltern und Lehrkräfte gemeinsam entscheiden.<br>So läuft der Weg von der Klasse bis zur Entscheidung.",
                videos: [
                    { id: "baQwNRkf2vE", title: "Was macht eigentlich der Klassensprecher?", channel: "Comenius-Schule Mönchengladbach" },
                    { id: "gKBIJj6RGcU", title: "Wer wird Klassensprecher? – Erklärvideo zur Klassensprecherwahl", channel: "SMVler" }
                ],
                questions: [
                    { type: "Verstehen", q: "Wer bildet den Schülerrat einer Schule?", options: ["Die Klassensprecher zusammen mit den Schulsprechern und den Vertretern im Kreisschülerrat", "Alle Lehrkräfte", "Die Eltern der Klassensprecher", "Nur die Schulleitung"], correct: 0, exp: "So steht es in § 64 des Hamburgischen Schulgesetzes." },
                    { type: "Verstehen", q: "Wer sitzt in der Schulkonferenz?", options: ["Vertreter von Lehrkräften, Eltern und Schülern sowie die Schulleitung", "Nur Schüler", "Nur Lehrkräfte", "Vertreter der Bürgerschaft"], correct: 0, exp: "In der Schulkonferenz arbeiten alle Gruppen der Schule zusammen – deshalb ist sie das wichtigste Gremium." },
                    { type: "Anwenden", q: "Wer vertritt die Schüler gegenüber der Schulleitung nach den Beschlüssen des Schülerrats?", options: ["Die Schulsprecher", "Die Klassenlehrerin", "Der Elternrat", "Die SchülerInnenkammer"], correct: 0, exp: "Nach § 65 vertreten die Schulsprecher die Schüler im Rahmen der Beschlüsse des Schülerrats." },
                    { type: "Verstehen", q: "Was macht die SchülerInnenkammer Hamburg?", options: ["Sie vertritt die Schüler aller Hamburger Schulen gegenüber der Schulbehörde", "Sie vergibt die Noten", "Sie wählt den Bürgermeister", "Sie organisiert Klassenfahrten"], correct: 0, exp: "Sie ist die höchste Ebene der Schülervertretung – für ganz Hamburg." },
                    { type: "Anwenden", q: "Worüber können Schüler NICHT mitentscheiden?", options: ["Über ihre Noten", "Über Vorschläge im Klassenrat", "Über Aktionen des Schülerrats", "Über Anträge in der Schulkonferenz"], correct: 0, exp: "Noten vergeben die Lehrkräfte. Feedback geben ist aber möglich." },
                    { type: "Verstehen", q: "Wo ist die Mitwirkung der Schüler in Hamburg geregelt?", options: ["Im Hamburgischen Schulgesetz", "Im Grundgesetz Artikel 38", "In der Straßenverkehrsordnung", "Gar nicht"], correct: 0, exp: "Der 5. Abschnitt des Schulgesetzes (§§ 63–67) regelt Klassensprecher, Schülerrat, Schulsprecher, Vollversammlung und Kreisschülerrat." },
                    { type: "Transfer", q: "Die 8a möchte, dass die Pausen-Regeln geändert werden. Was ist der passende Weg?", options: ["Klassenrat → Klassensprecher → Schülerrat → Antrag in der Schulkonferenz", "Direkt eine Demonstration im Rathaus", "Abwarten bis zur Bürgerschaftswahl", "Einen Volksentscheid starten"], correct: 0, exp: "Schulregeln werden in der Schule geändert – über die Gremien der Schülervertretung bis zur Schulkonferenz." },
                    { type: "Verstehen", q: "Was ist eine Aufgabe des Klassensprechers?", options: ["Die Klasse vertreten und ihre Anliegen weitergeben", "Noten vergeben", "Den Stundenplan schreiben", "Die Klasse bestrafen"], correct: 0, exp: "Klassensprecher sind Sprachrohr der Klasse, z. B. gegenüber Lehrkräften und im Schülerrat." },
                    { type: "Begründen", q: "Warum sitzen in der Schulkonferenz Lehrkräfte, Eltern UND Schüler?", options: ["Weil Entscheidungen alle betreffen und so verschiedene Sichtweisen einfließen", "Weil Schüler sonst nichts zu tun hätten", "Weil die Eltern die Noten festlegen", "Weil das Grundgesetz es so vorschreibt"], correct: 0, exp: "Wer betroffen ist, soll mitreden – das ist ein demokratisches Prinzip." },
                    { type: "Anwenden", q: "Welche Stufe der Beteiligung ist es, wenn Schüler in der Schulkonferenz mit abstimmen?", options: ["Mitentscheidung", "Information", "Anhörung", "Gar keine Beteiligung"], correct: 0, exp: "Wer mit abstimmt, entscheidet mit – die stärkste Form neben der Selbstbestimmung." },
                    { type: "Verstehen", q: "Was ist eine Vertrauenslehrkraft?", options: ["Eine Lehrkraft, die die Schülervertretung unterstützt und bei Problemen hilft", "Die Schulleiterin", "Eine Elternvertreterin", "Ein Mitglied der Bürgerschaft"], correct: 0, exp: "Die Vertrauenslehrkraft berät die Schülervertretung und ist Ansprechpartnerin bei Sorgen." }
                ]
            },
            {
                id: 7,
                title: "Demokratie im Schulalltag",
                subtitle: "Klassenrat, Abstimmungen, Regeln & Minderheitenschutz",
                icon: "fa-handshake",
                color: "from-fuchsia-500 to-rose-500",
                badge: "Level 7",
                summary: "Demokratie ist mehr als Wählen: Du erkennst demokratische Prinzipien im Schulalltag und erläuterst sie an Beispielen.",
                simple: "Demokratie passiert jeden Tag in der Schule: wenn die Klasse über das Ziel der Klassenfahrt abstimmt, wenn ihr gemeinsam Regeln festlegt, wenn alle ihre Meinung sagen dürfen und wenn ein Streit fair gelöst wird. Dabei gilt: Die Mehrheit entscheidet – aber die Minderheit wird nicht übergangen.",
                merke: "Demokratische Prinzipien im Alltag: Mitbestimmung (abstimmen), Gleichheit (jede Stimme zählt gleich), Meinungsfreiheit (jeder darf sprechen), Mehrheitsprinzip mit Minderheitenschutz, Regeln gelten für alle, Verantwortung übernehmen. Der Klassenrat ist „Demokratie im Kleinen“.",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-rose-900 block text-sm">1. Demokratische Prinzipien – und wo sie in der Schule vorkommen</strong>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Prinzip</th><th class="py-1">Beispiel im Schulalltag</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Wahlen</td><td>Klassensprecherwahl – geheim und mit gleicher Stimme</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Mitbestimmung</td><td>Abstimmung über das Klassenfahrtsziel oder das Thema des Projekttags</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Meinungsfreiheit</td><td>Jeder darf im Klassenrat seine Meinung sagen; die Schülerzeitung berichtet kritisch</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Mehrheitsprinzip</td><td>Was die Mehrheit beschließt, gilt für alle</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Minderheitenschutz</td><td>Wer nicht mitfahren kann, bekommt eine Alternative; niemand wird ausgelacht</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Regeln für alle (Rechtsstaat)</td><td>Klassenregeln gelten für jede und jeden, auch für die Klassensprecher</td></tr>
                                    <tr><td class="py-1 pr-2 font-bold">Faire Konfliktlösung</td><td>Streitschlichtung statt Gewalt; beide Seiten werden angehört</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-rose-900 block text-sm mt-3">2. Der Klassenrat – Demokratie im Kleinen</strong>
                        <ol class="list-decimal pl-5 space-y-1">
                            <li>Anliegen werden vorher gesammelt (z. B. in einer Anliegenbox).</li>
                            <li>Feste Rollen: Leitung, Protokoll, Zeitwächter – sie wechseln regelmäßig.</li>
                            <li>Jedes Anliegen wird besprochen, alle dürfen ihre Meinung sagen.</li>
                            <li>Lösungen werden gesammelt und abgestimmt; das Ergebnis kommt ins Protokoll.</li>
                            <li>Beim nächsten Mal wird geprüft, ob es geklappt hat.</li>
                        </ol>
                        <strong class="text-rose-900 block text-sm mt-3">3. Abstimmen – aber wie?</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Offen</strong> (Handzeichen) geht schnell, kann aber Druck erzeugen.</li>
                            <li><strong>Geheim</strong> (Zettel) schützt vor Druck – wichtig bei Wahlen von Personen.</li>
                            <li><strong>Einfache Mehrheit:</strong> die meisten Stimmen. <strong>Absolute Mehrheit:</strong> mehr als die Hälfte aller Stimmen.</li>
                        </ul>
                        <strong class="text-rose-900 block text-sm mt-3">4. Grenzen</strong>
                        <p>Nicht alles kann die Klasse demokratisch entscheiden: Gesetze, Sicherheitsregeln und die Notengebung stehen nicht zur Abstimmung. Auch eine Mehrheit darf niemanden ausgrenzen oder Grundrechte verletzen.</p>
                    </div>
                `,
                example: "<strong>Abstimmung über die Klassenfahrt:</strong> 17 von 26 Schülern wollen an die Ostsee, 9 lieber nach Berlin. Die Mehrheit entscheidet: Es geht an die Ostsee (Mehrheitsprinzip). Zwei Schüler können sich die Fahrt nicht leisten – die Klasse beantragt Unterstützung aus dem Schulfonds, damit niemand ausgeschlossen wird (Minderheitenschutz). Die Berlin-Fans planen einen Programmpunkt, der ihnen besonders gefällt. So wird die Entscheidung von allen getragen.",
                videos: [
                    { id: "KINkD69rlkc", title: "Für Kinder erklärt: Was ist eine Demokratie?", channel: "Dein SPIEGEL" },
                    { id: "Ldyy18X8wTQ", title: "Klassensprecherwahl – So kannst du die Schule mitgestalten", channel: "lernfoerderung" }
                ],
                questions: [
                    { type: "Anwenden", q: "Die Klasse stimmt per Handzeichen über das Ziel der Klassenfahrt ab. Welches Prinzip zeigt sich?", options: ["Mitbestimmung nach dem Mehrheitsprinzip", "Gewaltenteilung", "Wahlpflicht", "Pressefreiheit"], correct: 0, exp: "Alle stimmen ab, die Mehrheit entscheidet – ein Grundprinzip der Demokratie." },
                    { type: "Verstehen", q: "Was bedeutet Minderheitenschutz?", options: ["Auch wer überstimmt wurde, behält seine Rechte und wird nicht ausgegrenzt", "Die Minderheit entscheidet immer", "Die Minderheit darf nicht abstimmen", "Minderheiten müssen schweigen"], correct: 0, exp: "Die Mehrheit entscheidet, aber sie darf die Minderheit nicht übergehen oder benachteiligen." },
                    { type: "Anwenden", q: "Warum sollte die Klassensprecherwahl geheim sein?", options: ["Damit niemand unter Druck gesetzt wird und frei wählen kann", "Damit es schneller geht", "Weil die Lehrkraft das Ergebnis nicht wissen darf", "Weil sonst keiner kandidiert"], correct: 0, exp: "Wie bei echten Wahlen schützt das Wahlgeheimnis vor Druck und Streit." },
                    { type: "Verstehen", q: "Was ist der Klassenrat?", options: ["Eine regelmäßige Versammlung, in der die Klasse ihre Anliegen bespricht und gemeinsam entscheidet", "Eine Konferenz der Lehrkräfte", "Der Elternabend", "Ein anderes Wort für Schülerrat"], correct: 0, exp: "Im Klassenrat besprechen Schüler mit festen Rollen Probleme und Vorschläge und stimmen ab." },
                    { type: "Anwenden", q: "Welche Rolle gibt es typischerweise im Klassenrat?", options: ["Zeitwächter", "Richter", "Bürgermeister", "Schulleiter"], correct: 0, exp: "Leitung, Protokoll und Zeitwächter sind typische Rollen. Sie wechseln, damit alle Verantwortung übernehmen." },
                    { type: "Verstehen", q: "Was ist eine absolute Mehrheit?", options: ["Mehr als die Hälfte aller Stimmen", "Die meisten Stimmen, egal wie viele", "Alle Stimmen", "Genau ein Drittel"], correct: 0, exp: "Bei 26 Stimmen braucht man für die absolute Mehrheit mindestens 14 Stimmen." },
                    { type: "Transfer", q: "Die Schülerzeitung kritisiert das Kantinenessen. Welches demokratische Recht wird genutzt?", options: ["Meinungs- und Pressefreiheit", "Wahlrecht", "Petitionsrecht", "Versammlungsfreiheit"], correct: 0, exp: "Eine Zeitung darf berichten und kritisieren – das ist Meinungs- und Pressefreiheit." },
                    { type: "Fehler finden", q: "„Die Mehrheit der Klasse beschließt, dass Tim nicht mehr mitspielen darf.“ Was ist falsch daran?", options: ["Auch eine Mehrheit darf niemanden ausgrenzen – das verletzt den Minderheitenschutz", "Nichts, die Mehrheit hat entschieden", "Es hätte geheim abgestimmt werden müssen", "Nur die Lehrkraft darf so etwas beschließen"], correct: 0, exp: "Demokratie heißt nicht, dass die Mehrheit alles darf. Rechte und Würde jedes Einzelnen bleiben geschützt." },
                    { type: "Begründen", q: "Warum ist Streitschlichtung ein Beispiel für Demokratie im Schulalltag?", options: ["Weil Konflikte friedlich und nach Regeln gelöst werden und beide Seiten zu Wort kommen", "Weil der Stärkere gewinnt", "Weil die Lehrkraft allein entscheidet", "Weil dabei gewählt wird"], correct: 0, exp: "Faire Verfahren statt Gewalt – das ist ein Kern demokratischen Zusammenlebens." },
                    { type: "Anwenden", q: "Worüber kann die Klasse NICHT einfach demokratisch abstimmen?", options: ["Darüber, Sicherheitsregeln im Chemieraum abzuschaffen", "Über das Ziel des Wandertags", "Über das Thema der Projektwoche", "Über die Sitzordnung, wenn die Lehrkraft es erlaubt"], correct: 0, exp: "Gesetze und Sicherheitsregeln stehen nicht zur Abstimmung – Demokratie hat Grenzen, die alle schützen." },
                    { type: "Verstehen", q: "Was heißt „Regeln gelten für alle“?", options: ["Auch Klassensprecher und Lehrkräfte müssen sich an vereinbarte Regeln halten", "Nur neue Schüler müssen Regeln beachten", "Regeln gelten nur, wenn man zustimmt", "Wer gewählt ist, steht über den Regeln"], correct: 0, exp: "Das ist der Gedanke des Rechtsstaats: Niemand steht über den Regeln." }
                ]
            },
            {
                id: 8,
                title: "Schaubilder & Fallbeispiele",
                subtitle: "Diagramme auswerten und Fälle analysieren",
                icon: "fa-chart-pie",
                color: "from-rose-500 to-red-600",
                badge: "Level 8",
                summary: "Mit einer festen Methode wertest du jedes Schaubild sicher aus – und analysierst Fallbeispiele zur politischen Beteiligung Schritt für Schritt.",
                simple: "Ein Schaubild zeigt Zahlen als Bild, zum Beispiel als Säulen oder Torte. Du gehst immer gleich vor: Erst sagst du, worum es geht und woher die Daten stammen. Dann beschreibst du die wichtigsten Zahlen. Danach erklärst du, was das Schaubild aussagt – und zum Schluss prüfst du kritisch, was es nicht zeigt.",
                merke: "Schaubild in 4 Schritten: 1. Einordnen (Thema, Quelle, Jahr, Darstellungsform, Einheit) · 2. Beschreiben (wichtige Werte, Höchst- und Tiefstwert, Entwicklung) · 3. Erklären (Kernaussage, Ursachen, Zusammenhänge) · 4. Beurteilen (Aussagekraft, fehlende Infos, Quelle). Prozent ist nicht gleich Personen!",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-rose-900 block text-sm">1. Darstellungsformen</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Säulen-/Balkendiagramm:</strong> Werte vergleichen (z. B. Beteiligung in verschiedenen Altersgruppen).</li>
                            <li><strong>Kreisdiagramm:</strong> Anteile an einem Ganzen (alle Teile zusammen = 100 %).</li>
                            <li><strong>Liniendiagramm:</strong> Entwicklungen über die Zeit (z. B. Wahlbeteiligung seit 2000).</li>
                            <li><strong>Tabelle:</strong> genaue Zahlen nebeneinander.</li>
                        </ul>
                        <strong class="text-rose-900 block text-sm mt-3">2. Die Methode an einem Beispiel</strong>
                        <div data-pfig="schaubild"></div>
                        <ol class="list-decimal pl-5 space-y-1">
                            <li><strong>Einordnen:</strong> „Das Säulendiagramm zeigt eine Umfrage aus der Klasse 8b (2026) mit 25 Befragten zu der Frage, welche Beteiligungsform sie nutzen würden. Angegeben ist die Anzahl der Nennungen (Mehrfachnennungen möglich).“</li>
                            <li><strong>Beschreiben:</strong> „Am häufigsten wurde die Online-Petition genannt (18), am seltensten die Mitarbeit in einer Partei (3). Wählen ab 16 nannten 15 Befragte.“</li>
                            <li><strong>Erklären:</strong> „Die Befragten bevorzugen Formen mit wenig Aufwand, die man schnell nutzen kann. Langfristiges Engagement wie in einer Partei ist weniger beliebt.“</li>
                            <li><strong>Beurteilen:</strong> „Die Umfrage ist nicht repräsentativ: nur eine Klasse, nur 25 Personen. Außerdem sagt sie nur, was die Befragten nutzen <em>würden</em>, nicht was sie tatsächlich tun.“</li>
                        </ol>
                        <strong class="text-rose-900 block text-sm mt-3">3. Formulierungshilfen</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>„Das Schaubild mit dem Titel … stammt von … aus dem Jahr …“</li>
                            <li>„Den höchsten Wert erreicht … mit …“ · „Im Vergleich zu … ist … deutlich höher.“</li>
                            <li>„Insgesamt zeigt das Schaubild, dass …“</li>
                            <li>„Unklar bleibt …“ · „Die Daten sind nicht repräsentativ, weil …“</li>
                        </ul>
                        <strong class="text-rose-900 block text-sm mt-3">4. Typische Fallen</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li><strong>Prozent oder Anzahl?</strong> 50 % von 20 sind 10 Personen – von 2.000 sind es 1.000.</li>
                            <li><strong>Achse nicht bei 0:</strong> Kleine Unterschiede sehen dann riesig aus.</li>
                            <li><strong>Quelle fehlt oder ist parteiisch:</strong> Die Aussagekraft sinkt.</li>
                        </ul>
                        <strong class="text-rose-900 block text-sm mt-3">5. Fallbeispiele analysieren</strong>
                        <ol class="list-decimal pl-5 space-y-1">
                            <li><strong>Worum geht es?</strong> Problem in einem Satz.</li>
                            <li><strong>Wer ist beteiligt?</strong> Personen, Gruppen, Behörden – und ihre <strong>Interessen</strong>.</li>
                            <li><strong>Welche Mitwirkungsform wird genutzt oder passt?</strong> (Eingabe, Bürgerbegehren, Demonstration …)</li>
                            <li><strong>Welche Lösungen gibt es?</strong> Vor- und Nachteile.</li>
                            <li><strong>Beurteilen:</strong> Was ist die beste Lösung – und warum?</li>
                        </ol>
                    </div>
                `,
                example: "<strong>Fallbeispiel:</strong> Im Bezirk soll ein Bolzplatz einem Parkhaus weichen. Jugendliche aus dem Stadtteil sind dagegen.<br><strong>Worum geht es?</strong> Konflikt zwischen Freizeitfläche und Parkplätzen.<br><strong>Beteiligte & Interessen:</strong> Jugendliche (Ort zum Spielen), Anwohner mit Auto (Parkplätze), Bezirksamt (Planung), Bezirksversammlung (Entscheidung).<br><strong>Mitwirkung:</strong> Die Jugendlichen nutzen die Kinder- und Jugendbeteiligung des Bezirks, schreiben eine Eingabe und sammeln Unterschriften. Erwachsene Unterstützer könnten ein Bürgerbegehren starten.<br><strong>Urteil:</strong> Die Beteiligung ist sinnvoll, weil der Bezirk Jugendliche bei Planungen beteiligen muss, die sie betreffen – ein Kompromiss wäre ein kleinerer Bolzplatz neben dem Parkhaus.",
                videos: [
                    { id: "9noQqyctxP4", title: "Schaubilder/Diagramme auswerten", channel: "Ivi-Education" },
                    { id: "a7jcI4Vmik4", title: "Schaubilder beschreiben & auswerten – Aufbau, Vorgehensweise & Beispiel", channel: "Die Merkhilfe" }
                ],
                questions: [
                    { type: "Verstehen", q: "Was gehört in den ersten Schritt einer Schaubildanalyse?", options: ["Thema, Quelle, Jahr, Darstellungsform und Einheit nennen", "Die eigene Meinung zum Thema", "Nur den höchsten Wert", "Eine Lösung für das Problem"], correct: 0, exp: "Zuerst ordnest du das Schaubild ein – erst danach beschreibst du die Zahlen." },
                    { type: "Anwenden", q: "Welche Darstellungsform eignet sich, um Anteile an einem Ganzen zu zeigen?", options: ["Kreisdiagramm", "Liniendiagramm", "Tabelle mit Jahreszahlen", "Landkarte"], correct: 0, exp: "Im Kreisdiagramm ergeben alle Teile zusammen 100 %." },
                    { type: "Anwenden", q: "In einer Umfrage mit 25 Befragten wählen 40 % „Online-Petition“. Wie viele Personen sind das?", options: ["10", "40", "25", "4"], correct: 0, exp: "40 % von 25 = 0,4 · 25 = 10 Personen. Prozent ist nicht gleich Personen!" },
                    { type: "Verstehen", q: "Wann ist eine Umfrage nicht repräsentativ?", options: ["Wenn nur wenige oder sehr ähnliche Menschen befragt wurden", "Wenn sie in einem Diagramm dargestellt wird", "Wenn sie eine Quelle hat", "Wenn sie in Prozent angegeben ist"], correct: 0, exp: "Eine Klasse mit 25 Schülern steht nicht für alle Jugendlichen in Hamburg." },
                    { type: "Fehler finden", q: "Die y-Achse eines Diagramms beginnt bei 45 statt bei 0. Was ist das Problem?", options: ["Kleine Unterschiede sehen viel größer aus, als sie sind", "Die Zahlen sind dann falsch", "Das Diagramm ist dann ein Kreisdiagramm", "Es gibt kein Problem"], correct: 0, exp: "Abgeschnittene Achsen übertreiben Unterschiede – darauf solltest du im 4. Schritt hinweisen." },
                    { type: "Anwenden", q: "Welche Darstellungsform zeigt am besten eine Entwicklung über mehrere Jahre?", options: ["Liniendiagramm", "Kreisdiagramm", "Foto", "Karikatur"], correct: 0, exp: "Die Linie zeigt, wie sich Werte über die Zeit verändern." },
                    { type: "Verstehen", q: "Was gehört zum Schritt „Beurteilen“ bei einem Schaubild?", options: ["Prüfen, wie aussagekräftig es ist und was es nicht zeigt", "Alle Zahlen abschreiben", "Das Schaubild neu zeichnen", "Nur den Titel nennen"], correct: 0, exp: "Kritische Fragen: Ist die Quelle seriös? Wie viele wurden befragt? Was fehlt?" },
                    { type: "Anwenden", q: "Was fragst du bei einem Fallbeispiel zuerst?", options: ["Worum geht es – was ist das Problem?", "Welche Partei ist die beste?", "Wie alt sind die Beteiligten genau?", "Welche Farbe hat das Rathaus?"], correct: 0, exp: "Erst das Problem klären, dann Beteiligte, Interessen, Mitwirkungsformen und Lösungen." },
                    { type: "Transfer", q: "Schaubild: Wahlbeteiligung der 16- bis 17-Jährigen 55 %, aller Wähler 68 %. Welche Aussage ist korrekt?", options: ["Die 16- bis 17-Jährigen haben sich seltener beteiligt als der Durchschnitt", "Die Jugendlichen haben häufiger gewählt", "Genau 55 Jugendliche haben gewählt", "Das Schaubild zeigt, welche Partei gewonnen hat"], correct: 0, exp: "55 % ist weniger als 68 %. Über Personenzahlen oder Parteien sagen die Prozentwerte nichts." },
                    { type: "Begründen", q: "Warum sollte man bei einem Fallbeispiel die Interessen aller Beteiligten herausarbeiten?", options: ["Weil man nur so faire Lösungen und Kompromisse finden kann", "Weil dann nur eine Seite recht hat", "Weil es die Aufgabe kürzer macht", "Weil Interessen keine Rolle spielen"], correct: 0, exp: "Politik heißt: unterschiedliche Interessen ausgleichen. Wer sie kennt, kann besser urteilen." },
                    { type: "Anwenden", q: "Wie formulierst du die Kernaussage eines Schaubilds?", options: ["„Insgesamt zeigt das Schaubild, dass …“", "„Ich finde das Schaubild schön.“", "„Das Schaubild hat Farben.“", "„Die Zahlen sind Zahlen.“"], correct: 0, exp: "Die Kernaussage fasst in einem Satz zusammen, was das Schaubild zeigt." }
                ]
            },
            {
                id: 9,
                title: "Texte für eine Leserschaft",
                subtitle: "Adressatengerecht schreiben: Leserbrief, Artikel, Brief, Rede",
                icon: "fa-pen-fancy",
                color: "from-red-500 to-rose-600",
                badge: "Level 9",
                summary: "Ob Schülerzeitung oder Bezirksamt: Du schreibst Texte, die zu ihren Leserinnen und Lesern passen – klar aufgebaut und mit überzeugenden Argumenten.",
                simple: "Ein guter Text passt zu den Menschen, die ihn lesen. Für die Schülerzeitung darfst du locker und lebendig schreiben. An das Bezirksamt schreibst du höflich, sachlich und mit „Sie“. Bevor du anfängst, klärst du drei Fragen: Wer liest den Text? Was will ich erreichen? Welche Textsorte passt?",
                merke: "Vor dem Schreiben: Adressat · Absicht (informieren, überzeugen, auffordern) · Textsorte · Sprache (du/Sie, Fachwörter erklären) · Aufbau. Aufbau: Einleitung (Anlass, Thema) – Hauptteil (Argumente: Behauptung + Begründung + Beispiel) – Schluss (Forderung, Appell oder Fazit).",
                text: `
                    <div class="space-y-3 text-xs md:text-sm text-slate-700">
                        <strong class="text-rose-900 block text-sm">1. Textsorten und ihre Leser</strong>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead><tr class="border-b border-slate-200"><th class="py-1 pr-2">Textsorte</th><th class="py-1 pr-2">Leserschaft</th><th class="py-1">Sprache & Besonderheiten</th></tr></thead>
                                <tbody>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Leserbrief</td><td class="pr-2">Leser einer Zeitung</td><td>Bezug auf einen Artikel, eigene Meinung, sachlich, mit Namen</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Artikel für die Schülerzeitung</td><td class="pr-2">Mitschüler, Lehrkräfte, Eltern</td><td>lebendige Überschrift, verständlich, informiert und regt zum Mitmachen an</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Brief / E-Mail an Bezirksamt oder Abgeordnete</td><td class="pr-2">Behörde, Politiker</td><td>„Sehr geehrte …“, Sie-Form, sachlich, konkretes Anliegen, Bitte um Antwort, „Mit freundlichen Grüßen“</td></tr>
                                    <tr class="border-b border-slate-100"><td class="py-1 pr-2 font-bold">Rede (z. B. im Schülerrat)</td><td class="pr-2">Zuhörer</td><td>direkte Ansprache, kurze Sätze, Wiederholung wichtiger Punkte, Appell am Ende</td></tr>
                                    <tr><td class="py-1 pr-2 font-bold">Flyer / Aufruf</td><td class="pr-2">breite Öffentlichkeit</td><td>kurz, auffällig, klare Botschaft: Was? Wann? Wo? Warum mitmachen?</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <strong class="text-rose-900 block text-sm mt-3">2. Der Schreibplan</strong>
                        <ol class="list-decimal pl-5 space-y-1">
                            <li><strong>Adressat:</strong> Wer liest? Was weiß er schon, was muss ich erklären?</li>
                            <li><strong>Absicht:</strong> informieren, überzeugen oder zu etwas auffordern?</li>
                            <li><strong>Stoffsammlung:</strong> Argumente, Fakten, Beispiele notieren und das stärkste Argument ans Ende stellen.</li>
                            <li><strong>Schreiben:</strong> Einleitung – Hauptteil – Schluss.</li>
                            <li><strong>Überarbeiten:</strong> Passt die Sprache zum Leser? Ist jede Behauptung begründet?</li>
                        </ol>
                        <strong class="text-rose-900 block text-sm mt-3">3. Überzeugend argumentieren</strong>
                        <p><strong>Behauptung</strong> („Wir brauchen mehr Mitsprache im Bezirk.“) – <strong>Begründung</strong> („…, weil Entscheidungen über Spielplätze uns direkt betreffen.“) – <strong>Beispiel</strong> („Der neue Spielplatz in unserem Viertel wurde ohne uns geplant.“).</p>
                        <strong class="text-rose-900 block text-sm mt-3">4. Sprache passend wählen</strong>
                        <ul class="list-disc pl-5 space-y-1">
                            <li>Behörde: „Ich möchte Sie bitten, …“ statt „Macht endlich mal …“.</li>
                            <li>Schülerzeitung: „Hast du dich auch schon mal gefragt, …?“ – direkte Ansprache ist erlaubt.</li>
                            <li>Fachwörter erklären, wenn die Leser sie nicht kennen (z. B. „Eingabe – also eine schriftliche Bitte an die Bürgerschaft“).</li>
                            <li>Keine Beleidigungen, keine Übertreibungen ohne Beleg.</li>
                        </ul>
                    </div>
                `,
                example: "<strong>Leserbrief an die Lokalzeitung (Auszug):</strong><br>„Sehr geehrte Redaktion, in Ihrem Artikel vom 3. Dezember berichten Sie über die Pläne für ein Parkhaus auf dem Bolzplatz in unserem Stadtteil. Als Schülerin der 8. Klasse halte ich diese Pläne für falsch. Der Bolzplatz ist der einzige Ort, an dem wir Jugendlichen uns draußen treffen können. Jeden Nachmittag spielen dort über 20 Kinder Fußball. Zwar brauchen Anwohner Parkplätze, aber es gibt im Viertel bereits ein großes Parkhaus, das selten voll ist. Ich fordere den Bezirk deshalb auf, uns Jugendliche an der Planung zu beteiligen. Mit freundlichen Grüßen, Lena M., 14 Jahre“<br><strong>Daran erkennst du:</strong> Anlass genannt, Position klar, Argumente mit Beispiel, Gegenargument entkräftet, Forderung am Schluss, höfliche Sprache.",
                videos: [
                    { id: "jrZ1A_BLZZA", title: "Wie schreibe ich einen Leserbrief? – Herangehensweise & Aufbau", channel: "Die Merkhilfe" },
                    { id: "6kHUri9Iuhk", title: "Leserbrief schreiben – einfach erklärt", channel: "Studyflix" }
                ],
                questions: [
                    { type: "Verstehen", q: "Welche drei Fragen klärst du vor dem Schreiben?", options: ["Wer liest? Was will ich erreichen? Welche Textsorte passt?", "Wie lang? Welche Farbe? Welches Papier?", "Wann? Wo? Mit wem?", "Wer hat recht? Wer ist schuld? Wer zahlt?"], correct: 0, exp: "Adressat, Absicht und Textsorte bestimmen Sprache und Aufbau deines Textes." },
                    { type: "Anwenden", q: "Wie beginnst du einen Brief an das Bezirksamt?", options: ["„Sehr geehrte Damen und Herren,“", "„Hey Leute,“", "„Hallo Bezirksamt!!!“", "Ohne Anrede"], correct: 0, exp: "An Behörden schreibt man förmlich und höflich – mit „Sehr geehrte …“ und Sie-Form." },
                    { type: "Verstehen", q: "Was gehört zu einem vollständigen Argument?", options: ["Behauptung, Begründung und Beispiel", "Nur eine Behauptung", "Eine Frage und eine Antwort", "Eine Überschrift"], correct: 0, exp: "Erst die Begründung und ein Beispiel machen eine Behauptung überzeugend." },
                    { type: "Anwenden", q: "Welcher Satz passt in einen Artikel für die Schülerzeitung?", options: ["„Hast du dich auch schon mal über das Kantinenessen geärgert? Dann lies weiter!“", "„Sehr geehrte Damen und Herren, hiermit beantrage ich …“", "„Gemäß § 64 Schulgesetz wird festgestellt …“", "„Mit vorzüglicher Hochachtung“"], correct: 0, exp: "In der Schülerzeitung sprichst du deine Mitschüler direkt und lebendig an." },
                    { type: "Fehler finden", q: "In einer E-Mail an eine Abgeordnete steht: „Macht endlich mal was gegen den Müll!!!“ Was ist das Problem?", options: ["Der Ton ist unhöflich und passt nicht zur Leserin", "Die E-Mail ist zu lang", "Das Thema ist verboten", "Es fehlt ein Bild"], correct: 0, exp: "Politikerinnen spricht man höflich an: „Ich möchte Sie bitten, sich für … einzusetzen.“" },
                    { type: "Verstehen", q: "Was gehört an den Schluss eines Leserbriefs?", options: ["Eine Forderung, ein Appell oder ein Fazit", "Eine neue Einleitung", "Eine Liste aller Quellen", "Nichts – der Brief endet mit einem Argument"], correct: 0, exp: "Der Schluss sagt klar, was du willst – und bleibt den Lesern im Kopf." },
                    { type: "Anwenden", q: "Wo stellst du dein stärkstes Argument hin?", options: ["Ans Ende des Hauptteils", "Ganz an den Anfang der Einleitung", "In die Grußformel", "Gar nicht – es ist zu stark"], correct: 0, exp: "Das stärkste Argument zuletzt bleibt am besten in Erinnerung (steigernde Reihenfolge)." },
                    { type: "Begründen", q: "Warum sollte man Fachwörter wie „Eingabe“ in einem Schülerzeitungsartikel erklären?", options: ["Weil viele Leser sie nicht kennen und den Text sonst nicht verstehen", "Weil Fachwörter verboten sind", "Damit der Text länger wird", "Weil die Lehrkraft das so will"], correct: 0, exp: "Adressatengerecht schreiben heißt: verständlich für genau diese Leser." },
                    { type: "Transfer", q: "Du willst Mitschüler für eine Müllsammelaktion gewinnen. Welche Textsorte passt am besten?", options: ["Ein Flyer oder Aufruf mit Was, Wann, Wo und Warum", "Ein förmlicher Brief an die Bürgerschaft", "Ein Gesetzesentwurf", "Ein Protokoll"], correct: 0, exp: "Ein Aufruf ist kurz und auffällig und lädt zum Mitmachen ein." },
                    { type: "Anwenden", q: "Wie entkräftest du ein Gegenargument?", options: ["„Zwar brauchen Anwohner Parkplätze, aber es gibt bereits ein großes Parkhaus.“", "„Das Gegenargument ist dumm.“", "Gegenargumente lässt man immer weg.", "„Alle anderen sind sowieso meiner Meinung.“"], correct: 0, exp: "Mit „Zwar …, aber …“ nimmst du das Gegenargument ernst und zeigst, warum deine Position trotzdem stärker ist." },
                    { type: "Verstehen", q: "Womit endet ein förmlicher Brief?", options: ["„Mit freundlichen Grüßen“ und deinem Namen", "„Tschüss!“", "„LG“", "„Bis bald, Leute“"], correct: 0, exp: "Förmliche Briefe enden mit einer höflichen Grußformel und Unterschrift." }
                ]
            }
        ];

        // ==========================================
        // 20 ÜBUNGEN (Grundlagen → Anwenden → Transfer → Klausur)
        // ==========================================
        const pgwExercises = [
            { id: 1, level: "Grundlagen", title: "Operatoren zuordnen", task: "Ordne die Operatoren den Anforderungsbereichen zu und sage jeweils, was du tun musst: nennen, erläutern, beurteilen, beschreiben, vergleichen, erörtern.", steps: [
                "<strong>AFB I (wiedergeben):</strong> <strong>nennen</strong> – kurz aufzählen · <strong>beschreiben</strong> – sachlich in eigenen Worten wiedergeben.",
                "<strong>AFB II (erklären, anwenden):</strong> <strong>erläutern</strong> – erklären plus Beispiel · <strong>vergleichen</strong> – Gemeinsamkeiten und Unterschiede nach Kriterien.",
                "<strong>AFB III (urteilen):</strong> <strong>beurteilen</strong> – begründetes Sachurteil mit Kriterien · <strong>erörtern</strong> – Pro und Contra abwägen, Fazit ziehen."
            ] },
            { id: 2, level: "Grundlagen", title: "Die fünf Wahlgrundsätze erklären", task: "Nenne die fünf Wahlgrundsätze und erkläre jeden in einem Satz.", steps: [
                "<strong>allgemein:</strong> Alle Staatsbürgerinnen und -bürger ab dem Wahlalter dürfen wählen – egal welches Geschlecht, Einkommen oder welche Religion.",
                "<strong>unmittelbar:</strong> Die Stimme geht direkt an Kandidaten oder Parteien, ohne Wahlmänner dazwischen.",
                "<strong>frei:</strong> Niemand darf zur Wahl einer bestimmten Partei gezwungen oder unter Druck gesetzt werden; es gibt keine Wahlpflicht.",
                "<strong>gleich:</strong> Jede Stimme zählt gleich viel.",
                "<strong>geheim:</strong> Niemand darf erfahren, wie man gewählt hat (Wahlkabine, Urne)."
            ] },
            { id: 3, level: "Grundlagen", title: "Funktionen von Wahlen", task: "Nenne vier Funktionen von Wahlen und erkläre zwei davon genauer.", steps: [
                "<strong>Vier Funktionen:</strong> Legitimation · Repräsentation · Kontrolle (Macht auf Zeit) · friedlicher Machtwechsel (auch: Beteiligung).",
                "<strong>Legitimation:</strong> Durch die Wahl erhalten die Abgeordneten vom Volk die Erlaubnis, Entscheidungen zu treffen (Art. 20 GG: Alle Staatsgewalt geht vom Volke aus).",
                "<strong>Macht auf Zeit:</strong> Wer gewählt ist, muss sich bei der nächsten Wahl verantworten. Enttäuscht eine Regierung, kann sie abgewählt werden – ohne Gewalt."
            ] },
            { id: 4, level: "Grundlagen", title: "Die Volksgesetzgebung in Hamburg", task: "Beschreibe die drei Stufen der Volksgesetzgebung mit den wichtigsten Zahlen.", steps: [
                "<strong>1. Volksinitiative:</strong> mindestens 10.000 Unterschriften von Wahlberechtigten; die Bürgerschaft befasst sich mit dem Anliegen und kann es übernehmen.",
                "<strong>2. Volksbegehren:</strong> 5 % der Wahlberechtigten (rund 66.000) müssen innerhalb von drei Wochen unterschreiben; wieder kann die Bürgerschaft übernehmen.",
                "<strong>3. Volksentscheid:</strong> Alle Wahlberechtigten stimmen ab. Nötig: Mehrheit der Stimmen und genug Ja-Stimmen (Quorum; außerhalb eines Wahltags mindestens ein Fünftel der Wahlberechtigten). Ergebnis ist verbindlich."
            ] },
            { id: 5, level: "Grundlagen", title: "Gremien der Schülervertretung", task: "Beschreibe den Weg von der Klasse bis zur SchülerInnenkammer und nenne zu jedem Gremium eine Aufgabe.", steps: [
                "<strong>Klassensprecher</strong> (§ 63 HmbSG): vertritt die Klasse, bringt Anliegen in den Schülerrat.",
                "<strong>Schülerrat</strong> (§ 64): alle Klassensprecher; vertritt alle Schüler, wählt Vertreter für Schulkonferenz und Kreisschülerrat.",
                "<strong>Schulsprecher</strong> (§ 65): vertreten die Beschlüsse des Schülerrats gegenüber Schulleitung, Lehrerkonferenz, Elternrat und Schulkonferenz.",
                "<strong>Schulkonferenz:</strong> Lehrkräfte, Eltern, Schüler und Schulleitung entscheiden gemeinsam über wichtige Schulangelegenheiten.",
                "<strong>Kreisschülerrat</strong> (§ 67) und <strong>SchülerInnenkammer:</strong> vertreten die Schüler über die eigene Schule hinaus bzw. für ganz Hamburg gegenüber der Schulbehörde."
            ] },
            { id: 6, level: "Grundlagen", title: "Schaubild einordnen", task: "Ein Säulendiagramm trägt den Titel „Welche Beteiligung würdet ihr nutzen? – Umfrage Klasse 8b, 2026, 25 Befragte, Mehrfachnennungen möglich“. Formuliere den ersten Schritt der Analyse (Einordnen).", steps: [
                "<strong>Inhalt des Einordnens:</strong> Thema, Quelle/Urheber, Jahr, Darstellungsform, Einheit, Zahl der Befragten.",
                "<strong>Beispiel:</strong> „Das Säulendiagramm zeigt die Ergebnisse einer Umfrage in der Klasse 8b aus dem Jahr 2026. 25 Schülerinnen und Schüler wurden gefragt, welche Formen politischer Beteiligung sie nutzen würden. Angegeben ist die Anzahl der Nennungen; Mehrfachnennungen waren möglich.“"
            ] },
            { id: 7, level: "Anwenden", title: "Wahlgrundsätze auf Fälle anwenden", task: "Welcher Grundsatz wird verletzt? Begründe.<br>a) Nur Männer dürfen wählen. b) Ein Wahlhelfer schaut in die Kabine. c) Die Stimmen der Stadtbewohner zählen doppelt. d) Wer nicht wählt, muss 100 Euro zahlen.", steps: [
                "<strong>a) allgemein:</strong> Frauen werden wegen ihres Geschlechts ausgeschlossen.",
                "<strong>b) geheim</strong> (und frei): Der Wahlhelfer kann sehen, wie gewählt wird – das kann Druck erzeugen.",
                "<strong>c) gleich:</strong> Nicht jede Stimme hat dasselbe Gewicht.",
                "<strong>d) frei:</strong> Zur freien Wahl gehört auch das Recht, nicht zu wählen. Eine Strafe zwingt zur Teilnahme."
            ] },
            { id: 8, level: "Anwenden", title: "Kumulieren und panaschieren", task: "Bei der Bürgerschaftswahl verteilt Ali seine Landesstimmen so: 2 × Partei A, 2 × Partei B, 2 × Partei C. Ist der Stimmzettel gültig? Erkläre die Regeln.", steps: [
                "Bei der Bürgerschaftswahl gibt es 10 Stimmen: 5 Wahlkreisstimmen und 5 Landesstimmen.",
                "Ali vergibt 2 + 2 + 2 = <strong>6 Landesstimmen</strong> – erlaubt sind höchstens 5.",
                "<strong>Ergebnis:</strong> Der Landeslisten-Stimmzettel ist <strong>ungültig</strong>.",
                "<strong>Regeln:</strong> Kumulieren = bis zu 5 Stimmen auf eine Liste/Person häufen; panaschieren = auf verschiedene Listen/Personen verteilen. Beides ist erlaubt, solange es höchstens 5 Stimmen pro Stimmzettel sind."
            ] },
            { id: 9, level: "Anwenden", title: "Formen der Bürgerbeteiligung unterscheiden", task: "Vergleiche Eingabe, Bürgerentscheid und Volksentscheid nach den Kriterien: Wer darf? Ebene? Verbindlich?", steps: [
                "<strong>Eingabe:</strong> jeder Mensch, jedes Alter · an die Bürgerschaft (Eingabenausschuss) · muss geprüft und beantwortet werden, ist aber nicht verbindlich.",
                "<strong>Bürgerentscheid:</strong> Wahlberechtigte eines Bezirks · Bezirksebene · wirkt wie ein Beschluss der Bezirksversammlung.",
                "<strong>Volksentscheid:</strong> alle Wahlberechtigten Hamburgs (ab 16) · Landesebene · verbindlich wie ein Gesetz.",
                "<strong>Fazit:</strong> Je verbindlicher die Form, desto größer der Aufwand und desto enger der Kreis derer, die mitmachen dürfen."
            ] },
            { id: 10, level: "Anwenden", title: "Volksentscheid: Ist das Quorum erreicht?", task: "Ein Volksentscheid findet nicht am Tag einer Wahl statt. Es gibt 1.300.000 Wahlberechtigte. Es stimmen 250.000 mit Ja und 150.000 mit Nein. Ist der Vorschlag angenommen?", steps: [
                "<strong>Bedingung 1 – Mehrheit:</strong> 250.000 Ja gegen 150.000 Nein → Mehrheit erreicht ✓",
                "<strong>Bedingung 2 – Quorum:</strong> Mindestens ein Fünftel der Wahlberechtigten muss mit Ja stimmen: 1.300.000 : 5 = 260.000.",
                "250.000 Ja-Stimmen sind <strong>weniger</strong> als 260.000 → Quorum <strong>nicht</strong> erreicht ✗",
                "<strong>Ergebnis:</strong> Der Vorschlag ist trotz Mehrheit <strong>nicht angenommen</strong>. Das Quorum soll verhindern, dass wenige über alle entscheiden."
            ] },
            { id: 11, level: "Anwenden", title: "Demokratie im Schulalltag erläutern", task: "Erläutere an zwei Beispielen, wie Demokratie im Schulalltag gelebt wird.", steps: [
                "<strong>Beispiel 1 – Klassensprecherwahl:</strong> Die Wahl ist geheim und jede Stimme zählt gleich – wie bei echten Wahlen. So kann jeder frei entscheiden, ohne Druck.",
                "<strong>Beispiel 2 – Klassenrat:</strong> Anliegen werden gesammelt, alle dürfen ihre Meinung sagen (Meinungsfreiheit), Lösungen werden abgestimmt (Mehrheitsprinzip). Wer überstimmt wird, wird trotzdem fair behandelt (Minderheitenschutz).",
                "<strong>Zusammenhang:</strong> In beiden Fällen lernen Schüler, Verantwortung zu übernehmen und Entscheidungen gemeinsam zu treffen."
            ] },
            { id: 12, level: "Anwenden", title: "Fallbeispiel analysieren", task: "Fall: Der Bezirk plant, einen Jugendclub zu schließen, um Geld zu sparen. Analysiere den Fall mit den fünf Schritten.", steps: [
                "<strong>1. Problem:</strong> Ein Treffpunkt für Jugendliche soll aus Kostengründen geschlossen werden.",
                "<strong>2. Beteiligte & Interessen:</strong> Jugendliche (Freizeitort), Eltern (sichere Betreuung), Bezirksamt/Bezirksversammlung (Haushalt, Sparziele), Sozialarbeiter (Arbeitsplätze, Unterstützung).",
                "<strong>3. Mitwirkung:</strong> Kinder- und Jugendbeteiligung im Bezirk, Eingabe an die Bürgerschaft, Demonstration, Unterschriftensammlung, Kontakt zu Abgeordneten der Bezirksversammlung; Erwachsene können ein Bürgerbegehren starten.",
                "<strong>4. Lösungen:</strong> Club bleibt offen, kürzere Öffnungszeiten, Sponsoren suchen, Club mit Schule teilen.",
                "<strong>5. Urteil:</strong> Ein Kompromiss (z. B. kürzere Öffnungszeiten) wäre sinnvoll, weil er Kosten spart und den Treffpunkt erhält."
            ] },
            { id: 13, level: "Anwenden", title: "Brief an das Bezirksamt", task: "Schreibe den Anfang und den Schluss eines Briefs an das Bezirksamt, in dem du um einen Zebrastreifen vor deiner Schule bittest.", steps: [
                "<strong>Anrede:</strong> „Sehr geehrte Damen und Herren,“",
                "<strong>Einleitung:</strong> „ich bin Schülerin der Klasse 8b der Schule am … und wende mich mit einer Bitte an Sie: Vor unserer Schule fehlt ein sicherer Überweg.“",
                "<strong>Schluss:</strong> „Ich bitte Sie deshalb, die Einrichtung eines Zebrastreifens zu prüfen, und freue mich über eine Antwort.“",
                "<strong>Grußformel:</strong> „Mit freundlichen Grüßen“ und Name. Sprache: höflich, Sie-Form, sachlich."
            ] },
            { id: 14, level: "Transfer", title: "Wahlalter 16 beurteilen", task: "Beurteile, ob es sinnvoll ist, dass Jugendliche in Hamburg ab 16 die Bürgerschaft wählen dürfen.", steps: [
                "<strong>Kriterien:</strong> Betroffenheit, Interesse/Reife, Beteiligung, Gleichbehandlung.",
                "<strong>Dafür:</strong> Politische Entscheidungen (Schule, Klima, Verkehr) betreffen Jugendliche lange; wer früh wählt, gewöhnt sich ans Wählen; 16-Jährige dürfen auch sonst schon vieles selbst entscheiden.",
                "<strong>Dagegen:</strong> Manche Jugendliche interessieren sich noch wenig für Politik; mit 16 ist man noch nicht volljährig.",
                "<strong>Fazit (Beispiel):</strong> „Insgesamt halte ich das Wahlalter 16 für sinnvoll, weil Jugendliche von vielen Entscheidungen besonders lange betroffen sind. Wichtig ist, dass die Schule gut über Politik informiert.“"
            ] },
            { id: 15, level: "Transfer", title: "Mitwirkungsmöglichkeiten für Jugendliche bewerten", task: "Nimm Stellung: Haben Jugendliche unter 16 in Hamburg genug Möglichkeiten, politisch mitzuwirken?", steps: [
                "<strong>Möglichkeiten unter 16:</strong> Eingaben, Demonstrationen, Kinder- und Jugendbeteiligung im Bezirk, Mitarbeit in Vereinen oder Jugendorganisationen, Schülervertretung.",
                "<strong>Grenzen:</strong> keine Teilnahme an Wahlen, Volks- oder Bürgerentscheiden; vieles ist nur beratend.",
                "<strong>Stellungnahme (Beispiel):</strong> „Meiner Meinung nach haben Jugendliche unter 16 einige gute Möglichkeiten, vor allem Eingaben und die Jugendbeteiligung im Bezirk. Zwar sind diese nicht verbindlich, aber sie werden gehört. Ich wünsche mir, dass Kinder- und Jugendbeiräte in allen Bezirken eingeführt werden.“"
            ] },
            { id: 16, level: "Transfer", title: "Volksentscheide erörtern", task: "Erörtere: Sollte es mehr Volksentscheide geben?", steps: [
                "<strong>Pro:</strong> Bürger entscheiden direkt; mehr Beteiligung und Interesse; Korrektur gegen das Parlament möglich (Beispiel Zukunftsentscheid 2025).",
                "<strong>Contra:</strong> Komplizierte Fragen werden auf Ja/Nein verkürzt; großer Aufwand; gut organisierte Gruppen haben Vorteile; niedrige Beteiligung.",
                "<strong>Abwägung:</strong> Direkte Demokratie ergänzt die Wahlen, ersetzt sie aber nicht.",
                "<strong>Fazit (Beispiel):</strong> „Volksentscheide sind eine sinnvolle Ergänzung, weil Bürger bei wichtigen Fragen selbst entscheiden können. Sie sollten aber nicht zu häufig stattfinden, damit gründlich informiert werden kann.“"
            ] },
            { id: 17, level: "Transfer", title: "Mitbestimmung in der Schule beurteilen", task: "Beurteile, ob Schülerinnen und Schüler in Hamburg ausreichend in der Schule mitbestimmen können.", steps: [
                "<strong>Stärken:</strong> gesetzlich geregelt (§§ 63–67 HmbSG), Sitz und Stimme in der Schulkonferenz, Vertretung bis zur SchülerInnenkammer.",
                "<strong>Schwächen:</strong> Noten und Unterrichtsinhalte sind ausgenommen; Schüler sind in der Schulkonferenz nur eine von mehreren Gruppen.",
                "<strong>Urteil (Beispiel):</strong> „Gemessen an den Rechten in der Schulkonferenz ist die Mitbestimmung gut ausgebaut. Sie wirkt aber nur, wenn Schüler die Gremien auch aktiv nutzen.“"
            ] },
            { id: 18, level: "Transfer", title: "Schaubild vollständig analysieren", task: "Umfrage Klasse 8b (25 Befragte, Mehrfachnennungen): Online-Petition 18, Wählen ab 16: 15, Demonstration 9, Eingabe 7, Partei 3. Analysiere das Schaubild in vier Schritten.", steps: [
                "<strong>1. Einordnen:</strong> Säulendiagramm, Umfrage Klasse 8b, 25 Befragte, Anzahl der Nennungen, Mehrfachnennungen möglich.",
                "<strong>2. Beschreiben:</strong> Am häufigsten Online-Petition (18 Nennungen = 72 % der Befragten), danach Wählen ab 16 (15 = 60 %), am seltensten Parteiarbeit (3 = 12 %).",
                "<strong>3. Erklären:</strong> Beliebt sind Formen mit wenig Aufwand; dauerhaftes Engagement in einer Partei ist weniger gefragt.",
                "<strong>4. Beurteilen:</strong> nicht repräsentativ (nur eine Klasse, 25 Personen); zeigt nur Absichten, nicht tatsächliches Verhalten."
            ] },
            { id: 19, level: "Klausur", title: "Klausur-Aufgabe: Wahlen und Beteiligung", task: "a) Nenne die fünf Wahlgrundsätze. (AFB I)<br>b) Erläutere am Beispiel der Hamburger Bürgerschaftswahl, warum Wahlen wichtig sind. (AFB II)<br>c) Beurteile, ob eine Eingabe oder eine Demonstration besser geeignet ist, um einen Zebrastreifen vor der Schule zu erreichen. (AFB III)", steps: [
                "<strong>a)</strong> allgemein, unmittelbar, frei, gleich, geheim.",
                "<strong>b)</strong> Bei der Bürgerschaftswahl bestimmen die Hamburger ab 16 mit zehn Stimmen das Landesparlament. Die Abgeordneten werden dadurch legitimiert und vertreten die Bürger (Repräsentation). Nach fünf Jahren müssen sie sich erneut zur Wahl stellen – Macht auf Zeit. So kann zum Beispiel eine Regierung, deren Schulpolitik nicht überzeugt, friedlich abgewählt werden.",
                "<strong>c) Eingabe:</strong> jeder darf, geringer Aufwand, muss geprüft und beantwortet werden – passend für ein konkretes, kleines Anliegen. <strong>Demonstration:</strong> erzeugt Aufmerksamkeit, aber keine Pflicht zur Antwort.",
                "<strong>Urteil:</strong> „Für einen Zebrastreifen halte ich die Eingabe für geeigneter, weil das Anliegen sachlich geprüft werden muss. Eine Demonstration kann zusätzlich Druck machen, wenn die Antwort ausbleibt.“"
            ] },
            { id: 20, level: "Klausur", title: "Klausur-Aufgabe: Text für eine Leserschaft", task: "Der Schülerrat möchte einen Wasserspender für die Pausenhalle. Verfasse einen kurzen Artikel für die Schülerzeitung, der die Mitschüler informiert und sie auffordert, den Antrag zu unterstützen.", steps: [
                "<strong>Planung:</strong> Leser = Mitschüler · Absicht = informieren und zur Unterstützung auffordern · Textsorte = Artikel für die Schülerzeitung · Sprache = lebendig, du/ihr.",
                "<strong>Überschrift & Einleitung:</strong> „Durst in der Pause? Bald nicht mehr!“ – Anlass: Der Schülerrat hat einen Antrag für einen Wasserspender beschlossen.",
                "<strong>Hauptteil:</strong> Argumente mit Begründung und Beispiel: Wasser trinken fördert die Konzentration; weniger Plastikflaschen; in der Sporthalle fehlt Trinkwasser.",
                "<strong>Gegenargument:</strong> „Zwar kostet ein Wasserspender Geld, aber die Schulkonferenz kann prüfen, ob der Förderverein hilft.“",
                "<strong>Schluss mit Aufforderung:</strong> „Unterschreibt die Liste bei euren Klassensprechern bis Freitag – dann kommt der Antrag in die Schulkonferenz!“"
            ] }
        ];

        // ==========================================
        // MATCH-PUZZLE
        // ==========================================
        const pgwPuzzle = [
            { term: "allgemein", exp: "Alle Staatsbürger ab dem Wahlalter dürfen wählen" },
            { term: "unmittelbar", exp: "Die Stimme geht direkt an Kandidaten oder Parteien" },
            { term: "frei", exp: "Wählen ohne Zwang, Druck oder Bestechung" },
            { term: "gleich", exp: "Jede Stimme zählt gleich viel" },
            { term: "geheim", exp: "Niemand darf erfahren, wie du gewählt hast" },
            { term: "Legitimation", exp: "Gewählte erhalten die Erlaubnis zu regieren" },
            { term: "Kumulieren", exp: "Mehrere Stimmen auf eine Person oder Liste häufen" },
            { term: "Volksinitiative", exp: "Erste Stufe: mindestens 10.000 Unterschriften" },
            { term: "Volksentscheid", exp: "Alle Wahlberechtigten stimmen verbindlich ab" },
            { term: "Eingabe", exp: "Schriftliche Bitte an die Bürgerschaft – ohne Altersgrenze" },
            { term: "Quorum", exp: "Mindestanzahl an Ja-Stimmen beim Volksentscheid" },
            { term: "Schülerrat", exp: "Alle Klassensprecher einer Schule zusammen" },
            { term: "Schulkonferenz", exp: "Lehrkräfte, Eltern und Schüler entscheiden gemeinsam" },
            { term: "erläutern", exp: "Erklären und mit Beispielen veranschaulichen" },
            { term: "erörtern", exp: "Pro und Contra abwägen und ein Fazit ziehen" }
        ];

        // ==========================================
        // SPICKZETTEL & METHODEN
        // ==========================================
        const pgwCheatsheet = [
            { q: "1. Methodik: Operatoren", a: "<strong>AFB I</strong> nennen (aufzählen) · beschreiben (sachlich wiedergeben) · zusammenfassen.<br><strong>AFB II</strong> erklären (Gründe, „weil“) · erläutern (erklären + Beispiel) · analysieren (Material untersuchen, Kernaussage) · vergleichen (Gemeinsamkeiten/Unterschiede nach Kriterien).<br><strong>AFB III</strong> beurteilen (Sachurteil mit Kriterien) · bewerten/Stellung nehmen (mit eigenen Werten) · erörtern (Pro, Contra, Fazit).<br>➜ Operator markieren, AFB bestimmen, Umfang planen." },
            { q: "2. Die fünf Wahlgrundsätze (Art. 38 GG)", a: "<strong>allgemein</strong> – alle ab dem Wahlalter · <strong>unmittelbar</strong> – direkt, ohne Wahlmänner · <strong>frei</strong> – ohne Zwang, keine Wahlpflicht · <strong>gleich</strong> – jede Stimme gleich viel · <strong>geheim</strong> – niemand erfährt die Wahl.<br>Merkhilfe: „Alle Unsere Freunde Gehen Gern“.<br>Fall prüfen: Wer wird ausgeschlossen, benachteiligt, unter Druck gesetzt? → passender Grundsatz + Begründung." },
            { q: "3. Warum Wahlen wichtig sind", a: "<strong>Legitimation</strong> (Erlaubnis zu regieren) · <strong>Repräsentation</strong> (Interessen vertreten) · <strong>Kontrolle / Macht auf Zeit</strong> (Abwahl möglich) · <strong>friedlicher Machtwechsel</strong> · <strong>Beteiligung</strong>.<br>Art. 20 GG: „Alle Staatsgewalt geht vom Volke aus.“ Diktatur: keine echte Auswahl, keine Kontrolle." },
            { q: "4. Wählen in Hamburg", a: "<strong>Bürgerschaft</strong>: mindestens 121 Abgeordnete, alle 5 Jahre, <strong>ab 16</strong>, <strong>10 Stimmen</strong> (5 Wahlkreis + 5 Landesliste), 17 Wahlkreise.<br><strong>Kumulieren</strong> = Stimmen häufen · <strong>panaschieren</strong> = verteilen · mehr als 5 Kreuze auf einem Zettel = ungültig.<br><strong>Bezirksversammlungen</strong> (7 Bezirke) ab 16 · Bundestag ab 18 · Europawahl ab 16 · wählbar ab 18." },
            { q: "5. Volksgesetzgebung (3 Stufen)", a: "<strong>Volksinitiative</strong>: 10.000 Unterschriften → Bürgerschaft kann übernehmen.<br><strong>Volksbegehren</strong>: 5 % der Wahlberechtigten (≈ 66.000) in 3 Wochen → Bürgerschaft kann übernehmen.<br><strong>Volksentscheid</strong>: Mehrheit + Quorum (nicht am Wahltag: mind. 1/5 der Wahlberechtigten mit Ja, ≈ 263.000); Verfassungsänderung: Zweidrittelmehrheit. Verbindlich!<br>Beispiele: 2010 Schulreform gestoppt · 2013 Netze-Rückkauf · 2015 Olympia-Referendum abgelehnt · 2025 Zukunftsentscheid (klimaneutral 2040) angenommen." },
            { q: "6. Weitere Formen der Bürgerbeteiligung", a: "<strong>Bürgerbegehren → Bürgerentscheid</strong> (Bezirk; wirkt wie Beschluss der Bezirksversammlung) · <strong>Bürgerschaftsreferendum</strong> (Bürgerschaft legt Frage vor, 2/3-Mehrheit) · <strong>Eingabe/Petition</strong> (jeder, jedes Alter, Art. 17 GG; nicht verbindlich) · <strong>Demonstration</strong> (Art. 8 GG) · <strong>Bürgerinitiative, Verein, Partei</strong> · <strong>Kinder- und Jugendbeteiligung</strong> im Bezirk (§ 33 Bezirksverwaltungsgesetz)." },
            { q: "7. Methodik: Mitwirkung beurteilen", a: "<strong>Kriterien</strong>: Wirksamkeit · Verbindlichkeit · Aufwand · Zugang (Alter) · Reichweite.<br><strong>Argument</strong> = Behauptung + Begründung + Beispiel.<br><strong>Aufbau</strong>: Position → Argumente → Gegenargument („Zwar …, aber …“) → Fazit („Insgesamt halte ich … für …, weil …“).<br>Sachurteil (beurteilen) vs. Werturteil (bewerten/Stellung nehmen)." },
            { q: "8. Mitbestimmung in der Schule (HmbSG §§ 63–67)", a: "Klassensprecher (§ 63) → <strong>Schülerrat</strong> aus allen Klassensprechern (§ 64) → <strong>Schulsprecher</strong> (§ 65) · Vollversammlung (§ 66) · Kreisschülerrat (§ 67) → <strong>SchülerInnenkammer</strong> (ganz Hamburg).<br><strong>Schulkonferenz</strong>: Lehrkräfte, Eltern, Schüler, Schulleitung – wichtigstes Gremium.<br>Stufen: Information → Anhörung → Mitentscheidung → Selbstbestimmung. Grenzen: Noten, Bildungsplan." },
            { q: "9. Demokratie im Schulalltag", a: "Klassensprecherwahl (geheim, gleich) · Klassenrat (Rollen: Leitung, Protokoll, Zeitwächter) · Abstimmungen (Mehrheitsprinzip) · <strong>Minderheitenschutz</strong> · Meinungs- und Pressefreiheit (Schülerzeitung) · Regeln gelten für alle · Streitschlichtung.<br>Einfache Mehrheit = die meisten Stimmen · absolute Mehrheit = mehr als die Hälfte." },
            { q: "10. Methodik: Schaubild auswerten", a: "<strong>1. Einordnen</strong>: Thema, Quelle, Jahr, Darstellungsform, Einheit, Befragte.<br><strong>2. Beschreiben</strong>: wichtige Werte, Höchst-/Tiefstwert, Entwicklung.<br><strong>3. Erklären</strong>: Kernaussage („Insgesamt zeigt …“), Ursachen.<br><strong>4. Beurteilen</strong>: repräsentativ? Quelle? Achse bei 0? Was fehlt?<br>⚠️ Prozent ≠ Personen: 40 % von 25 = 10." },
            { q: "11. Methodik: Fallbeispiel analysieren", a: "1. Worum geht es (Problem)? · 2. Wer ist beteiligt – welche <strong>Interessen</strong>? · 3. Welche Mitwirkungsform passt? · 4. Welche Lösungen (Vor-/Nachteile)? · 5. Urteil mit Begründung, gern mit Kompromiss." },
            { q: "12. Methodik: Text für eine Leserschaft", a: "<strong>Vorher klären</strong>: Adressat · Absicht (informieren/überzeugen/auffordern) · Textsorte · Sprache (du/Sie).<br><strong>Aufbau</strong>: Einleitung (Anlass) – Hauptteil (Argumente, stärkstes zuletzt, Gegenargument entkräften) – Schluss (Forderung/Appell).<br>Behörde: „Sehr geehrte Damen und Herren“ … „Mit freundlichen Grüßen“ · Schülerzeitung: lebendig, direkte Ansprache." }
        ];
