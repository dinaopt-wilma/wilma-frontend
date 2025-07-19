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
                        Hier werden alle Themen aufgelistet. <br/>
                        Diese sind jeweils in eigene Karten unterteilt. Nutzen Sie die jeweiligen Symbole, um die Themen zu
                        bewerten.
                    </div>
            ),
            width: '50%',
        },
        {
            target: '.topic-tree',
            content: (
                    <div>
                        Hinweis zur Lieferkette: <br/>
                        Bitte betrachten Sie die gesamte Lieferkette / Wertschöpfungskette (vorgelagerte als auch
                        nachgelagerte Aktivitäten) Ihres Unternehmens. Sie können hier einen Hinweis zur Lieferkette
                        eintragen. <br/> <br/>
                        Sie können zusätzliche Kommentare oder auch Hinweise hinterlegen, die wichtig für Ihre
                        Dokumentation und die Wirtschaftsprüfer sind. Diese sind optional.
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
                        Environment, Social und Governance angezeigt. Die wesentlichen Themen können mit einem Häckchen
                        akzeptiert werden und mit einem Kreuzchen aussortiert werden. Sie können jederzeit in die
                        Voting-Ansicht wechseln.
                    </div>
            )
        },
        {
            target: '#method-choice-voting',
            content: (
                    <div>
                        In der Voting-Ansicht werden Ihnen fünf zufällig ausgewählte Themen der AR16 des ESRS aus den
                        Bereichen Environment, Social und Governance angezeigt. Zusätzlich zum Häckchen und Kreuzchen
                        haben Sie die Möglichkeit, das Thema mit einem Fragezeichen zu markieren. Dieses Thema wird
                        zunächst in den Hintergrund gestellt und zu einem späteren Zeitpunkt wieder angezeigt. Die
                        Voting-Ansicht ist ideal für einen gemeinsamen, interaktiven Workshop. Sie können jederzeit in
                        die Listen-Ansicht wechseln.
                    </div>
            )
        },
        {
            target: '.choice-list',
            content: (
                    <div>
                        Hier werden bereits bewertete Themen angezeigt. <b>Fette</b> Schrift bedeutet, dass das Thema
                        mit
                        einem &apos;ja&apos; und <s>durchgestrichen</s>, dass das Thema mit
                        einem &apos;nein&apos; bewertet
                        wurde.
                        Durch einen Klick auf ein Thema können Sie die Wahl rückgängig machen - es wird dann von
                        der Liste verschwinden und wieder bei der Bewertung auftauchen.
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
        {
            target: 'body',
            content: (
                    <div>
                        Die Bewertungen werden gespeichert - Sie können also zwischendurch aufhören und später
                        weitermachen.
                        Sobald alle Themen bewertet wurden, wird das weitere Vorgehen erklärt.
                        In den nachfolgenden Schritten können Themen auch noch nachträglich aussortiert werden.
                    </div>
            )
        }
    ]
};