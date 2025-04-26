import {Footer} from "@/components/Footer/Footer";
import SimpleHeader from "@/components/SimpleHeader/SimpleHeader";

export default function Disclaimer() {
    return (
            <div className="disclaimer min-h-screen flex flex-col">
                <SimpleHeader/>
                <div className="about-wilma container mx-auto p-6 max-w-m text-justify">
                    <h2 className="text-5xl font-bold mb-4">Disclaimer</h2>

                    <h3 className="font-bold">Haftungsbeschränkung für Inhalte des Tools:</h3>
                    <p className={"mb-8 text-2xl"}>
                        Das Projektteam DiNaOpt4KMU übernimmt keine Haftung auf Aktualität, Richtigkeit und
                        Vollständigkeit
                        der auf dieser Webseite zur Verfügung gestellten Inhalte.
                    </p>

                    <h3 className="font-bold">Haftung für ausgehende Links:</h3>
                    <p className={"mb-8 text-2xl"}>
                        Das Projektteam DiNaOpt4KMU verlinkt innerhalb des Tools auf fremde Websites, durch diese
                        sogenannten Hyperlinks wird der Nutzer direkt auf die fremde Webseite geleitet. Das Setzen
                        dieser
                        Links bedeutet nicht, dass sich das Projektteam DiNaOpt4KMU die hinter dem Link liegenden
                        Inhalte zu
                        eigen macht.
                    </p>

                    <h3 className="font-bold">Urheberrechte:</h3>
                    <p className={"mb-8 text-2xl"}>
                        Wilma und alle damit verbundenen Inhalte unterliegen dem deutschen Urheberrecht.
                    </p>

                    <h3 className="font-bold">Datenschutz:</h3>
                    <p className={"mb-8 text-2xl"}>
                        Das Tool kann grundsätzlich ohne Eingabe von personenbezogenen Daten genutzt werden.
                        Optional ist die Eingabe des Kernteams. Auch ohne Eingabe des Kernteams kann die Wesentlichkeitsanalyse durchgeführt werden. <br/>
                        Zudem weisen wir ausdrücklich darauf hin, dass wir kein Interesse an internen Unternehmensdaten
                        haben.
                    </p>
                </div>
                <Footer/>
            </div>
    );
}
