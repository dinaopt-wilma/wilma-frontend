import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faGripLines, faPlus} from "@fortawesome/free-solid-svg-icons";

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
                        Hier werden die zuvor gewählten Themen angezeigt. Sie können durch einen Klick gewählt werden. <br/>
                        Themen, bei denen bereits IROs definiert sind, werden grün angezeigt. <br/>
                        Themen ohne IROs können hier durch einen Klick auf den Papierkorb wieder gelöscht werden. <br/>
                    </div>
            )
        },
        {
            target: '.iro-list',
            content: (
                    <div>
                        Hier werden bereits hinzugefügte IROs angezeigt. Sie können nachträglich durch einen Klick
                        auf das Textfeld bearbeitet oder durch Klick auf den Papierkorb gelöscht werden. <br/><br/>

                        Falls Sie sich mit dem IRO-Kategorie vertan haben (z.B. Chance statt Risiko gewählt), können Sie
                        die IROs nachträglich verschieben, in dem Sie das <FontAwesomeIcon icon={faGripLines}/> Icon
                        halten und den Eintrag entsprechend verschieben.
                    </div>
            )
        },
        {
            target: '.iro-input',
            content: (
                    <div>
                        Hier können Sie selbst neue IROs definieren. Der Dropdown links definiert den IRO-Kategorie
                        (Chance, Risiko oder Auswirkung). Ein Klick auf <FontAwesomeIcon icon={faPlus}/> fügt das IRO
                        schließlich hinzu.
                    </div>
            )
        },
        {
            target: '.ai-suggestions',
            content: (
                    <div>
                        Hier können Sie - sofern Ihr Administrator dies eingerichtet hat - KI-Vorschläge für IROs
                        angezeigt bekommen, modifizieren und übernehmen. <br/><br/>

                        Bitte bedenken Sie, dass Sprachmodelle Fehler machen und lediglich eine Hilfestellung bieten.
                        Sie sollten jeden Vorschlag im Voraus kritisch hinterfragen.
                    </div>
            )
        }
    ]
}