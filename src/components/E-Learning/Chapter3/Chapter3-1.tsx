import {faArrowRight} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import "@/components/E-Learning/Chapter3/Chapter3-1.css"

export default function Chapter3_1() {

    const iroItems = [
        {letter: "I", label: "mpacts (Auswirkungen)"},
        {letter: "R", label: "isks (Risiken)"},
        {letter: "O", label: "pportunities (Chancen)"},
    ];

    return (
            <div className="e-learning-chapter-container">

                <div>
                    <ul className="e-learning-list">
                        <li>Identifikation und Formulierung von IROs zu den in Schritt 1 als relevant eingestuften
                            Themen
                        </li>
                        <li>Unterstützt bei einer systematischen Analyse</li>
                        <li>
                            Für jedes Thema werden die drei Punkte beschrieben
                            <ul className="e-learning-list">
                                <li>
                                    Potenzielle positive finanzielle Entwicklungen für das Unternehmen
                                    <FontAwesomeIcon icon={faArrowRight}/> <span className={"color-green"}>Chancen</span>
                                </li>
                                <li>
                                    Potenzielle negative finanzielle Konsequenzen für das Unternehmen
                                    <FontAwesomeIcon icon={faArrowRight}/> <span className={"color-green"}>Risiken</span>
                                </li>
                                <li>
                                    Die positiven oder negativen Effekte des Unternehmens auf externe Faktoren, wie zum
                                    Beispiel Umwelt und Gesellschaft<FontAwesomeIcon icon={faArrowRight}/>
                                    <span className={"color-green"}>Auswirkungen</span>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>

                <div className={"chapter3-1-iro-container"}>
                    {iroItems.map(({letter, label}) => (
                            <div
                                    key={letter}
                                    className={"chapter3-1-iro-item"}
                            >
                                <b>{letter}</b>{label}
                            </div>
                    ))}
                </div>

            </div>
    );
}