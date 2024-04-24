export const joyrideState = {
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
                    Hier werden alle Themen aufgelistet. Klappen Sie den gewünschten Bereich aus und nutzen Sie
                    die Knöpfe, um die Themen zu bewerten. Die Wahl kann nachträglich geändert werden.
                </div>
            ),
            placement: 'right',
            width: '50%',
        },
        {
            target: '.choice-list',
            content: (
                <div>
                    Hier werden bereits bewertete Themen angezeigt. <b>Fette</b> Schrift bedeutet, dass das Thema mit
                    einem &apos;ja&apos; und <s>durchgestrichen</s>, dass das Thema mit einem &apos;nein&apos; bewertet wurde.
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
                    Hier können Sie eine Statistik einblenden, die zeigt, wie viele Themen aus den drei Oberbegriffen
                    gewählt wurden.
                    Sie soll Ihnen zeigen, ob ihr aktueller Schwerpunkt eher bei ökonomische, ökologischen oder
                    sozialen Zielen liegt.
                </div>
            ),
            placement: 'top'
        },
        {
            target: 'body',
            content: (
                <div>
                    Die Bewertungen werden gespeichert - Sie können also zwischendurch aufhören und später weitermachen.
                    Wenn Sie fertig sind, klicken Sie auf &quot;Themen übernehmen&quot; - sie werden dann in den Wizard
                    übertragen.
                </div>
            )
        }
    ]
};