import {useState} from "react"
import "@/components/FAQ/FAQ.css"

const questions = [
    {
        question: "Wie lange dauert die Durchführung einer doppelten Wesentlichkeitsanalyse mit WILMA?",
        answer: "Die Durchführung variiert stark und hängt von verschiedenen Faktoren, wie Unternehmensgröße, Ressourcen, " +
                "bereits vorhandene Datenlage, Anzahl und Verfügbarkeit von Stakeholdern etc. ab."
    },
    {
        question: "Wie oft ist eine Wesentlichkeitsanalyse durchzuführen?",
        answer: "Eine Wesentlichkeitsanalyse ist kein einmaliger Prozess und muss daher regelmäßig neu bewertet werden. " +
                "Empfohlen wird 1x jährlich oder bei wesentlichen Veränderungen im Unternehmen."
    },
    {
        question: "Wie erfolgt eine Aktualisierung der Wesentlichkeitsanalyse?",
        answer: "Bewertungen überprüfen, IROs aktualisieren, Zeithorizonte neu bestimmen etc."
    },
    {
        question: "Wie geht es weiter nach der Durchführung der Wesentlichkeitsanalyse?",
        answer: "Informationen hierzu finden Sie unter Punkt 3. Nachhaltigkeitssteuerung – Weiteres Vorgehen."
    },
    {
        question: "Gibt es eine Möglichkeit, sich mit anderen Unternehmen auszutauschen?",
        answer: "Über beispielsweise Branchenverbände und regionale themenspezifische Veranstaltungen können Sie sich " +
                "mit anderen Unternehmen austauschen. Auch eine Online-Recherche zu bereits veröffentlichten" +
                " Nachhaltigkeitsberichten nach den diversen Standards und durchgeführten Wesentlichkeitsanalysen können hilfreich sein."
    },
]

export default function FAQ() {
    const [visibleAnswers, setVisibleAnswers] = useState<Set<number>>(new Set())

    const toggleAnswer = (index: number) => {
        setVisibleAnswers(prev => {
            const next = new Set(prev)
            if (next.has(index)) {
                next.delete(index)
            } else {
                next.add(index)
            }
            return next
        })
    }

    return (
            <div className={"faq-container"}>
                <h2>Hinweise</h2>
                <p>
                    Bitte prüfen Sie zu Beginn, die für Ihr Unternehmen aktuell gültigen gesetzlichen Regelegungen im
                    Bereich der Nachhaltigkeitsberichterstattung. Selbstverständlich kann die Wesentlichkeitsanalyse
                    auch freiwillig durchgeführt werden.
                </p>

                {questions.map((item, index) => (
                        <div key={index}>
                            <h2>{item.question}</h2>
                            {visibleAnswers.has(index) ? (
                                    <>
                                        <p>{item.answer}</p>
                                        <button className={"answer-button"} onClick={() => toggleAnswer(index)}>
                                            Antwort ausblenden
                                        </button>
                                    </>
                            ) : (
                                    <button className={"answer-button"} onClick={() => toggleAnswer(index)}>
                                        Antwort anzeigen
                                    </button>
                            )}
                        </div>
                ))}
            </div>
    )
}