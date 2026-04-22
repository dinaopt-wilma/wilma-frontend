import Image from "next/image";

export default function Chapter5_1() {
    return (
            <div className="e-learning-chapter-container">
                <div>
                    <ul className="e-learning-list">
                        <li>
                            <b>Vorbereitungsphase</b> (Analyse von organisatorischen Basisdaten für die Durchführung
                            einer Wesentlichkeitsanalyse)
                        </li>
                        <li>
                            <b>Wesentlichkeitsanalyse</b>
                            <ul className="e-learning-list">
                                <li>Schritt 1: <b>Identifikation der wesentlichen Themen</b></li>
                                <li>Schritt 2: <b>Formulierung von IROs</b></li>
                                <li>Schritt 3: <b>Bewertung von IROs</b></li>
                                <li>Schritt 4: <b>Anzeigen der Wesentlichkeitsmatrix</b></li>
                                <li>Schritt 5: <b>Zusammenfassung der Ergebnisse</b></li>
                            </ul>
                        </li>
                        <li>
                            <b>Nachhaltigkeitssteuerung</b> (Weiterführende Hilfestellungen nach Abschluss der doppelten
                            Wesentlichkeitsanalyse z.B. im Bereich Nachhaltigkeitsstrategie, Risikomanagement,
                            Maßnahmenplan)
                        </li>
                    </ul>
                </div>
                <div>
                    <Image src={"/images/wilma/multitask.png"} alt={"WILMA"} width={700} height={700}/>
                </div>
            </div>
    );
}