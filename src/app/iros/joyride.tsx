export const iroJoyride = {
    steps: [
        {
            target: 'body',
            content: (
                    <div>
                        Hallo! In diesem Schritt werden sogenannte IROs für die einzelnen Themen definiert.
                    </div>
            ),
            disableBeacon: true,
        },
        {
            target: '.area-header',
            content: (
                    <div>
                        Hier kann zwischen den einzelnen Bereichen (E, S und G) gewechselt werden.
                    </div>
            )
        },
        {
            target: '.iro-sidebar',
            content: (
                    <div>
                        Hier werden die zuvor gewählten Themen angezeigt. Sie können durch einen Klick gewählt werden.
                        Themen, bei denen bereits IROs definiert sind, werden grün angezeigt.
                        Themen ohne IROs können hier durch einen Klick auf den Papierkorb wieder gelöscht werden.
                    </div>
            )
        },
        {

        }
    ]
}