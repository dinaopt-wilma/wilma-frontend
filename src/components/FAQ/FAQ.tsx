import "@/components/FAQ/FAQ.css"
import {questions} from "@/components/FAQ/FAQData";

export default function FAQ() {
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
                            <p>{item.answer}</p>
                        </div>
                ))}
            </div>
    )
}