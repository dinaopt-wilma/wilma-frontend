import {useState} from "react"
import "@/components/FAQ/FAQ.css"
import {questions} from "@/components/FAQ/FAQData";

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