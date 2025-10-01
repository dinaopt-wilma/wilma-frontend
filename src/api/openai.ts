'use server'
import OpenAI from "openai";
import * as z from "zod";
import {zodResponseFormat} from "openai/helpers/zod";
import ChatCompletionMessageParam = Chat.ChatCompletionMessageParam;
import Chat = OpenAI.Chat;

const IROSchema = z.object({
    type: z.enum(["Chance", "Risiko", "Auswirkung"]),
    iro: z.string(),
});

let openai: OpenAI;
let context: ChatCompletionMessageParam[] = [
    {
        role: "system", content: "Du bist ein Nachhaltigkeitsexperte und wirst Chancen, " +
            "Risiken und Auswirkungen für spezifische Themen für eine Wesentlichkeitsanalyse nach ESRS " +
            "eines mittelständischesn Unternehmens definieren. Wiederhole alte Vorschläge zu demselben Thema nicht."
    }
]

if (process.env.OPENAI_API_KEY !== undefined) {
    openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY
    });
} else {
    console.log("No OpenAI API key present.")
}

export async function fetchIROSuggestions(topic: full_topic, additionalInformation: string) {
    if (!openai) {
        throw new Error("No OpenAI API key present.")
    }
    try {
        let promptText = `Gib mir jeweils eine Chance, Risiko und eine positive
                          und eine negative Auswirkung für das Thema: ${topic.Topic.name}
                          ${topic.SubSubTopic !== null ? topic.SubSubTopic?.name : topic.SubTopic?.name}.
                          Du brauchst nicht zu spezifizieren, was positiv und was negativ ist.`;
        if (additionalInformation.trim() !== "") {
            promptText +=  `Berücksichtige dabei die folgenden
                            zusätzlichen Informationen: ${additionalInformation}`;
        }
        context.push(
            {
                role: "user",
                content: promptText
            }
        )
        const response = await openai.beta.chat.completions.parse({
            model: "gpt-4o-2024-08-06",
            messages: context,
            response_format: zodResponseFormat(z.object({suggestions: z.array(IROSchema)}), 'iroResponse'),
        });

        if (response.choices[0] !== null && response.choices[0] !== undefined) {
            let responses: any[] | undefined = response.choices[0]?.message?.parsed?.suggestions

            if (responses !== undefined) {
                responses = responses.map((response) => {
                    return `${response.type}: ${response.iro}`;
                })

                context.push(
                    {
                        role: "system",
                        content: responses.toString()
                    }
                )
            }
        }

        return response.choices[0]?.message?.parsed;
    } catch (error) {
        console.error("Error fetching IRO suggestions: ", error);
        throw new Error("Failed to fetch suggestions from OpenAI");
    }
}
