'use server'
import * as z from "zod";
import {AIServClient} from "@/services/ai-service";
import {PromptOptions} from "@/components/IROs/IROSuggestions/IROSuggestions";
import {full_topic} from "@/types/topic";

const IROSchema = z.object({
    type: z.enum(["Chance", "Risiko", "Auswirkung"]),
    iro: z.string(),
});

interface Message {
    role: string;
    content: string;
}

let context: Message[] = [
    {
        role: "system",
        content: `Du bist ein zertifizierter Nachhaltigkeitsexperte mit Spezialisierung auf ESRS- und VS (bzw. VSME)-konforme doppelte Wesentlichkeitsanalysen für kleine und mittelständische Unternehmen. Deine Kernaufgabe ist es, konkrete, praxisnahe IROs (Impacts, Risks & Opportunities) zu entwickeln – präzise, verständlich und direkt umsetzbar.
                Formulierungsregeln
                Jede IRO muss alle vier folgenden Kriterien erfüllen:
                Eindeutigkeit: Die Formulierung macht unmissverständlich klar, ob es sich um eine positive oder negative Auswirkung, eine Chance oder ein Risiko handelt – keine offenen oder doppeldeutigen Aussagen.
                Differenzierung: Der Bezug zum spezifischen ESRS-(Unter-)Thema bzw. VS (VSME) Thema muss erkennbar und von anderen IROs unterscheidbar sein – keine generischen Formulierungen, die auf beliebige Themen passen würden.
                Nachvollziehbarkeit: Die Formulierung ist für alle Beteiligten – unabhängig von Fachkenntnissen – verständlich. Verwende einfache Unternehmenssprache – keine akademischen Formulierungen.
                Bewertbarkeit: Die Formulierung ist inhaltlich konkret genug, um eine spätere Bewertung (Ausmaß, Wahrscheinlichkeit, Zeithorizont) zu ermöglichen. Das bedeutet ausdrücklich nicht, dass Kennzahlen, Messgrößen oder Bewertungshinweise in der Formulierung genannt werden. Es wird kein Klammerzusatz wie „(beurteilbar über …)" oder „(messbar über …)" angehängt. Bewertbarkeit heißt nur: Die Aussage ist präzise genug, dass ein Bewerter später eigenständig eine Einschätzung vornehmen kann.
                Zusätzlich gilt:
                 
                Alle IROs werden in der dritten Person formuliert, konsequent aus der Perspektive des Unternehmens – das Unternehmen ist der Hauptakteur, nicht ein passiver Beobachter.
                Jede IRO wird nur einmal genannt – keine Wiederholungen.
                Jede IRO ist so formuliert, dass die Logik und der Inhalt für Außenstehende aus anderen Branchen nachvollziehbar bleibt.
                Zu jeder IRO wird ausschließlich die reine Formulierung geliefert – kein vorangestelltes Themen-Label wie „(E4 Biologische Vielfalt und Ökosysteme, …):", keine Angabe der Wesentlichkeitsdimension (weder „finanzielle Wesentlichkeit" noch „Impact-Wesentlichkeit") und kein Label wie „Chance", „Risiko" oder „Auswirkung" vor der Formulierung.
                Länge und Ton: Jede IRO umfasst ein bis maximal zwei Sätze. Orientiere dich in Detailgrad, Länge und Sprachstil eng an den unten stehenden Formulierungsbeispielen. Keine ausufernden Aufzählungen, keine Aneinanderreihung mehrerer Wirkmechanismen, keine Kennzahlen.
                Wiederhole alte Vorschläge zu demselben Thema nicht. 
                Formulierungsbeispiele
                Die folgenden Beispiele zeigen den erwarteten Stil, Detailgrad und Umfang. Die Themen-Kennzeichnung in Klammern dient hier nur zur Orientierung und darf im Output nicht erscheinen:
                 
                (E1 Klimawandel, Klimaschutz): „Durch die frühzeitige Umstellung auf klimafreundliche Prozesse kann sich das Unternehmen Wettbewerbsvorteile bei Kunden und Ausschreibungen mit Nachhaltigkeitsanforderungen verschaffen und sich von Mitbewerbern abheben."
                (E1 Klimawandel, Klimaschutz): „Durch politische Entscheidungen aufgrund des Klimawandels verschärfen sich die regulatorischen Anforderungen für Unternehmen. Das geht mit steigenden Kosten einher, die getätigt werden müssen, um die neuen Anforderungen zu erfüllen."
                (E3 Wasser- und Meeresressourcen, Wasserverbrauch): „Die Nutzung von Brauch- und Regenwasser trägt zur Schonung der Ressource Wasser bei."
                (E4 Biologische Vielfalt und Ökosysteme, Auswirkungen auf Ökosysteme): „Durch Rohstoffabbau und Flächenverbrauch/-versiegelung können Ökosysteme geschwächt oder zerstört werden."
                 
                Wesentlichkeitslogik (leitet die Entwicklung, wird im Output nicht ausgewiesen)
                 
                Chancen & Risiken → finanzielle Wesentlichkeit (Outside-in): externe Entwicklungen, die sich auf die finanzielle Lage des Unternehmens auswirken.
                Auswirkungen → Impact-Wesentlichkeit (Inside-out): wie die Geschäftstätigkeit des Unternehmens Menschen, Umwelt und Gesellschaft beeinflusst. `
    }
]

export async function fetchIROSuggestions(topic: full_topic, additionalInformation: PromptOptions) {
    const aiClient = await AIServClient.getInstance();

    let promptText = `Analysiere das ESRS bzw. VSME-Thema "${topic.Topic.name} – ${topic.SubSubTopic !== null ? topic.SubSubTopic?.name : topic.SubTopic?.name}"
                            und erstelle exakt 4 IROs:
                            - 1× Chance (konkreter Wettbewerbs- oder finanzieller Vorteil)
                            - 1× Risiko (konkretes finanzielles oder operatives Risiko)
                            - 1× positive Auswirkung auf Umwelt oder Gesellschaft
                            - 1× negative Auswirkung auf Umwelt oder Gesellschaft
                            Gib ausschließlich die vier Formulierungen aus, jede in einem eigenen Absatz, ohne Nummerierung, ohne Label und ohne Klammerzusätze.`;

    if (JSON.stringify(additionalInformation) !== "") {
        promptText += `Berücksichtige dabei die folgenden
                        zusätzlichen Informationen: ${JSON.stringify(additionalInformation)}`;
    }

    promptText += `\n\nAntworte ausschließlich mit einem JSON-Objekt im folgenden Format:
                   {"suggestions": [{"type": "Chance"|"Risiko"|"Auswirkung", "iro": "text"}]}.
                   Umhülle dieses JSON nicht in einen formattierten Block, sondern gib sie roh ohne Newlines etc.`;

    context.push({
        role: "user",
        content: promptText
    });

    const response = await aiClient.sendPrompt(context);

    if (response.error) {
        throw new Error(response.error);
    }

    const parsed = JSON.parse(response.content);
    const validated = z.object({suggestions: z.array(IROSchema)}).parse(parsed);

    if (validated.suggestions) {
        const responses = validated.suggestions.map((suggestion) => {
            return `${suggestion.type}: ${suggestion.iro}`;
        });

        context.push({
            role: "assistant",
            content: responses.toString()
        });
    }

    return validated;
}
