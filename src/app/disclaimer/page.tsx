import {Footer} from "@/components/Footer/Footer";
import "@/app/disclaimer/styles.css"
import {Header} from "@/components/Header/Header";

export default function Disclaimer() {
    return (
            <div className="disclaimer">
                <Header simple/>
                <div className="disclaimer-container">
                    <h1>Disclaimer</h1>

                    <h3>Haftungsbeschränkung für Inhalte des Tools:</h3>
                    <p>
                        Das Projektteam DiNaOpt4KMU übernimmt keine Haftung auf Aktualität, Richtigkeit und
                        Vollständigkeit der auf dieser Webseite zur Verfügung gestellten Inhalte.
                    </p>

                    <h3>Haftung für ausgehende Links:</h3>
                    <p>
                        Das Projektteam DiNaOpt4KMU verlinkt innerhalb des Tools auf fremde Webseiten, durch diese
                        sogenannten Hyperlinks wird der Anwendende direkt auf die fremde Webseiten geleitet. Das Setzen
                        dieser Links bedeutet nicht, dass sich das Projektteam DiNaOpt4KMU die hinter dem Link liegenden
                        Inhalte zu eigen macht.
                    </p>

                    <h3>Urheberrechte:</h3>
                    <p>
                        Wilma und alle damit verbundenen Inhalte unterliegen dem deutschen Urheberrecht.
                    </p>

                    <h3>Datenschutz:</h3>
                    <p>
                        Das Tool kann grundsätzlich ohne Eingabe von personenbezogenen Daten genutzt werden. Optional
                        ist die Eingabe in den Modulen der Vorbereitungsphase und in den Modulen der
                        Nachhaltigkeitssteuerung. Auch ohne Eingabe dieser Daten kann die Wesentlichkeitsanalyse
                        durchgeführt werden.
                        Zudem weisen wir ausdrücklich darauf hin, dass wir kein Interesse an internen Unternehmensdaten
                        haben.
                    </p>
                </div>
                <Footer/>
            </div>
    );
}
