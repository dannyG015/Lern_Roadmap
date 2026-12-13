
        // ==========================================
        // DEUTSCH GRAMMATIK – 2 PROBEKLAUSUREN (je 30 Punkte, 35 Minuten)
        // Antwort-Arten: "word" Wort eintippen (Groß-/Kleinschreibung und ß zählen, Autokorrektur aus) ·
        // "select" Lücke wählen · "choice" antippen · "text" Schreibaufgabe mit Selbstcheck (je Kriterium 1 Punkt).
        // ==========================================
        const grammatikExams = [
            {
                id: 'grammatik-1',
                title: 'Probeklausur 1',
                subtitle: 'Konjunktiv, das/dass und Rechtschreibung',
                minutes: 35,
                intro: 'Alle Themen deiner Liste. Bei den Eintippfeldern zählt jeder Buchstabe – auch groß/klein und ß (auf dem iPad: s gedrückt halten).',
                tasks: [
                    {
                        title: 'Modus bestimmen', topic: 'Konjunktiv', points: 4,
                        prompt: 'In welchem Modus steht das <strong>fett gedruckte</strong> Verb?',
                        parts: [
                            { label: 'a) Er behauptet, er <strong>habe</strong> den Schlüssel nicht.', type: 'select', options: ['Indikativ', 'Konjunktiv I', 'Konjunktiv II'], correct: 1, keepOrder: true, points: 1 },
                            { label: 'b) Wenn ich Flügel <strong>hätte</strong>, flöge ich davon.', type: 'select', options: ['Indikativ', 'Konjunktiv I', 'Konjunktiv II'], correct: 2, keepOrder: true, points: 1 },
                            { label: 'c) Die Ferien <strong>beginnen</strong> am Freitag.', type: 'select', options: ['Indikativ', 'Konjunktiv I', 'Konjunktiv II'], correct: 0, keepOrder: true, points: 1 },
                            { label: 'd) Sie sagt, ihr Bruder <strong>sei</strong> krank.', type: 'select', options: ['Indikativ', 'Konjunktiv I', 'Konjunktiv II'], correct: 1, keepOrder: true, points: 1 }
                        ],
                        solution: [
                            '<strong>a) Konjunktiv I</strong> – „er habe“ (Indikativ wäre „er hat“), typisch für die indirekte Rede.',
                            '<strong>b) Konjunktiv II</strong> – „hätte“ (von hatte), unwirkliche Bedingung.',
                            '<strong>c) Indikativ</strong> – Tatsache.',
                            '<strong>d) Konjunktiv I</strong> – „sei“ ist der Konjunktiv I von „sein“.'
                        ]
                    },
                    {
                        title: 'Konjunktivformen bilden', topic: 'Konjunktiv', points: 5,
                        prompt: 'Trage die gesuchte Verbform ein – nur das Verb, ohne Pronomen.',
                        parts: [
                            { label: 'a) Konjunktiv I: er (kommen)', type: 'word', answers: ['komme'], prefix: 'er', points: 1 },
                            { label: 'b) Konjunktiv I: du (haben)', type: 'word', answers: ['habest'], prefix: 'du', points: 1, hint: 'Stamm „hab“ + Konjunktiv-Endung für „du“.' },
                            { label: 'c) Konjunktiv I: sie, Singular (sein)', type: 'word', answers: ['sei'], prefix: 'sie', points: 1 },
                            { label: 'd) Konjunktiv II: ich (wissen)', type: 'word', answers: ['wüsste'], prefix: 'ich', points: 1, hint: 'Präteritum: ich wusste – und jetzt ein Umlaut dazu.' },
                            { label: 'e) Konjunktiv II: wir (geben)', type: 'word', answers: ['gäben'], prefix: 'wir', points: 1 }
                        ],
                        solution: [
                            '<strong>a) komme</strong> – Stamm „komm“ + e.',
                            '<strong>b) habest</strong> – Stamm „hab“ + est (Indikativ: du hast).',
                            '<strong>c) sei</strong> – Ausnahme „sein“: ich sei, du seist, sie sei …',
                            '<strong>d) wüsste</strong> – wusste + Umlaut. <strong>e) gäben</strong> – gab + Umlaut + en.'
                        ]
                    },
                    {
                        title: 'Indirekte Rede', topic: 'Indirekte Rede', points: 5,
                        prompt: 'Wähle die richtige Form der indirekten Rede.',
                        parts: [
                            { label: 'a) Tim sagt: „Ich habe Hunger.“ → Tim sagt, er … Hunger.', type: 'select', options: ['habe', 'hätte', 'hat', 'hatte'], correct: 0, points: 1 },
                            { label: 'b) Die Kinder sagen: „Wir haben Hunger.“ → Die Kinder sagen, sie … Hunger.', type: 'select', options: ['hätten', 'haben', 'habe', 'hatten'], correct: 0, points: 1, hint: 'Ist „sie haben“ vom Indikativ zu unterscheiden?' },
                            { label: 'c) Mia sagt: „Wir spielen morgen Tennis.“ → Mia sagt, sie …', type: 'select', options: ['würden am nächsten Tag Tennis spielen', 'spielen morgen Tennis', 'spielten am nächsten Tag Tennis', 'würden morgen Tennis gespielt haben'], correct: 0, points: 1, hint: 'Prüfe zweimal: Konjunktiv I = Indikativ? Konjunktiv II = Präteritum? Und was wird aus „morgen“?' },
                            { label: 'd) Er sagte: „Ich bin gestern krank gewesen.“ → Er sagte, er … am Vortag krank gewesen.', type: 'select', options: ['sei', 'wäre', 'ist', 'war'], correct: 0, points: 1 },
                            { label: 'e) Die Lehrerin fragt die Klasse: „Habt ihr die Hausaufgaben gemacht?“ – Ein Schüler berichtet: Die Lehrerin fragt, …', type: 'select', options: ['ob wir die Hausaufgaben gemacht hätten', 'dass wir die Hausaufgaben gemacht haben', 'ob ihr die Hausaufgaben gemacht habt', 'habt ihr die Hausaufgaben gemacht'], correct: 0, points: 1 }
                        ],
                        solution: [
                            '<strong>a) habe</strong> – Konjunktiv I ist in der 3. Person erkennbar.',
                            '<strong>b) hätten</strong> – „sie haben“ (Konj. I) = Indikativ → Konjunktiv II.',
                            '<strong>c) würden am nächsten Tag Tennis spielen</strong> – „sie spielen“ = Indikativ, „spielten“ = Präteritum → würde-Form; morgen → am nächsten Tag.',
                            '<strong>d) sei</strong> – Vergangenheit: sei + Partizip II. Der Konjunktiv I ist erkennbar, also nicht „wäre“.',
                            '<strong>e) ob wir … hätten</strong> – Ja/Nein-Frage → „ob“; ihr → wir; „wir haben“ = Indikativ → „hätten“.'
                        ]
                    },
                    {
                        title: 'das oder dass', topic: 'das/dass', points: 5,
                        prompt: 'Setze richtig ein. Denk an die Ersatzprobe!',
                        parts: [
                            { label: 'a) Ich hoffe, … du pünktlich bist.', type: 'select', options: ['das', 'dass'], correct: 1, keepOrder: true, points: 1 },
                            { label: 'b) Das Fahrrad, … vor der Tür steht, ist neu.', type: 'select', options: ['das', 'dass'], correct: 0, keepOrder: true, points: 1 },
                            { label: 'c) … hätte ich nicht gedacht!', type: 'select', options: ['Das', 'Dass'], correct: 0, keepOrder: true, points: 1 },
                            { label: 'd) Er rannte so schnell, … er außer Atem war.', type: 'select', options: ['das', 'dass'], correct: 1, keepOrder: true, points: 1 },
                            { label: 'e) Ich weiß, … … Lied schön ist.', type: 'select', options: ['das das', 'das dass', 'dass das', 'dass dass'], correct: 2, keepOrder: true, points: 1, hint: 'Zwei Lücken: Die erste verbindet die Sätze, die zweite steht vor einem Nomen.' }
                        ],
                        solution: [
                            '<strong>a) dass</strong> – nach „hoffen“, nicht ersetzbar.',
                            '<strong>b) das</strong> – Relativpronomen (welches).',
                            '<strong>c) Das</strong> – Demonstrativpronomen (Dieses hätte ich nicht gedacht).',
                            '<strong>d) dass</strong> – so … dass (Folge).',
                            '<strong>e) dass das</strong> – Konjunktion nach „wissen“, dann Artikel (dieses Lied).'
                        ]
                    },
                    {
                        title: 'Rechtschreibung', topic: 'Rechtschreibung', points: 6,
                        prompt: 'Schreibe das Wort in der Klammer richtig in das Feld.',
                        parts: [
                            { label: 'a) Am … grillen wir. (Flu?)', type: 'word', answers: ['Fluss'], points: 1 },
                            { label: 'b) Wir laufen über die … (Stra?e)', type: 'word', answers: ['Straße'], points: 1, hint: 'Ist das a kurz oder lang?' },
                            { label: 'c) Ich schreibe dir einen … (Br?f)', type: 'word', answers: ['Brief'], points: 1 },
                            { label: 'd) Im … fahren wir ans Meer. (So?er)', type: 'word', answers: ['Sommer'], points: 1 },
                            { label: 'e) Kannst du … den Weg zeigen? (i?m)', type: 'word', answers: ['ihm'], points: 1 },
                            { label: 'f) Gestern … wir Eis. (essen, Präteritum)', type: 'word', answers: ['aßen'], points: 1, hint: 'Im Präteritum wird der Vokal lang.' }
                        ],
                        solution: [
                            '<strong>a) Fluss</strong> – kurzes u, zischendes s → ss (Flüsse).',
                            '<strong>b) Straße</strong> – langes a, zischendes s → ß.',
                            '<strong>c) Brief</strong> – langes i → ie. <strong>d) Sommer</strong> – kurzes o, ein Konsonant → mm.',
                            '<strong>e) ihm</strong> – Pronomen mit ih. <strong>f) aßen</strong> – langes a → ß (aber: essen mit ss).'
                        ]
                    },
                    {
                        title: 'Groß oder klein', topic: 'Nominalisierung', points: 5,
                        prompt: 'Wähle die richtige Schreibung.',
                        parts: [
                            { label: 'a) Beim … vergesse ich die Zeit.', type: 'select', options: ['Lesen', 'lesen'], correct: 0, keepOrder: true, points: 1 },
                            { label: 'b) Sie rechnet am …', type: 'select', options: ['Schnellsten', 'schnellsten'], correct: 1, keepOrder: true, points: 1 },
                            { label: 'c) Ich habe etwas … erlebt.', type: 'select', options: ['Spannendes', 'spannendes'], correct: 0, keepOrder: true, points: 1 },
                            { label: 'd) … macht mir Spaß.', type: 'select', options: ['Turnen', 'turnen'], correct: 0, keepOrder: true, points: 1, hint: 'Es gibt kein Begleitwort – mach die Artikelprobe.' },
                            { label: 'e) Welcher Pulli gefällt dir? – Der …', type: 'select', options: ['Grüne', 'grüne'], correct: 1, keepOrder: true, points: 1 }
                        ],
                        solution: [
                            '<strong>a) Lesen</strong> – „beim“ = versteckter Artikel.',
                            '<strong>b) schnellsten</strong> – Superlativ mit „am“ → klein.',
                            '<strong>c) Spannendes</strong> – nach „etwas“ → groß.',
                            '<strong>d) Turnen</strong> – Artikelprobe: „Das Turnen macht mir Spaß.“',
                            '<strong>e) grüne</strong> – „Pulli“ ist mitgedacht → klein.'
                        ]
                    }
                ]
            },
            {
                id: 'grammatik-2',
                title: 'Probeklausur 2',
                subtitle: 'Für die Eins: Ersatzregel, Bericht und Fehlersuche',
                minutes: 35,
                intro: 'Hier musst du Formen selbst bilden und einen Bericht schreiben. Bei der Schreibaufgabe bewertest du dich nach dem Prüfen mit der Checkliste – sei ehrlich!',
                tasks: [
                    {
                        title: 'Konjunktiv II und würde-Form', topic: 'Konjunktiv', points: 4,
                        prompt: 'Wähle die passende Form.',
                        parts: [
                            { label: 'a) Wenn ich mehr Zeit …, würde ich öfter lesen.', type: 'select', options: ['hätte', 'habe', 'hatte', 'würde haben'], correct: 0, points: 1 },
                            { label: 'b) Wenn ich du …, würde ich mich entschuldigen.', type: 'select', options: ['wäre', 'sei', 'war', 'würde sein'], correct: 0, points: 1 },
                            { label: 'c) Du möchtest jetzt Schlagzeug spielen, kannst es aber nicht. Welcher Satz passt am besten?', type: 'choice', options: ['Ich würde gern Schlagzeug spielen.', 'Ich spielte gern Schlagzeug.', 'Ich spiele gern Schlagzeug.', 'Ich hätte gern Schlagzeug gespielt.'], correct: 0, points: 1, hint: '„spielte“ – Wunsch oder Vergangenheit? Und „hätte … gespielt“ bezieht sich auf die Vergangenheit.' },
                            { label: 'd) Wenn der Bus pünktlich gewesen …, … ich nicht zu spät gekommen.', type: 'select', options: ['wäre … wäre', 'hätte … hätte', 'wäre … hätte', 'hätte … wäre'], correct: 0, keepOrder: true, points: 1, hint: 'Bilde das Perfekt: Der Bus ist gewesen. Ich bin gekommen.' }
                        ],
                        solution: [
                            '<strong>a) hätte</strong> – bei „haben“ den echten Konjunktiv II, nicht die würde-Form.',
                            '<strong>b) wäre</strong> – Konjunktiv II von „sein“.',
                            '<strong>c) Ich würde gern Schlagzeug spielen.</strong> – „spielte“ sieht aus wie Präteritum, darum würde-Form.',
                            '<strong>d) wäre … wäre</strong> – „gewesen sein“ und „gekommen sein“ bilden die Vergangenheit mit „sein“.'
                        ]
                    },
                    {
                        title: 'Indirekte Rede: Verb eintragen', topic: 'Indirekte Rede', points: 5,
                        prompt: 'Trage die richtige Verbform für die indirekte Rede ein. Bei der würde-Form beide Teile, z. B. „würden lesen“.',
                        parts: [
                            { label: 'a) Lea sagt: „Ich komme später.“ → Lea sagt, sie … später.', type: 'word', answers: ['komme'], points: 1 },
                            { label: 'b) Die Schüler sagen: „Wir kommen später.“ → Die Schüler sagen, sie … später.', type: 'word', answers: ['kämen', 'würden kommen'], points: 1, hint: 'Ist „sie kommen“ als Konjunktiv I zu erkennen?' },
                            { label: 'c) Paul sagt: „Ich kaufe ein Rad.“ → Paul sagt, er … ein Rad.', type: 'word', answers: ['kaufe'], points: 1 },
                            { label: 'd) Die Eltern sagen: „Wir kaufen ein Auto.“ → Die Eltern sagen, sie … ein Auto … (beide Verbteile)', type: 'word', answers: ['würden kaufen'], placeholder: 'z. B. würden lesen', points: 1, hint: '„sie kaufen“ = Indikativ, „sie kauften“ = Präteritum. Was bleibt übrig?' },
                            { label: 'e) Ben sagt: „Ich habe den Bus verpasst.“ → Ben sagt, er … den Bus verpasst.', type: 'word', answers: ['habe'], points: 1 }
                        ],
                        solution: [
                            '<strong>a) komme</strong> – 3. Person Singular: Konjunktiv I erkennbar.',
                            '<strong>b) kämen</strong> – „sie kommen“ = Indikativ → Konjunktiv II „kämen“ (auch „würden kommen“ wird akzeptiert).',
                            '<strong>c) kaufe</strong> – Konjunktiv I erkennbar (Indikativ: er kauft).',
                            '<strong>d) würden kaufen</strong> – Konjunktiv I und II sind nicht erkennbar → würde-Form.',
                            '<strong>e) habe</strong> – Vergangenheit: habe + Partizip II.'
                        ]
                    },
                    {
                        title: 'Rede als Bericht wiedergeben', topic: 'Indirekte Rede', points: 8,
                        prompt: 'Die Schulsprecherin Aylin sagt in der Vollversammlung: <em>„Ich bin seit einem Jahr Schulsprecherin. Wir haben in diesem Jahr viel erreicht. Morgen stellen wir unser neues Projekt vor. Kommt alle in die Aula!“</em>',
                        parts: [
                            {
                                label: 'Schreibe die Rede für die Schülerzeitung in indirekter Rede (4 Sätze).', type: 'text', points: 8,
                                sample: 'Die Schulsprecherin Aylin sagte in der Vollversammlung, sie sei seit einem Jahr Schulsprecherin. Sie hätten in diesem Jahr viel erreicht. Am nächsten Tag würden sie ihr neues Projekt vorstellen. Alle sollten in die Aula kommen.',
                                rubric: [
                                    'Redeeinleitung mit Komma (z. B. „Aylin sagte, …“)',
                                    '„sie sei“ – Konjunktiv I von „sein“',
                                    '„sie hätten … erreicht“ – Ersatz durch Konjunktiv II',
                                    '„würden … vorstellen“ – würde-Form (Konj. II = Präteritum)',
                                    'Pronomen angepasst (ich → sie, wir → sie, unser → ihr)',
                                    '„morgen“ → „am nächsten Tag“',
                                    'Aufforderung mit „sollen“ (alle sollten kommen)',
                                    'Keine Anführungszeichen und keine Ich-/Wir-Formen mehr'
                                ]
                            }
                        ],
                        solution: [
                            '<strong>Satz 1:</strong> „ich bin“ → sie <strong>sei</strong> (Konjunktiv I von sein).',
                            '<strong>Satz 2:</strong> „wir haben“ → sie <strong>hätten</strong> (Konj. I „haben“ = Indikativ → Konj. II).',
                            '<strong>Satz 3:</strong> „wir stellen vor“ → sie <strong>würden</strong> … <strong>vorstellen</strong> (stellen = Indikativ, stellten = Präteritum); morgen → am nächsten Tag; unser → ihr.',
                            '<strong>Satz 4:</strong> Aufforderung „Kommt!“ → alle <strong>sollten</strong> kommen („sie sollen“ = Indikativ → sollten).'
                        ]
                    },
                    {
                        title: 'Rechtschreibung gemischt', topic: 'Rechtschreibung', points: 7,
                        prompt: 'Entscheide oder schreibe richtig.',
                        parts: [
                            { label: 'a) Ich hoffe, … du kommst.', type: 'select', options: ['das', 'dass'], correct: 1, keepOrder: true, points: 1 },
                            { label: 'b) Das Spiel, … wir gestern gesehen haben, war spannend.', type: 'select', options: ['das', 'dass'], correct: 0, keepOrder: true, points: 1 },
                            { label: 'c) Wir … gestern Pizza. (essen, Präteritum)', type: 'word', answers: ['aßen'], points: 1 },
                            { label: 'd) Am … war es kalt.', type: 'select', options: ['Fluss', 'Fluß', 'Flus'], correct: 0, points: 1 },
                            { label: 'e) Ich höre gern …', type: 'select', options: ['Musik', 'Musiek', 'Mussik'], correct: 0, points: 1 },
                            { label: 'f) Der … fiel auf den Boden.', type: 'select', options: ['Teller', 'Teler', 'Tehler'], correct: 0, points: 1 },
                            { label: 'g) Das gefällt mir am …', type: 'select', options: ['besten', 'Besten'], correct: 0, keepOrder: true, points: 1 }
                        ],
                        solution: [
                            '<strong>a) dass</strong> – Konjunktion. <strong>b) das</strong> – Relativpronomen (welches).',
                            '<strong>c) aßen</strong> – langes a → ß. <strong>d) Fluss</strong> – kurzes u → ss.',
                            '<strong>e) Musik</strong> – Fremdwort: langes i ohne e. <strong>f) Teller</strong> – kurzes e, ein Konsonant → ll.',
                            '<strong>g) besten</strong> – Superlativ mit „am“ → klein.'
                        ]
                    },
                    {
                        title: 'Fehlersuche', topic: 'Gemischt', points: 6,
                        prompt: 'Welcher Satz ist ganz richtig geschrieben?',
                        parts: [
                            { label: 'a)', type: 'choice', options: ['Er sagt, dass er das Buch gelesen habe.', 'Er sagt, das er das Buch gelesen habe.', 'Er sagt, dass er dass Buch gelesen habe.', 'Er sagt das er das Buch gelesen habe.'], correct: 0, points: 1 },
                            { label: 'b)', type: 'choice', options: ['Beim Laufen höre ich gern Musik.', 'Beim laufen höre ich gern Musik.', 'Beim Laufen höre ich gern Musick.', 'Beim Lauffen höre ich gern Musik.'], correct: 0, points: 1 },
                            { label: 'c)', type: 'choice', options: ['Sie isst am liebsten Nudeln.', 'Sie ißt am liebsten Nudeln.', 'Sie isst am Liebsten Nudeln.', 'Sie isst am liebsten Nuddeln.'], correct: 0, points: 1 },
                            { label: 'd)', type: 'choice', options: ['Die Kinder sagten, sie hätten keine Zeit.', 'Die Kinder sagten, sie haben keine Zeit.', 'Die Kinder sagten, sie habe keine Zeit.', 'Die Kinder sagten, sie hätte keine Zeit.'], correct: 0, points: 1, hint: 'Plural! Prüfe den Konjunktiv I „sie haben“.' },
                            { label: 'e)', type: 'choice', options: ['Wir wünschen euch alles Gute und viel Spaß!', 'Wir wünschen euch alles gute und viel Spaß!', 'Wir wünschen euch alles Gute und viel Spass!', 'Wir wünschen euch alles Gute und viel Spahs!'], correct: 0, points: 1 },
                            { label: 'f)', type: 'choice', options: ['Ihr solltet ihm die Maschine zeigen.', 'Ihr solltet iem die Maschine zeigen.', 'Ihr solltet ihm die Maschiene zeigen.', 'Ihr soltet ihm die Maschine zeigen.'], correct: 0, points: 1 }
                        ],
                        solution: [
                            '<strong>a)</strong> dass (Konjunktion) und das Buch (Artikel). <strong>b)</strong> Laufen (beim) · Musik.',
                            '<strong>c)</strong> isst (kurzes i → ss) · am liebsten (klein) · Nudeln.',
                            '<strong>d)</strong> sie hätten – Plural, „sie haben“ = Indikativ → Konjunktiv II.',
                            '<strong>e)</strong> alles Gute (nach „alles“ groß) · Spaß (langes a → ß).',
                            '<strong>f)</strong> ihm (ih) · Maschine (Fremdwort) · solltet (kurzes o → ll).'
                        ]
                    }
                ]
            }
        ];
