
        // ==========================================
        // PGW – 3 PROBEKLAUSUREN (nach der Checkliste)
        // Antwort-Arten: "num" Zahl eintippen · "choice" antippen · "select" Lücke wählen ·
        // "text" Schreibaufgabe → nach dem Prüfen Musterlösung + Checkliste zur Selbstbewertung (je Kriterium 1 Punkt).
        // Diagramme sind als fiktive Beispieldaten gekennzeichnet.
        // ==========================================
        const pgwExams = [
            {
                id: 'pgw-1',
                title: 'Probeklausur 1',
                subtitle: 'Der Klassiker: Wahlen, Beteiligung, Schule',
                minutes: 45,
                intro: 'Alle Themen der Checkliste. Bei der Schreibaufgabe am Ende bewertest du dich nach dem Prüfen selbst mit der Checkliste – sei dabei ehrlich!',
                tasks: [
                    {
                        title: 'Operatoren zuordnen', topic: 'Operatoren', points: 5,
                        prompt: 'Zu welchem Anforderungsbereich gehört der Operator?',
                        parts: [
                            { label: 'a) nennen', type: 'select', options: ['AFB I', 'AFB II', 'AFB III'], correct: 0, keepOrder: true, points: 1 },
                            { label: 'b) erläutern', type: 'select', options: ['AFB I', 'AFB II', 'AFB III'], correct: 1, keepOrder: true, points: 1 },
                            { label: 'c) beurteilen', type: 'select', options: ['AFB I', 'AFB II', 'AFB III'], correct: 2, keepOrder: true, points: 1 },
                            { label: 'd) vergleichen', type: 'select', options: ['AFB I', 'AFB II', 'AFB III'], correct: 1, keepOrder: true, points: 1 },
                            { label: 'e) erörtern', type: 'select', options: ['AFB I', 'AFB II', 'AFB III'], correct: 2, keepOrder: true, points: 1 }
                        ],
                        solution: [
                            '<strong>AFB I (wiedergeben):</strong> nennen – kurz aufzählen.',
                            '<strong>AFB II (erklären, anwenden):</strong> erläutern – erklären plus Beispiel · vergleichen – Gemeinsamkeiten und Unterschiede nach Kriterien.',
                            '<strong>AFB III (urteilen):</strong> beurteilen – begründetes Sachurteil · erörtern – Pro und Contra abwägen, Fazit.'
                        ]
                    },
                    {
                        title: 'Wahlgrundsätze anwenden', topic: 'Wahlen', points: 8,
                        prompt: 'Welcher Wahlgrundsatz wird verletzt?',
                        parts: [
                            { label: 'a) Nur wer ein eigenes Auto besitzt, darf wählen.', type: 'select', options: ['allgemein', 'unmittelbar', 'frei', 'gleich', 'geheim', 'kein Verstoß'], correct: 0, keepOrder: true, points: 1 },
                            { label: 'b) Ein Vater kontrolliert, wo seine Tochter ihr Kreuz macht.', type: 'select', options: ['allgemein', 'unmittelbar', 'frei', 'gleich', 'geheim', 'kein Verstoß'], correct: 4, keepOrder: true, points: 1, hint: 'Denk an die Wahlkabine – was soll sie schützen?' },
                            { label: 'c) Die Stimmen von Rentnern zählen nur halb.', type: 'select', options: ['allgemein', 'unmittelbar', 'frei', 'gleich', 'geheim', 'kein Verstoß'], correct: 3, keepOrder: true, points: 1 },
                            { label: 'd) Die Bürger wählen Wahlleute, die dann den Regierungschef bestimmen.', type: 'select', options: ['allgemein', 'unmittelbar', 'frei', 'gleich', 'geheim', 'kein Verstoß'], correct: 1, keepOrder: true, points: 1 },
                            { label: 'e) Eine Firma zahlt jedem Mitarbeiter 50 Euro, der Partei X wählt.', type: 'select', options: ['allgemein', 'unmittelbar', 'frei', 'gleich', 'geheim', 'kein Verstoß'], correct: 2, keepOrder: true, points: 1 },
                            { label: 'f) Die 16-jährige Emre wählt in Hamburg die Bezirksversammlung.', type: 'select', options: ['allgemein', 'unmittelbar', 'frei', 'gleich', 'geheim', 'kein Verstoß'], correct: 5, keepOrder: true, points: 1 },
                            { label: 'g) Ab welchem Alter darf man in Hamburg die Bürgerschaft wählen?', type: 'num', answer: 16, unit: 'Jahre', points: 1 },
                            { label: 'h) Was stimmt über die Briefwahl?', type: 'choice', options: ['Sie ist erlaubt; man versichert, selbst und unbeobachtet gewählt zu haben', 'Sie ist verboten, weil sie nicht geheim ist', 'Bei der Briefwahl zählt die Stimme nur halb', 'Nur Politiker dürfen per Brief wählen'], correct: 0, points: 1 }
                        ],
                        solution: [
                            '<strong>a) allgemein</strong> – Menschen ohne Auto werden ausgeschlossen.',
                            '<strong>b) geheim</strong> (auch frei) – niemand darf sehen oder kontrollieren, wie gewählt wird.',
                            '<strong>c) gleich</strong> – jede Stimme muss gleich viel zählen.',
                            '<strong>d) unmittelbar</strong> – Wahlleute sind eine Zwischenstufe.',
                            '<strong>e) frei</strong> – Geld beeinflusst die Entscheidung (Stimmenkauf ist strafbar).',
                            '<strong>f) kein Verstoß</strong> – in Hamburg darf man Bürgerschaft und Bezirksversammlungen ab 16 wählen.',
                            '<strong>g) 16 Jahre.</strong> <strong>h)</strong> Briefwahl ist erlaubt: Mit der Versicherung und dem verschlossenen Umschlag bleiben freie und geheime Wahl gewahrt.'
                        ]
                    },
                    {
                        title: 'Wählen in Hamburg', topic: 'Wahlen', points: 6,
                        prompt: 'Beantworte die Fragen zur Bürgerschaftswahl.',
                        parts: [
                            { label: 'a) Wie viele Stimmen hat man bei der Bürgerschaftswahl insgesamt?', type: 'num', answer: 10, unit: 'Stimmen', points: 1 },
                            { label: 'b) Wie viele Stimmen darf man höchstens auf eine einzige Landesliste geben?', type: 'num', answer: 5, unit: 'Stimmen', points: 1 },
                            { label: 'c) Mia gibt auf dem Landeslisten-Zettel 3 Stimmen Partei A und 2 Stimmen Partei B. Was stimmt?', type: 'choice', options: ['Gültig – sie hat kumuliert und panaschiert', 'Ungültig – man darf Stimmen nicht verteilen', 'Ungültig – man darf nur eine Stimme pro Partei geben', 'Gültig, aber nur die 3 Stimmen zählen'], correct: 0, points: 2 },
                            { label: 'd) Was bedeutet „Macht auf Zeit“ als Funktion von Wahlen?', type: 'choice', options: ['Gewählte müssen sich bei der nächsten Wahl verantworten und können abgewählt werden', 'Die Regierung bestimmt selbst, wie lange sie regiert', 'Abgeordnete werden auf Lebenszeit gewählt', 'Nur in Krisen darf gewählt werden'], correct: 0, points: 2 }
                        ],
                        solution: [
                            '<strong>a) 10 Stimmen:</strong> 5 Wahlkreisstimmen und 5 Landesstimmen.',
                            '<strong>b) 5 Stimmen</strong> – kumulieren ist bis zur Höchstzahl des Zettels erlaubt.',
                            '<strong>c)</strong> 3 + 2 = 5 Stimmen → <strong>gültig</strong>. Sie hat gehäuft (kumuliert) und auf zwei Parteien verteilt (panaschiert).',
                            '<strong>d)</strong> Wahlen begrenzen Macht zeitlich: Die Bürgerschaft wird alle 5 Jahre neu gewählt, wer enttäuscht, kann abgewählt werden.'
                        ]
                    },
                    {
                        title: 'Volksgesetzgebung und Eingabe', topic: 'Bürgerbeteiligung', points: 8,
                        prompt: 'Hamburg kennt drei Stufen der Volksgesetzgebung.',
                        parts: [
                            { label: 'a) Stufe 1 heißt …', type: 'select', options: ['Volksinitiative', 'Volksbegehren', 'Volksentscheid', 'Bürgerentscheid'], correct: 0, points: 1 },
                            { label: 'b) Stufe 2 heißt …', type: 'select', options: ['Volksinitiative', 'Volksbegehren', 'Volksentscheid', 'Bürgerentscheid'], correct: 1, points: 1 },
                            { label: 'c) Stufe 3 heißt …', type: 'select', options: ['Volksinitiative', 'Volksbegehren', 'Volksentscheid', 'Bürgerentscheid'], correct: 2, points: 1 },
                            { label: 'd) Wie viele Unterschriften braucht eine Volksinitiative mindestens?', type: 'num', answer: 10000, unit: 'Unterschriften', points: 1 },
                            { label: 'e) Wie viel Prozent der Wahlberechtigten müssen beim Volksbegehren unterschreiben?', type: 'num', answer: 5, unit: '%', points: 1 },
                            { label: 'f) Volksentscheid außerhalb eines Wahltags: 1.300.000 Wahlberechtigte, 240.000 Ja, 100.000 Nein. Ist der Vorschlag angenommen?', type: 'choice', options: ['Nein – das Quorum von 260.000 Ja-Stimmen ist verfehlt', 'Ja – es gibt mehr Ja als Nein', 'Ja – 240.000 sind mehr als 10.000', 'Nein – es hätten alle abstimmen müssen'], correct: 0, points: 2, hint: 'Zwei Bedingungen: Mehrheit UND mindestens ein Fünftel der Wahlberechtigten mit Ja.' },
                            { label: 'g) Wer darf eine Eingabe an die Hamburgische Bürgerschaft schreiben?', type: 'choice', options: ['Jeder Mensch, egal wie alt', 'Nur Wahlberechtigte', 'Nur Erwachsene', 'Nur Mitglieder einer Partei'], correct: 0, points: 1 }
                        ],
                        solution: [
                            '<strong>a)–c)</strong> Volksinitiative → Volksbegehren → Volksentscheid.',
                            '<strong>d) 10.000</strong> Unterschriften · <strong>e) 5 %</strong> in drei Wochen.',
                            '<strong>f)</strong> Mehrheit ist da (240.000 > 100.000), aber das Quorum: 1.300.000 : 5 = 260.000 Ja-Stimmen nötig – 240.000 reichen <strong>nicht</strong>.',
                            '<strong>g)</strong> Das Petitionsrecht (Art. 17 GG) gilt für <strong>jeden</strong> – auch für Kinder.'
                        ]
                    },
                    {
                        title: 'Mitbestimmung in der Schule', topic: 'Schule', points: 5,
                        prompt: 'Ordne zu.',
                        parts: [
                            { label: 'a) Alle Klassensprecher einer Schule zusammen bilden den …', type: 'select', options: ['Schülerrat', 'Elternrat', 'Kreisschülerrat', 'Klassenrat'], correct: 0, points: 1 },
                            { label: 'b) Lehrkräfte, Eltern, Schüler und Schulleitung entscheiden gemeinsam in der …', type: 'select', options: ['Schulkonferenz', 'Vollversammlung', 'Lehrerkonferenz', 'SchülerInnenkammer'], correct: 0, points: 1 },
                            { label: 'c) Die Schüler ganz Hamburgs vertritt gegenüber der Schulbehörde die …', type: 'select', options: ['SchülerInnenkammer', 'Schulkonferenz', 'Bezirksversammlung', 'Bürgerschaft'], correct: 0, points: 1 },
                            { label: 'd) Worüber können Schüler nicht mitentscheiden?', type: 'choice', options: ['Über ihre Noten', 'Über Vorschläge im Klassenrat', 'Über Anträge des Schülerrats', 'Über das Ziel des Wandertags'], correct: 0, points: 1 },
                            { label: 'e) Welche Rolle gibt es im Klassenrat?', type: 'choice', options: ['Zeitwächter', 'Bürgermeister', 'Richter', 'Schulleiter'], correct: 0, points: 1 }
                        ],
                        solution: [
                            '<strong>a) Schülerrat</strong> (§ 64 HmbSG) · <strong>b) Schulkonferenz</strong> – das wichtigste Gremium der Schule · <strong>c) SchülerInnenkammer</strong>.',
                            '<strong>d)</strong> Noten vergibt die Lehrkraft. <strong>e)</strong> Typische Rollen im Klassenrat: Leitung, Protokoll, Zeitwächter.'
                        ]
                    },
                    {
                        title: 'Mitwirkung beurteilen (Schreibaufgabe)', topic: 'Urteilen', points: 8,
                        prompt: 'Vor eurer Schule fehlt eine sichere Fahrradstraße. Ihr seid 14 Jahre alt.',
                        parts: [
                            { label: 'Beurteile in etwa 8 Sätzen, ob eine Eingabe an die Bürgerschaft oder eine Demonstration besser geeignet ist, um euer Ziel zu erreichen.', type: 'text', points: 8,
                              rubric: ['Kriterien genannt (z. B. Zugang, Aufwand, Verbindlichkeit, Wirkung)', 'Vorteil der Eingabe mit Begründung', 'Nachteil der Eingabe', 'Vorteil der Demonstration mit Begründung', 'Nachteil der Demonstration', 'Mindestens ein konkretes Beispiel', 'Abwägung mit „Zwar …, aber …“', 'Klares Fazit mit Begründung'],
                              sample: 'Um zu beurteilen, welche Form besser geeignet ist, betrachte ich die Kriterien Zugang, Aufwand und Wirkung. Eine Eingabe darf jeder schreiben, auch wir mit 14 Jahren, und der Aufwand ist gering. Die Bürgerschaft muss sie prüfen und beantworten, sodass unser Anliegen sachlich behandelt wird. Allerdings ist eine Eingabe nicht verbindlich – die Politik muss unserem Wunsch nicht folgen. Eine Demonstration erzeugt dagegen schnell Aufmerksamkeit, zum Beispiel wenn die Lokalzeitung darüber berichtet. Sie muss aber angemeldet werden und führt nicht zu einer Pflicht, uns zu antworten. Zwar macht eine Demonstration mehr Druck, aber für ein konkretes Anliegen wie eine Fahrradstraße ist die sachliche Prüfung wichtiger. Insgesamt halte ich die Eingabe für besser geeignet, weil sie ohne Altersgrenze möglich ist und beantwortet werden muss; eine Demonstration kann sie sinnvoll ergänzen.' }
                        ],
                        solution: [
                            'Eine gute Antwort beurteilt mit <strong>Kriterien</strong> (Zugang, Aufwand, Verbindlichkeit, Wirkung) und betrachtet <strong>beide Formen</strong>.',
                            '<strong>Eingabe:</strong> jeder darf (ohne Altersgrenze), wenig Aufwand, muss geprüft und beantwortet werden – aber nicht verbindlich.',
                            '<strong>Demonstration:</strong> schnell, sichtbar, Medienaufmerksamkeit – aber keine Pflicht zur Antwort, Wirkung unsicher.',
                            '<strong>Fazit</strong> mit Begründung, z. B. Eingabe als Hauptweg, Demonstration als Ergänzung. Auch ein anderes Fazit ist möglich, wenn es gut begründet ist.'
                        ]
                    }
                ]
            },
            {
                id: 'pgw-2',
                title: 'Probeklausur 2',
                subtitle: 'Schaubild, Fallbeispiel und Schülerzeitung',
                minutes: 45,
                intro: 'Hier stehen Material-Auswertung und Schreiben im Mittelpunkt. Das Diagramm zeigt fiktive Beispieldaten.',
                tasks: [
                    {
                        title: 'Schaubild auswerten', topic: 'Schaubilder', points: 10,
                        prompt: 'Werte das Säulendiagramm aus.',
                        fig: { type: 'bars', title: 'Wahlbeteiligung nach Altersgruppen', source: 'Fiktive Beispieldaten einer Bezirkswahl', unit: 'Angaben in Prozent', max: 100, step: 20, suffix: ' %', bars: [['16–17', 52], ['18–24', 58], ['25–44', 65], ['45–59', 72], ['60+', 78]] },
                        parts: [
                            { label: 'a) Welche Darstellungsform ist das?', type: 'select', options: ['Säulendiagramm', 'Kreisdiagramm', 'Liniendiagramm', 'Tabelle'], correct: 0, points: 1 },
                            { label: 'b) Wie hoch ist der höchste Wert?', type: 'num', answer: 78, unit: '%', points: 1 },
                            { label: 'c) Um wie viele Prozentpunkte liegt die Beteiligung der über 60-Jährigen über der der 16- bis 17-Jährigen?', type: 'num', answer: 26, unit: 'Prozentpunkte', points: 2 },
                            { label: 'd) In der Gruppe 16–17 gibt es 4.000 Wahlberechtigte. Wie viele davon haben gewählt?', type: 'num', answer: 2080, unit: 'Personen', points: 2, hint: '52 % von 4.000 = 0,52 · 4.000.' },
                            { label: 'e) Welche Kernaussage passt?', type: 'choice', options: ['Je älter die Menschen, desto häufiger haben sie gewählt', 'Jugendliche haben am häufigsten gewählt', 'Alle Altersgruppen haben gleich oft gewählt', 'Das Diagramm zeigt, welche Partei gewonnen hat'], correct: 0, points: 2 },
                            { label: 'f) Welcher Kritikpunkt ist berechtigt?', type: 'choice', options: ['Das Diagramm zeigt nicht, warum Jüngere seltener wählen', 'Die Säulen sind zu bunt', 'Prozentangaben sind immer falsch', 'Es fehlen die Namen aller Wähler'], correct: 0, points: 2 }
                        ],
                        solution: [
                            '<strong>a) Säulendiagramm</strong> – es vergleicht Werte verschiedener Gruppen.',
                            '<strong>b) 78 %</strong> (60+). <strong>c)</strong> 78 − 52 = <strong>26 Prozentpunkte</strong> (nicht „26 %“ – es ist ein Unterschied zwischen zwei Prozentwerten).',
                            '<strong>d)</strong> 52 % von 4.000 = 0,52 · 4.000 = <strong>2.080 Personen</strong>.',
                            '<strong>e) Kernaussage:</strong> Mit steigendem Alter steigt die Wahlbeteiligung.',
                            '<strong>f) Kritik:</strong> Das Schaubild zeigt keine Gründe; außerdem sind es Beispieldaten – bei echten Daten müsste man die Quelle prüfen.'
                        ]
                    },
                    {
                        title: 'Fallbeispiel: Bolzplatz oder Parkhaus?', topic: 'Fallbeispiele', points: 8,
                        prompt: 'Der Bezirk plant, einen Bolzplatz zu bebauen, um ein Parkhaus zu errichten. Jugendliche aus dem Stadtteil (13–15 Jahre) wollen den Bolzplatz erhalten.',
                        parts: [
                            { label: 'a) Was ist das Problem in einem Satz?', type: 'choice', options: ['Ein Freizeitort für Jugendliche soll Parkplätzen weichen', 'Die Jugendlichen wollen ein Parkhaus', 'Der Bezirk will einen neuen Bolzplatz bauen', 'Es gibt zu viele Bolzplätze'], correct: 0, points: 1 },
                            { label: 'b) Interesse der Jugendlichen:', type: 'select', options: ['ein Ort zum Spielen und Treffen', 'mehr Parkplätze', 'niedrigere Steuern', 'ein größeres Rathaus'], correct: 0, points: 1 },
                            { label: 'c) Interesse der Anwohner mit Auto:', type: 'select', options: ['mehr Parkplätze', 'ein Ort zum Spielen', 'eine neue Schule', 'ein Volksentscheid'], correct: 0, points: 1 },
                            { label: 'd) Welche Form können die Jugendlichen selbst nutzen?', type: 'select', options: ['Eingabe und Kinder- und Jugendbeteiligung im Bezirk', 'Abstimmung beim Bürgerentscheid', 'Kandidatur für die Bezirksversammlung', 'Bürgerschaftswahl'], correct: 0, points: 1 },
                            { label: 'e) Erwachsene Unterstützer starten ein Bürgerbegehren, und es kommt zum Bürgerentscheid. Was bewirkt ein erfolgreicher Bürgerentscheid?', type: 'choice', options: ['Er wirkt wie ein Beschluss der Bezirksversammlung', 'Er ändert das Grundgesetz', 'Er gilt für ganz Hamburg wie ein Gesetz', 'Er hat gar keine Wirkung'], correct: 0, points: 2 },
                            { label: 'f) Welcher Lösungsvorschlag ist ein Kompromiss?', type: 'choice', options: ['Ein kleineres Parkhaus und daneben ein verkleinerter Bolzplatz', 'Das Parkhaus wird gebaut, der Bolzplatz verschwindet', 'Alles bleibt, wie es ist', 'Die Jugendlichen sollen woanders hinziehen'], correct: 0, points: 2 }
                        ],
                        solution: [
                            '<strong>a) Problem:</strong> Freizeitfläche gegen Parkplätze.',
                            '<strong>b)–c) Interessen:</strong> Jugendliche wollen einen Ort zum Spielen, Anwohner mit Auto wollen Parkplätze.',
                            '<strong>d)</strong> Unter 16 dürfen sie nicht abstimmen oder wählen, aber Eingaben schreiben und sich an der Kinder- und Jugendbeteiligung des Bezirks beteiligen (§ 33 Bezirksverwaltungsgesetz).',
                            '<strong>e)</strong> Ein Bürgerentscheid wirkt wie ein Beschluss der Bezirksversammlung.',
                            '<strong>f)</strong> Ein Kompromiss berücksichtigt beide Interessen teilweise.'
                        ]
                    },
                    {
                        title: 'Demokratie im Schulalltag', topic: 'Schule', points: 6,
                        prompt: 'Welches demokratische Prinzip zeigt sich?',
                        parts: [
                            { label: 'a) Die Klasse stimmt über das Ziel der Klassenfahrt ab, die meisten Stimmen entscheiden.', type: 'select', options: ['Mehrheitsprinzip', 'Pressefreiheit', 'Gewaltenteilung', 'Wahlpflicht'], correct: 0, points: 1 },
                            { label: 'b) Die Schülerzeitung kritisiert das Kantinenessen.', type: 'select', options: ['Meinungs- und Pressefreiheit', 'Mehrheitsprinzip', 'Minderheitenschutz', 'Wahlgeheimnis'], correct: 0, points: 1 },
                            { label: 'c) Die Mehrheit beschließt, dass ein Mitschüler nicht mehr mitspielen darf. Was ist verletzt?', type: 'choice', options: ['Der Minderheitenschutz – auch eine Mehrheit darf niemanden ausgrenzen', 'Nichts – die Mehrheit hat entschieden', 'Das Wahlgeheimnis', 'Die Pressefreiheit'], correct: 0, points: 2 },
                            { label: 'd) In einer Klasse mit 28 Schülern: Wie viele Stimmen braucht man für eine absolute Mehrheit?', type: 'num', answer: 15, unit: 'Stimmen', points: 2, hint: 'Absolute Mehrheit = mehr als die Hälfte.' }
                        ],
                        solution: [
                            '<strong>a) Mehrheitsprinzip</strong> · <strong>b) Meinungs- und Pressefreiheit</strong>.',
                            '<strong>c)</strong> Demokratie heißt nicht, dass die Mehrheit alles darf: Der <strong>Minderheitenschutz</strong> schützt jeden Einzelnen.',
                            '<strong>d)</strong> Die Hälfte von 28 ist 14. Mehr als die Hälfte = <strong>15 Stimmen</strong>.'
                        ]
                    },
                    {
                        title: 'Wahlen und Operatoren', topic: 'Wahlen & Operatoren', points: 6,
                        prompt: 'Beantworte die Fragen.',
                        parts: [
                            { label: 'a) Was unterscheidet „erläutern“ von „erklären“?', type: 'choice', options: ['Beim Erläutern kommen Beispiele dazu', 'Erläutern ist kürzer', 'Beim Erläutern gibt man seine Meinung ab', 'Kein Unterschied'], correct: 0, points: 1 },
                            { label: 'b) „Wer nicht wählt, zahlt 100 Euro.“ Verletzt wird …', type: 'select', options: ['frei', 'gleich', 'geheim', 'allgemein'], correct: 0, points: 1 },
                            { label: 'c) „Die Stimmen der Stadtbewohner zählen doppelt.“ Verletzt wird …', type: 'select', options: ['gleich', 'frei', 'unmittelbar', 'geheim'], correct: 0, points: 1 },
                            { label: 'd) „Nur Männer dürfen wählen.“ Verletzt wird …', type: 'select', options: ['allgemein', 'geheim', 'frei', 'unmittelbar'], correct: 0, points: 1 },
                            { label: 'e) Was meint „Legitimation“ als Funktion von Wahlen?', type: 'choice', options: ['Die Gewählten erhalten vom Volk die Erlaubnis, zu regieren', 'Gerichte genehmigen die Wahl', 'Nur Juristen dürfen gewählt werden', 'Die Regierung bestimmt die Wähler'], correct: 0, points: 2 }
                        ],
                        solution: [
                            '<strong>a)</strong> Erläutern = erklären + Beispiel.',
                            '<strong>b) frei</strong> – auch nicht zu wählen gehört zur Freiheit · <strong>c) gleich</strong> · <strong>d) allgemein</strong>.',
                            '<strong>e) Legitimation:</strong> Durch die Wahl ist die Macht der Gewählten vom Volk erlaubt (Art. 20 GG: Alle Staatsgewalt geht vom Volke aus).'
                        ]
                    },
                    {
                        title: 'Artikel für die Schülerzeitung (Schreibaufgabe)', topic: 'Texte schreiben', points: 10,
                        prompt: 'Bald wird an eurer Schule in allen Klassen die Klassensprecherin oder der Klassensprecher gewählt.',
                        parts: [
                            { label: 'Schreibe einen Artikel für die Schülerzeitung (etwa 8–10 Sätze), der deine Mitschüler auffordert, bei der Wahl mitzumachen und gut zu überlegen, wen sie wählen.', type: 'text', points: 10,
                              rubric: ['Passende, interessante Überschrift', 'Einleitung mit Anlass (Wahl steht bevor)', 'Direkte Ansprache der Leser (du/ihr)', 'Erstes Argument mit Begründung', 'Zweites Argument mit Begründung', 'Konkretes Beispiel', 'Bezug zu Wahlgrundsätzen (z. B. geheim, frei)', 'Gegenargument aufgenommen und entkräftet', 'Aufforderung am Schluss', 'Sprache passt zu Mitschülern (verständlich, lebendig)'],
                              sample: '„Deine Stimme zählt – auch bei der Klassensprecherwahl!“ Nächste Woche wählt jede Klasse ihre Klassensprecherin oder ihren Klassensprecher. Vielleicht denkst du: Das ist doch egal. Aber der Klassensprecher bringt eure Wünsche in den Schülerrat, zum Beispiel, wenn ihr einen Wasserspender oder neue Regeln für die Pause wollt. Deshalb lohnt es sich, gut zu überlegen: Wer hört allen zu, und wer traut sich, eure Meinung auch vor Lehrkräften zu vertreten? Die Wahl ist geheim, niemand erfährt, wen du gewählt hast – also entscheide frei und nicht nur nach Freundschaft. Zwar gewinnt am Ende nur eine Person, aber jede Stimme zeigt, was der Klasse wichtig ist. Macht also mit, stellt Fragen an die Kandidaten und gebt eure Stimme ab!' }
                        ],
                        solution: [
                            '<strong>Planung:</strong> Leser = Mitschüler · Absicht = informieren und auffordern · Textsorte = Schülerzeitungsartikel · Sprache = lebendig, du/ihr.',
                            '<strong>Aufbau:</strong> Überschrift → Einleitung (Anlass) → Argumente mit Begründung und Beispiel → Gegenargument entkräften → Aufforderung.',
                            'Bewerte dich ehrlich mit der Checkliste: Für jedes erfüllte Kriterium gibt es 1 Punkt.'
                        ]
                    }
                ]
            },
            {
                id: 'pgw-3',
                title: 'Probeklausur 3',
                subtitle: 'Für die Eins: Rechnen mit Quoren und Erörterung',
                minutes: 45,
                intro: 'Die anspruchsvollste Probe: schwierige Fälle zu den Wahlgrundsätzen, Quoren berechnen, Material auswerten und eine Erörterung schreiben.',
                tasks: [
                    {
                        title: 'Operatoren genau lesen', topic: 'Operatoren', points: 6,
                        prompt: 'Aufgabe: „Erläutere den Grundsatz der geheimen Wahl.“',
                        parts: [
                            { label: 'a) Welche Antwort erfüllt den Operator am besten?', type: 'choice', options: ['„Niemand darf erfahren, wen ich wähle. Das schützt vor Druck, z. B. durch den Chef. Deshalb gibt es Wahlkabinen und Urnen.“', '„Geheim.“', '„Ich finde geheime Wahlen gut.“', '„Es gibt fünf Wahlgrundsätze: allgemein, unmittelbar, frei, gleich, geheim.“'], correct: 0, points: 2 },
                            { label: 'b) Was unterscheidet „bewerten“ von „beurteilen“?', type: 'choice', options: ['Beim Bewerten kommen eigene Wertmaßstäbe hinzu', 'Bewerten ist AFB I', 'Beurteilen braucht keine Kriterien', 'Kein Unterschied'], correct: 0, points: 2 },
                            { label: 'c) „Stelle Gemeinsamkeiten und Unterschiede von Volks- und Bürgerentscheid gegenüber.“ Gemeint ist …', type: 'select', options: ['vergleichen', 'nennen', 'erörtern', 'beschreiben'], correct: 0, points: 1 },
                            { label: 'd) „Wäge Pro und Contra ab und komme zu einem Ergebnis.“ Gemeint ist …', type: 'select', options: ['erörtern', 'zusammenfassen', 'erklären', 'nennen'], correct: 0, points: 1 }
                        ],
                        solution: [
                            '<strong>a)</strong> Erläutern = erklären + Beispiel: Bedeutung, Begründung (Schutz vor Druck), Beispiel (Chef) und Absicherung (Kabine, Urne).',
                            '<strong>b)</strong> Beurteilen = Sachurteil mit Kriterien; bewerten = zusätzlich mit eigenen Werten.',
                            '<strong>c) vergleichen</strong> · <strong>d) erörtern</strong>.'
                        ]
                    },
                    {
                        title: 'Schwierige Fälle zu den Wahlgrundsätzen', topic: 'Wahlen', points: 7,
                        prompt: 'Welcher Grundsatz ist betroffen?',
                        parts: [
                            { label: 'a) In Wahlkreis A kommen auf einen Sitz 50.000 Wähler, in Wahlkreis B nur 10.000.', type: 'select', options: ['allgemein', 'unmittelbar', 'frei', 'gleich', 'geheim', 'kein Verstoß'], correct: 3, keepOrder: true, points: 1, hint: 'Wie viel ist eine Stimme in A im Vergleich zu B wert?' },
                            { label: 'b) Bei einer Online-Wahl schauen Familienmitglieder zu, ohne dass das System es verhindert.', type: 'select', options: ['allgemein', 'unmittelbar', 'frei', 'gleich', 'geheim', 'kein Verstoß'], correct: 4, keepOrder: true, points: 1 },
                            { label: 'c) Das Parlament wird von Wahlleuten gewählt, die die Bürger bestimmen.', type: 'select', options: ['allgemein', 'unmittelbar', 'frei', 'gleich', 'geheim', 'kein Verstoß'], correct: 1, keepOrder: true, points: 1 },
                            { label: 'd) Ein Land führt eine Wahlpflicht mit Geldstrafe ein.', type: 'select', options: ['allgemein', 'unmittelbar', 'frei', 'gleich', 'geheim', 'kein Verstoß'], correct: 2, keepOrder: true, points: 1 },
                            { label: 'e) Ein 17-Jähriger in Hamburg wählt die Bürgerschaft, darf aber nicht selbst kandidieren.', type: 'select', options: ['allgemein', 'unmittelbar', 'frei', 'gleich', 'geheim', 'kein Verstoß'], correct: 5, keepOrder: true, points: 1 },
                            { label: 'f) Warum schützt das Wahlgeheimnis auch die Freiheit der Wahl?', type: 'choice', options: ['Wer nicht kontrolliert werden kann, kann nicht unter Druck gesetzt werden', 'Weil geheime Wahlen schneller ausgezählt werden', 'Weil dann niemand wählen muss', 'Es schützt die Freiheit nicht'], correct: 0, points: 2 }
                        ],
                        solution: [
                            '<strong>a) gleich</strong> – eine Stimme in B hat fünfmal so viel Einfluss wie in A.',
                            '<strong>b) geheim</strong> (auch frei) – unbeobachtetes Wählen muss gesichert sein.',
                            '<strong>c) unmittelbar</strong> · <strong>d) frei</strong> – auch Nicht-Wählen gehört zur Freiheit.',
                            '<strong>e) kein Verstoß</strong> – Wählen ab 16 in Hamburg, wählbar (kandidieren) erst ab 18.',
                            '<strong>f)</strong> Geheimhaltung verhindert Kontrolle – ohne Kontrolle wirkt Druck nicht. So sichert „geheim“ auch „frei“.'
                        ]
                    },
                    {
                        title: 'Rechnen mit Quoren und Stimmzetteln', topic: 'Bürgerbeteiligung', points: 9,
                        prompt: 'Gehe von 1.300.000 Wahlberechtigten aus.',
                        parts: [
                            { label: 'a) Wie viele Unterschriften sind beim Volksbegehren nötig (5 %)?', type: 'num', answer: 65000, unit: 'Unterschriften', points: 2 },
                            { label: 'b) Wie viele Ja-Stimmen braucht ein Volksentscheid außerhalb eines Wahltags mindestens (ein Fünftel)?', type: 'num', answer: 260000, unit: 'Ja-Stimmen', points: 2 },
                            { label: 'c) Worum ging es beim Hamburger Zukunftsentscheid am 12. Oktober 2025?', type: 'choice', options: ['Klimaneutralität schon 2040 statt 2045 – angenommen', 'Bewerbung für Olympia – abgelehnt', 'Rückkauf der Energienetze – angenommen', 'Einführung der Primarschule – abgelehnt'], correct: 0, points: 1 },
                            { label: 'd) Was ist ein Bürgerschaftsreferendum?', type: 'choice', options: ['Die Bürgerschaft legt den Bürgern mit Zweidrittelmehrheit eine Frage zur Abstimmung vor', 'Die Wahl der Bürgerschaft', 'Eine Eingabe an den Senat', 'Ein Bürgerentscheid im Bezirk'], correct: 0, points: 2 },
                            { label: 'e) Lea vergibt auf dem Landeslisten-Zettel 5 Stimmen an Partei A und 1 Stimme an Partei B. Der Zettel ist …', type: 'select', options: ['ungültig', 'gültig', 'nur für Partei A gültig', 'nur für Partei B gültig'], correct: 0, points: 2 }
                        ],
                        solution: [
                            '<strong>a)</strong> 5 % von 1.300.000 = 0,05 · 1.300.000 = <strong>65.000</strong>.',
                            '<strong>b)</strong> 1.300.000 : 5 = <strong>260.000</strong> Ja-Stimmen (zusätzlich zur Mehrheit).',
                            '<strong>c)</strong> Zukunftsentscheid 2025: Klimaneutralität 2040 – mit rund 53 % Ja angenommen, das Quorum wurde erreicht.',
                            '<strong>d)</strong> Beispiel: das Olympia-Referendum 2015.',
                            '<strong>e)</strong> 5 + 1 = 6 Stimmen – mehr als 5 → <strong>ungültig</strong>.'
                        ]
                    },
                    {
                        title: 'Schule und Demokratie', topic: 'Schule', points: 6,
                        prompt: 'Wer ist zuständig? Ordne zu.',
                        parts: [
                            { label: 'a) Wichtige Regeln für das Zusammenleben an der ganzen Schule sollen geändert werden.', type: 'select', options: ['Schulkonferenz', 'Klassenrat', 'Schulsprecher', 'SchülerInnenkammer'], correct: 0, points: 1 },
                            { label: 'b) Ein Beschluss des Schülerrats soll der Schulleitung vorgetragen werden.', type: 'select', options: ['Schulsprecher', 'Elternrat', 'Kreisschülerrat', 'Klassenlehrerin'], correct: 0, points: 1 },
                            { label: 'c) Die Klasse will über das Thema des Projekttags abstimmen.', type: 'select', options: ['Klassenrat', 'Schulkonferenz', 'Bürgerschaft', 'SchülerInnenkammer'], correct: 0, points: 1 },
                            { label: 'd) Welche Stufe der Beteiligung ist es, wenn Schüler in der Schulkonferenz mit abstimmen?', type: 'choice', options: ['Mitentscheidung', 'Information', 'Anhörung', 'keine Beteiligung'], correct: 0, points: 1 },
                            { label: 'e) Warum sitzen in der Schulkonferenz Lehrkräfte, Eltern und Schüler?', type: 'choice', options: ['Weil Entscheidungen alle betreffen und so verschiedene Sichtweisen einfließen', 'Weil Eltern die Noten festlegen', 'Weil Schüler sonst keine Rechte hätten', 'Weil es das Grundgesetz vorschreibt'], correct: 0, points: 2 }
                        ],
                        solution: [
                            '<strong>a) Schulkonferenz</strong> · <strong>b) Schulsprecher</strong> (§ 65 HmbSG) · <strong>c) Klassenrat</strong>.',
                            '<strong>d) Mitentscheidung</strong> – wer mit abstimmt, entscheidet mit.',
                            '<strong>e)</strong> Wer betroffen ist, soll mitreden – ein demokratisches Prinzip.'
                        ]
                    },
                    {
                        title: 'Material: Umfrage zum Skatepark', topic: 'Schaubilder', points: 4,
                        prompt: 'Fiktive Umfrage unter 120 Jugendlichen eines Stadtteils.',
                        fig: { type: 'bars', title: 'Wie würdest du dich für einen Skatepark einsetzen?', source: 'Fiktive Beispieldaten · 120 Befragte · eine Antwort pro Person', unit: 'Angaben in Prozent', max: 50, step: 10, suffix: ' %', bars: [['Eingabe', 35], ['Jugendbeirat', 30], ['Demonstration', 25], ['gar nicht', 10]] },
                        parts: [
                            { label: 'a) Wie viele Befragte würden sich über den Jugendbeirat einsetzen?', type: 'num', answer: 36, unit: 'Personen', points: 2, hint: '30 % von 120.' },
                            { label: 'b) Welche Aussage ist korrekt?', type: 'choice', options: ['90 % würden sich auf irgendeine Weise beteiligen', 'Die meisten würden demonstrieren', '10 Personen würden sich gar nicht beteiligen', 'Jeder würde mehrere Formen nutzen'], correct: 0, points: 2 }
                        ],
                        solution: [
                            '<strong>a)</strong> 30 % von 120 = 0,3 · 120 = <strong>36 Personen</strong>.',
                            '<strong>b)</strong> 35 + 30 + 25 = 90 % würden sich beteiligen. „10 Personen“ ist falsch: 10 % von 120 sind 12 Personen. Die Eingabe (35 %) liegt vorn, nicht die Demonstration.'
                        ]
                    },
                    {
                        title: 'Erörterung (Schreibaufgabe)', topic: 'Urteilen', points: 8,
                        prompt: 'In Hamburg können die Bürger über Volksentscheide direkt über Gesetze abstimmen.',
                        parts: [
                            { label: 'Erörtere in etwa 10 Sätzen, ob es in Hamburg häufiger Volksentscheide geben sollte.', type: 'text', points: 8,
                              rubric: ['Einleitung mit Thema/Fragestellung', 'Erstes Pro-Argument mit Begründung', 'Zweites Pro-Argument mit Begründung', 'Erstes Contra-Argument mit Begründung', 'Zweites Contra-Argument mit Begründung', 'Beispiel aus Hamburg (z. B. Zukunftsentscheid 2025, Olympia 2015)', 'Abwägung der Argumente', 'Begründetes Fazit'],
                              sample: 'Sollten die Hamburger häufiger selbst über Gesetze abstimmen? Für mehr Volksentscheide spricht, dass die Bürger bei wichtigen Fragen direkt mitentscheiden können und sich dadurch stärker für Politik interessieren. Außerdem kann ein Volksentscheid eine Entscheidung durchsetzen, die das Parlament nicht wollte – so wurde 2025 beim Zukunftsentscheid beschlossen, dass Hamburg schon 2040 klimaneutral werden muss. Gegen häufigere Volksentscheide spricht, dass komplizierte Fragen auf Ja oder Nein verkürzt werden. Zudem kostet jeder Volksentscheid viel Zeit und Geld, und oft beteiligen sich nur wenige – gut organisierte Gruppen haben dann einen Vorteil. Wägt man ab, ergänzen Volksentscheide die Wahlen sinnvoll, ersetzen sie aber nicht. Insgesamt bin ich dafür, Volksentscheide bei grundlegenden Fragen zu nutzen, aber nicht ständig, damit sich alle gründlich informieren können.' }
                        ],
                        solution: [
                            '<strong>Aufbau einer Erörterung:</strong> Einleitung → Pro-Argumente → Contra-Argumente (oder umgekehrt) → Abwägung → Fazit.',
                            '<strong>Pro:</strong> direkte Mitbestimmung, mehr Interesse, Korrektur des Parlaments (Zukunftsentscheid 2025).',
                            '<strong>Contra:</strong> Verkürzung auf Ja/Nein, hoher Aufwand, geringe Beteiligung, Vorteil für gut organisierte Gruppen.',
                            'Jedes Fazit ist möglich, wenn es aus der Abwägung folgt. Bewerte dich ehrlich mit der Checkliste.'
                        ]
                    }
                ]
            }
        ];
