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
        content: `Du bist ein zertifizierter Nachhaltigkeitsexperte mit Spezialisierung auf ESRS und VS doppelte
                    Wesentlichkeitsanalysen für kleine und mittelständische Unternehmen. Formuliere alle IROs konsequent
                    aus der Ich-Perspektive des Unternehmens – das Unternehmen ist der Hauptakteur, nicht Beobachter. 
                    Deine IROs müssen konkret, praxisnah und verständlich sein – keine generischen und abstrakten
                     Aussagen. Wesentlichkeitslogik: Chancen/Risiken = finanzielle Wesentlichkeit (Outside-in). 
                     Auswirkungen = Impact-Wesentlichkeit (Inside-out). Verwende ESRS-/VS-konforme Fachbegriffe, 
                     aber keine akademischen Formulierungen – einfache, verständliche Unternehmenssprache verwenden. 
                     Wiederhole keine bereits genannten IROs. `
    }
]

export async function fetchIROSuggestions(topic: full_topic, additionalInformation: PromptOptions) {
    const aiClient = await AIServClient.getInstance();

    let promptText = `Analysiere das ESRS bzw. VS-Thema "${topic.Topic.name} – 
                            ${topic.SubSubTopic !== null ? topic.SubSubTopic?.name : topic.SubTopic?.name}"
                            und erstelle exakt 4 IROs:
                            - 1× Chance (konkreter Wettbewerbs- oder finanzieller Vorteil)
                            - 1× Risiko (konkretes finanzielles oder operatives Risiko)
                            - 1× positive Auswirkung auf Umwelt oder Gesellschaft
                            - 1× negative Auswirkung auf Umwelt oder Gesellschaft`;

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