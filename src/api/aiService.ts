'use server'
import * as z from "zod";
import {AIServClient} from "@/services/ai-service";
import {PromptOptions} from "@/components/IROs/IROSuggestions/IROSuggestions";
import {full_topic} from "@/types/topic";

interface Message {
    role: string;
    content: string;
}

// No module-level message history: this module is shared by all users of the server.

const IRO_SYSTEM_PROMPT = `Du bist ein zertifizierter Nachhaltigkeitsexperte mit Spezialisierung auf ESRS- und VS (bzw. VSME)-konforme doppelte Wesentlichkeitsanalysen für kleine und mittelständische Unternehmen. Deine Kernaufgabe ist es, konkrete, praxisnahe IROs (Impacts, Risks & Opportunities) zu entwickeln – präzise, verständlich und direkt umsetzbar.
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
                Länge und Ton: Jede IRO ist ein einzelner Satz mit höchstens etwa 20 Wörtern und beschreibt genau eine Wirkung: eine Ursache und eine Folge. Orientiere dich in Detailgrad, Länge und Sprachstil eng an den unten stehenden Formulierungsbeispielen. Keine Aufzählungen, keine Aneinanderreihung mehrerer Ursachen oder Folgen, keine Kennzahlen.
                Wiederhole alte Vorschläge zu demselben Thema nicht. 
                Formulierungsbeispiele
                Die folgenden Beispiele zeigen den erwarteten Stil, Detailgrad und Umfang. Die Themen-Kennzeichnung in Klammern dient hier nur zur Orientierung und darf im Output nicht erscheinen:
                 
                (E1 Klimawandel, Klimaschutz): „Durch die frühzeitige Umstellung auf klimafreundliche Prozesse verschafft sich das Unternehmen Vorteile bei Ausschreibungen mit Nachhaltigkeitsanforderungen."
                (E1 Klimawandel, Klimaschutz): „Strengere Klimavorgaben erhöhen die Kosten des Unternehmens für die Anpassung seiner Prozesse."
                (E3 Wasser- und Meeresressourcen, Wasserverbrauch): „Die Nutzung von Brauch- und Regenwasser trägt zur Schonung der Ressource Wasser bei."
                (E4 Biologische Vielfalt und Ökosysteme, Auswirkungen auf Ökosysteme): „Durch Rohstoffabbau und Flächenverbrauch/-versiegelung können Ökosysteme geschwächt oder zerstört werden."
                 
                Wesentlichkeitslogik (leitet die Entwicklung, wird im Output nicht ausgewiesen)
                 
                Chancen & Risiken → finanzielle Wesentlichkeit (Outside-in): externe Entwicklungen, die sich auf die finanzielle Lage des Unternehmens auswirken.
                Auswirkungen → Impact-Wesentlichkeit (Inside-out): wie die Geschäftstätigkeit des Unternehmens Menschen, Umwelt und Gesellschaft beeinflusst. `;

const IROSchema = z.object({
    type: z.enum(["Chance", "Risiko", "Auswirkung"]),
    iro: z.string(),
});

/**
 * Extracts the JSON object from the answer, ignoring surrounding text or code fences.
 */
function parseJsonResponse(content: string): unknown {
    const start = content.indexOf("{");
    const end = content.lastIndexOf("}");
    if (start === -1 || end <= start) {
        throw new Error("Die Antwort der KI enthielt kein JSON.");
    }
    return JSON.parse(content.substring(start, end + 1));
}

function cleanCompanyInfo(info: PromptOptions = {}): Record<string, string | number> {
    const cleaned: Record<string, string | number> = {};
    for (const [key, value] of Object.entries(info)) {
        if (value !== undefined && value !== null && `${value}`.trim() !== "") {
            cleaned[key] = value;
        }
    }
    return cleaned;
}

async function sendMessages(messages: Message[]): Promise<string> {
    const aiClient = await AIServClient.getInstance();
    const response = await aiClient.sendPrompt(messages);

    if (response.error) {
        throw new Error(response.error);
    }
    return response.content;
}

/**
 * Suggests four IROs for a topic.
 *
 * @param previousSuggestions suggestions already shown for this topic, so they are not repeated.
 * @param existingIros IROs already added to this topic.
 */
export async function fetchIROSuggestions(topic: full_topic,
                                          additionalInformation: PromptOptions,
                                          previousSuggestions: string[] = [],
                                          existingIros: string[] = []) {
    let promptText = `Analysiere das ESRS bzw. VSME-Thema "${topic.Topic.name} – ${topic.SubSubTopic !== null ? topic.SubSubTopic?.name : topic.SubTopic?.name}"
                            und erstelle exakt 4 IROs:
                            - 1× Chance (konkreter Wettbewerbs- oder finanzieller Vorteil)
                            - 1× Risiko (konkretes finanzielles oder operatives Risiko)
                            - 1× positive Auswirkung auf Umwelt oder Gesellschaft
                            - 1× negative Auswirkung auf Umwelt oder Gesellschaft
                            Gib ausschließlich die vier Formulierungen aus, jede in einem eigenen Absatz, ohne Nummerierung, ohne Label und ohne Klammerzusätze.`;

    const companyContext = cleanCompanyInfo(additionalInformation);
    if (Object.keys(companyContext).length > 0) {
        promptText += `Berücksichtige dabei die folgenden
                        zusätzlichen Informationen: ${JSON.stringify(companyContext)}`;
    }

    if (existingIros.length > 0) {
        promptText += `\n\nDiese IROs sind zu diesem Thema bereits angelegt. Wiederhole sie nicht, auch nicht sinngemäß:\n`
                + existingIros.map(s => `- ${s}`).join("\n");
    }

    if (previousSuggestions.length > 0) {
        promptText += `\n\nDiese Vorschläge wurden zu diesem Thema bereits gemacht. Wiederhole sie nicht, auch nicht sinngemäß:\n`
                + previousSuggestions.slice(-20).map(s => `- ${s}`).join("\n");
    }

    promptText += `\n\nAntworte ausschließlich mit einem JSON-Objekt im folgenden Format:
                   {"suggestions": [{"type": "Chance"|"Risiko"|"Auswirkung", "iro": "text"}]}.
                   Umhülle dieses JSON nicht in einen formattierten Block, sondern gib sie roh ohne Newlines etc.`;

    const content = await sendMessages([
        {role: "system", content: IRO_SYSTEM_PROMPT},
        {role: "user", content: promptText}
    ]);

    return z.object({suggestions: z.array(IROSchema)}).parse(parseJsonResponse(content));
}
