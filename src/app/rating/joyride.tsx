export const ratingJoyride = {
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
            target: '.area-header',
            content: (
                    <div>
                        Hier kann wie gewohnt zwischen den einzelnen Bereichen (E, S und G) gewechselt werden.
                    </div>
            )
        },
        {
            target: '.iro-rating-sidebar',
            content: (
                    <div>
                        Hier werden die zuvor definierten IROs angezeigt. Sie können durch einen Klick ausgewählt
                        werden. <br/>
                        Bereits bewertete IROs werden grün angezeigt. <br/>
                        Sind alle IROs eines Themas bewertet, so wird auch das Thema grün angezeigt.
                    </div>
            )
        },
        {
            target: '.rating-field-wrapper',
            content: (
                    <div>
                        Hier wird die eigentliche Bewertung vorgenommen. Optionale Felder sind als solche
                        gekennzeichnet. <br/>
                        Die Art der Bewertung (1-5 oder 1-100%) ist jeweils im Platzhalter angegeben.
                    </div>
            )
        },
        {
            target: '.rating-legend-wrapper',
            content: (
                    <div>
                        Sollten die jeweiligen Bewertungen oder Begriffe unklar sein, so können sie hier nachgeschaut
                        werden.
                    </div>
            )
        }
    ]
};