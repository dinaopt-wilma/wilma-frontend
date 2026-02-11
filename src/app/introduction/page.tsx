import {Footer} from "@/components/Footer/Footer";
import "@/app/introduction/styles.css";
import {Header} from "@/components/Header/Header";
import ExpandableParagraph from "@/components/ExpandableParagraph/ExpandableParagraph";

export default function Introduction() {
    return (
            <div className="introduction-page">
                <Header simple/>
                <div className="introduction-container">
                    <h1>Einführung</h1>
                    <h2>
                        Warum brauchen Unternehmen eine Wesentlichkeitsanalyse?:
                    </h2>
                    <ExpandableParagraph>
                        <p>
                            Unternehmen benötigen eine kontinuierliche doppelte Wesentlichkeitsanalyse, um die
                            wichtigsten Nachhaltigkeitsthemen im Bereich Umwelt, Soziales und Unternehmensführung
                            für ihr Unternehmen zu identifizieren und zu bewerten. Vorteile für Unternehmen sind
                            beispielsweise die Steigerung der Wettbewerbsfähigkeit, Verbesserung von Transparenz
                            und Vertrauenswürdigkeit sowie ein verbessertes Risiko- und Chancenmanagement.
                        </p>
                    </ExpandableParagraph>
                    <h2>
                        Vorbereitungen für die Wesentlichkeitsanalyse:
                    </h2>
                    <ExpandableParagraph>
                        <p>
                            Zu Beginn können im Rahmen einer Vorbereitungsphase optional organisatorische Basisdaten
                            für die Durchführung einer Wesentlichkeitsanalyse festgehalten werden. Das
                            Vorbereitungsmodul besteht aus Beschreibung des Unternehmensprofils, Benennung eines
                            Kernteams, Identifikation von Stakeholdern, Festlegung grober Zeit- und
                            Kommunikationsplan sowie Betrachtung Unternehmensanalyse und Umfeldanalyse. Ziel der
                            Vorbereitungen ist es, ein gemeinsames Verständnis für alle Mitwirkenden zu schaffen.
                            Der Vorbereitungsschritt unterstützt bei einem strukturierten Einstieg in den
                            Analyseprozess für die Nachhaltigkeitsberichterstattung. Über zwei Schaltflächen kann
                            der „Vorherige Schritt“ oder der „Nächste Schritt“ aufgerufen werden. Zum Hauptmenü
                            gelangen Sie über das WILMA-Icon. Dabei ist es nicht zwingend notwendig, alle Angaben
                            vollständig auszufüllen, da Informationen jederzeit zu einem späteren Zeitpunkt noch
                            ergänzt beziehungsweise bearbeitet werden können. Es empfiehlt sich jedoch die Inhalte
                            möglichst vollständig und frühzeitig einzutragen, da diese als Grundlage für die spätere
                            Auswertung und Dokumentation dienen.
                        </p>
                    </ExpandableParagraph>
                    <h2>
                        Schritt 1: Identifikation der wesentlichen Themen:
                    </h2>
                    <ExpandableParagraph>
                        <p>
                            In diesem Schritt geht es darum, herauszufinden, welche Nachhaltigkeitsthemen für das
                            Unternehmen relevant und nicht relevant sind. Die Themen sind in drei Hauptkategorien
                            unterteilt: Umwelt (E), Soziales (S) und Unternehmensführung (G). Zur Auswahl stehen
                            zwei Ansichten: zum einen die Listenansicht und die Voting-Ansicht. Die Listenansicht
                            eignet sich vor allem für eine strukturierte Vorgehensweise. Hier sind die Themen nach
                            den Kategorien geordnet und lassen sich gezielt abarbeiten. Ein Klick auf den kleinen
                            Pfeil neben einer Kategorie öffnet die zugehörige Themenliste. Dort können die Themen,
                            dann als relevant (✓) oder als nicht relevant (✕) eingestuft werden. In der
                            Voting-Ansicht hingegen erscheinen die Themen in einer zufälligen Reihenfolge. Diese
                            eignet sich besonders gut für partizipative Workshops. Hier können Themen nicht nur als
                            relevant (✓) oder nicht relevant (✕) eingestuft werden, sondern zusätzlich können sie
                            auch mit einem Fragezeichen „?“ markiert werden, wenn noch ein Diskussionsbedarf
                            besteht. Diese offenen Themen werden am Ende erneut angezeigt, sodass eine abschließende
                            Bewertung erfolgen kann. Am Ende müssen zwingend alle angezeigten Themen markiert worden
                            sein. Zusätzlich gibt es über Freitext-Felder die Möglichkeit Kommentare und Hinweise
                            zur Lieferkette einzutragen. Grundsätzlich empfiehlt es sich, zunächst eher mehr Themen
                            als relevant zu markieren, da diese in nachfolgenden Schritten problemlos wieder
                            entfernt werden können. Erklärungen zu den einzelnen Themen sind über das
                            Informationssymbol („i“) abrufbar. Die ausgewählten Themen werden rechts in einer
                            dynamischen Themenliste angezeigt: relevante Themen erscheinen fett, nicht relevante
                            Themen sind durchgestrichen. Durch einen Klick auf eines der Themen erscheint das Thema
                            erneut in der linken Themenliste, sodass eine nachträgliche Änderung ermöglicht wird.
                            Zudem kann eine visuelle Darstellung mit einem aktuellen Fokus aufgeklappt werden. Die
                            Fortschrittsanzeige zeigt darüber hinaus an, wie viele Themen bereits bewertet wurden.
                            Nach Abschluss der Identifikation der wesentlichen Themen besteht die Möglichkeit,
                            eigene unternehmensspezifische Themen hinzuzufügen.
                            <br/>Hinweis VSME: Hier können Sie zwischen dem Basismodul und dem umfassenden Modul
                            wählen.
                            Beide Optionen bieten das optionale hinzufügen von eigenen Themen. Beim umfassenden
                            Modul können Themen abgewählt werden.
                        </p>
                    </ExpandableParagraph>
                    <h2>
                        Schritt 2: Formulierung von IROs:
                    </h2>
                    <ExpandableParagraph>
                        <p>
                            Im zweiten Schritt werden zu den zuvor als relevant markierten Themen sogenannte IROs
                            formuliert, also Auswirkungen (Impacts), Risiken (Risks) und Chancen (Opportunities).
                            Das Ziel besteht darin, die Risiken und Chancen für das Unternehmen sowie deren
                            Auswirkungen darzustellen. Zunächst wird eine Kategorie (E, S oder G) ausgewählt,
                            woraufhin die in Schritt 1 ausgewählten relevanten Themen angezeigt werden. Durch
                            Anklicken eines Themas öffnet sich ein Texteingabefeld. Vor der Texteingabe wird
                            ausgewählt, ob es sich um eine Auswirkung, ein Risiko oder eine Chance handelt. Danach
                            wird der passende inhaltliche Text eingegeben und mit einem Klick auf das Plus-Symbol
                            gespeichert. Pro Thema können beliebig viele Einträge hinzugefügt werden. Im Sinne der
                            doppelten Wesentlichkeitsanalyse empfiehlt es sich mindestens eine Auswirkung, ein
                            Risiko und eine Chance zu formulieren. Bestehende IRO-Texte lassen sich bearbeiten,
                            indem man auf den Text klickt, oder löschen, indem man auf das Mülleimer-Symbol neben
                            dem Text klickt. Per Drag & Drop können die IROs auch beispielsweise von Risiko zu
                            Auswirkungen angepasst werden. Falls bei der Bearbeitung erkannt wird, dass ein Thema
                            doch nicht mehr relevant ist, kann es mit einem Klick auf das Mülleimer-Symbol auf der
                            linken Seite als nicht mehr relevant eingestuft werden. Zur Unterstützung steht eine
                            KI-gestützte Vorschlagsfunktion zur Verfügung, die mit automatisch hinterlegten Prompts
                            zu dem ausgewählten Thema passende KI-Vorschläge anbietet. Diese lassen sich über den
                            Button „Vorschläge einblenden” aktivieren. Nach kurzer Ladezeit erscheinen passende
                            Textvorschläge, die per Klick übernommen und anschließend individuell angepasst werden
                            können. Über den Button „Vorschläge verfeinern“ können weitere relevante Daten
                            eingegeben werden, um den Prompt zu verfeinern. Zu beachten ist, dass die KI-Vorschläge
                            lediglich Hilfestellungen anbieten und diese stets vor dem Hintergrund Ihres
                            Unternehmens kritisch hinterfragt werden sollten. Ebenso sollten keine vertraulichen
                            Daten eingegeben werden. Die Themen, zu denen bereits IROs formuliert wurden, färben
                            sich zwecks Übersichtlichkeit grün. Auch eine Fortschrittsanzeige steht hier wieder zur
                            Verfügung.
                        </p>
                    </ExpandableParagraph>
                    <h2>
                        Schritt 3: Bewertung von IROs:
                    </h2>
                    <ExpandableParagraph>
                        <p>
                            Im dritten Schritt werden die zuvor erstellten IROs anhand verschiedener Kriterien
                            bewertet. Dabei wird sowohl die Wirkung auf Umwelt und Gesellschaft (Inside-Out) als
                            auch die Bedeutung für das Unternehmen (Outside-In) betrachtet. Für jeden IRO-Typ
                            (Auswirkung, Risiko oder Chance) gibt es eigene hinterlegte Bewertungsschema. Durch
                            Klicken auf ein IRO wird das entsprechende Bewertungsschema geöffnet. Bei Chancen und
                            Risiken werden das potenzielle Ausmaß (Skala von 1 bis 5) und die
                            Eintrittswahrscheinlichkeit (in Prozent) angegeben. Bei den Auswirkungen kommen weitere
                            unterschiedliche Bewertungsdimensionen hinzu: Positiv, Negativ, Tatsächlich, Potenziell,
                            Ausmaß, Umfang, Schweregrad, Unabänderlichkeit und die Eintrittswahrscheinlichkeit. Eine
                            Legende erläutert die einzelnen Bewertungskriterien und -stufen. Zusätzlich können
                            Angaben zum Zeithorizont, zur Wertschöpfungskette und Kommentare zur Begründung der
                            Bewertung hinterlegt werden. Wie in den Schritten zuvor gibt es auch hier wieder eine
                            Fortschrittsanzeige, die darüber informiert, wie viele IROs bereits vollständig bewertet
                            wurden und bereits bewertete Themen werden zur Übersichtlichkeit grün hinterlegt.
                        </p>
                    </ExpandableParagraph>
                    <h2>
                        Schritt 4: Anzeigen der Wesentlichkeitsmatrix:
                    </h2>
                    <ExpandableParagraph>
                        <p>
                            Nach der Bewertung werden die Ergebnisse automatisch in einer dynamischen
                            Wesentlichkeitsmatrix dargestellt. Besonders wesentliche Themen befinden sich dabei im
                            oberen rechten Quadranten der Matrix. Über zwei dynamische Regler können die Unternehmen
                            eigenständig die Schwellenwerte für die Inside-Out- und Outside-In-Perspektiven auf
                            einer Skala von 1 bis 5 festlegen. Die Auswahl der Schwellenwerte muss dabei von den
                            Unternehmen zwingend in den vorgegebenen Kommentarfeldern begründet werden. Themen, die
                            außerhalb der definierten Schwellenwerte liegen, gelten als berichtspflichtig. Die
                            Matrix visualisiert die zentralen Ergebnisse der Bewertung. Zusätzlich kann die
                            Darstellung gefiltert werden, sodass einzelne Kategorien (E, S oder G) ein- oder
                            ausgeblendet werden können. Es ist empfehlenswert, die Ergebnisse der doppelten
                            Wesentlichkeitsanalyse zu überprüfen und zu validieren.
                            <br/>Hinweis VSME: Der Schwellenwert
                            ist für diesen ausgewählten freiwilligen Berichtsstandard hinfällig.
                        </p>
                    </ExpandableParagraph>
                    <h2>
                        Schritt 5: Zusammenfassung der Ergebnisse:
                    </h2>
                    <ExpandableParagraph>
                        <p>
                            Die Dokumentation bietet eine zusammenfassende Darstellung der Ergebnisse der
                            Wesentlichkeitsanalyse. Die Dokumentation kann dabei in drei verschiedenen Formaten
                            exportiert werden: Word (.docx), LaTeX (.tex) oder Markdown (.md). Der Export enthält
                            alle relevanten während der Bearbeitung erfassten Informationen, die für das Unternehmen
                            und ggf. den Wirtschaftsprüfer wichtig sind. In die Dokumentation können nach dem
                            Download unternehmensspezifische Grafiken und Inhalte jederzeit eingepflegt und
                            bearbeitet werden.
                        </p>
                    </ExpandableParagraph>
                    <h2>Nachhaltigkeitssteuerung</h2>
                    <ExpandableParagraph>
                        <p>
                            Nach Abschluss der doppelten Wesentlichkeitsanalyse unterstützt das
                            Nachhaltigkeitssteuerungsmodul auf Basis der doppelten Wesentlichkeitsanalyse dabei, die
                            Ergebnisse gezielt weiterzuverwenden. Es bietet Orientierung und Inspiration für die
                            weitere Bearbeitung und hilft Unternehmen, die nächsten Schritte strukturiert anzugehen.
                            Das Modul besteht aus den folgenden Themen: Ergebnisse und Best Practices, Check-Liste
                            zur Nachhaltigkeitsstrategie, einer Hilfestellung zum Risikomanagement der
                            identifizierten risikoreichen Themen, Informationen zur Verknüpfung mit diversen
                            weiteren Managementsystemen sowie einem Abschnitt zum weiteren Vorgehen. Es ist nicht
                            zwingend erforderlich, alle Angaben vollständig auszufüllen – Eingaben können jederzeit
                            ergänzt oder angepasst werden. Auch hier können über die zwei Schaltflächen der
                            „Vorherige Schritt“ oder „Nächste Schritt“ aufgerufen werden und das Hauptmenü über das
                            WILMA-Icon erreichen.
                        </p>
                    </ExpandableParagraph>
                </div>
                <Footer/>
            </div>
    )
}