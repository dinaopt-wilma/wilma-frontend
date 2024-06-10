export const joyrideState = {
    steps: [
        {
            target: 'body',
            content: (
                <div>
                    Hallo! Dieser Assistent wird Ihnen dabei helfen, die gewählten Themen zu bewerten.
                </div>
            ),
            disableBeacon: true,
        },
        {
            target: '.topics-main',
            content: (
                <div>
                    Hier werden alle Themen aufgelistet. Bereits bewertete Themen sind eingeklappt. <br />
                    Muss eine Angabe nicht gemacht werden, so ist das Feld leer und nicht anklickbar.
                </div>
            ),
            placement: 'bottom',
            width: '50%',
        },
        {
            target: 'body',
            content: (
                <div>
                    Die Bewertungen werden gespeichert - Sie können also zwischendurch aufhören und später weitermachen.
                    Sobald alle Themen bewertet wurden, wird das weitere Vorgehen erklärt.
                </div>
            )
        }
    ]
};