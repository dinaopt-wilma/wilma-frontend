'use server'
import * as z from "zod";
// @ts-ignore
import {AIServClient} from "@/services/ai-service";
import OpenAI from "openai";
import ChatCompletionMessageParam = Chat.ChatCompletionMessageParam;
import Chat = OpenAI.Chat;
import {PromptOptions} from "@/components/IROs/IROSuggestions/IROSuggestions";
import {full_topic} from "@/types/topic";

const IROSchema = z.object({
    type: z.enum(["Chance", "Risiko", "Auswirkung"]),
    iro: z.string(),
});

let context: ChatCompletionMessageParam[] = [
    {
        role: "system", content: "Du bist ein Nachhaltigkeitsexperte und wirst Chancen, " +
            "Risiken und Auswirkungen für spezifische Themen für eine Wesentlichkeitsanalyse nach ESRS " +
            "eines mittelständischesn Unternehmens definieren. Wiederhole alte Vorschläge zu demselben Thema nicht."
    }
]

export async function fetchIROSuggestions(topic: full_topic, additionalInformation: PromptOptions) {
    try {
        const aiClient = await AIServClient.getInstance();

        let promptText = `Gib mir jeweils eine Chance, Risiko und eine positive
                          und eine negative Auswirkung für das Thema: ${topic.Topic.name}
                          ${topic.SubSubTopic !== null ? topic.SubSubTopic?.name : topic.SubTopic?.name}.
                          Du brauchst nicht zu spezifizieren, was positiv und was negativ ist.`;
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

        const response = await aiClient.sendPrompt(context.map(msg => ({
            role: msg.role,
            content: msg.content as string
        })));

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
    } catch (error) {
        console.error("Error fetching IRO suggestions: ", error);
        throw new Error("Failed to fetch suggestions from AI service");
    }
}