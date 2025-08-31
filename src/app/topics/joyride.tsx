export const topicsJoyride = {
    steps: [
        {
            target: 'body',
            content: (
                    <div>
                        Hallo! Dieser Assistent wird Ihnen dabei helfen, geeignete Themen für die
                        Wesentlichkeitsanalyse zu finden.
                    </div>
            ),
            disableBeacon: true,
        },
        {
            target: '.topic-tree',
            content: (
                    <div>
                        Hier werden alle der ESRS AR16 Themen aufgelistet. <br/>
                        Diese sind jeweils in eigene Spalten nach E, S und G unterteilt und können durch einen
                        Klick auf den Pfeil aufgeklappt werden. Nutzen Sie die jeweiligen Symbole,
                        um die Themen zu identifizieren. <br/>
                        Zusätzlich können Sie Hinweise zur Wertschöpfungskette und optional Kommentare eintragen, die
                        wichtig für Ihre Dokumentation und die Wirtschaftsprüfer sind. <br/>
                        Die gemachten Angaben werden gespeichert - Sie können also zwischendurch aufhören und später
                        weitermachen. Wichtig: Sie müssen alle Themen identifizieren. Dabei können in den nachfolgenden
                        Schritten Themen wieder nachträglich aussortiert werden. Zudem haben Sie die Möglichkeit, in
                        einem nächsten Schritt eigene unternehmensspezifische Themen hinzuzufügen.
                    </div>
            ),
            width: '50%',
        },
        {
            target: '.topic-tree',
            content: (
                    <div>
                        Hinweis zur Wertschöpfungskette: <br/>
                        Bitte betrachten Sie die gesamte Wertschöpfungskette (Vorgelagert (Lieferanten),
                        Eigene direkte Wertschöpfung, Nachgelagert (Kunden)) Ihres Unternehmens.
                    </div>
            )
        },
        {
            target: '.method-choice',
            content: (
                    <div>
                        Hier können Sie zwischen zwei Ansichten wechseln: Liste und Voting.
                    </div>
            )
        },
        {
            target: '#method-choice-list',
            content: (
                    <div>
                        In der Listen-Ansicht werden Ihnen die Themen der AR16 des ESRS sortiert nach den Bereichen
                        Environment, Social und Governance angezeigt. Die wesentlichen Themen können mit einem Häkchen
                        akzeptiert werden und mit einem Kreuzchen aussortiert werden. Sie können jederzeit in die
                        Voting-Ansicht und auch wieder zurück in die Listen-Ansicht wechseln.
                    </div>
            )
        },
        {
            target: '#method-choice-voting',
            content: (
                    <div>
                        In der Voting-Ansicht werden Ihnen fünf zufällig ausgewählte Themen der AR16 des ESRS aus den
                        Bereichen Environment, Social und Governance angezeigt. Zusätzlich zum Häkchen und Kreuzchen
                        haben Sie die Möglichkeit, das Thema mit einem Fragezeichen zu markieren. Dieses Thema wird
                        zunächst in den Hintergrund gestellt und zu einem späteren Zeitpunkt wieder angezeigt. Die
                        Voting-Ansicht ist ideal für einen gemeinsamen, interaktiven Workshop. Sie können jederzeit in
                        die Listen-Ansicht und auch wieder zurück in die Voting-Ansicht wechseln.
                    </div>
            )
        },
        {
            target: '.choice-list',
            content: (
                    <div>
                        Hier werden bereits identifizierte Themen angezeigt. <b>Fette</b> Schrift bedeutet, dass das
                        Thema mit einem &apos;ja&apos; und <s>durchgestrichen</s>, dass das Thema mit
                        einem &apos;nein&apos; bewertet wurde.
                        Durch einen Klick auf ein Thema können Sie die Wahl rückgängig machen - es wird dann von
                        der Liste verschwinden und wieder bei der Themenübersicht auftauchen.
                    </div>
            ),
            placement: 'top',
        },
        {
            target: '.plot-wrapper',
            content: (
                    <div>
                        Hier können Sie ein Diagramm aus- und einblenden, das zeigt, wie viele Themen aus den drei
                        Oberbegriffen
                        gewählt wurden.
                        Es soll Ihnen zeigen, ob Ihr aktueller Schwerpunkt eher bei E, S oder G liegt.
                    </div>
            ),
            placement: 'top'
        },
    ]
};