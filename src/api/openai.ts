'use server'
import OpenAI from "openai";
import * as z from "zod";
import {zodResponseFormat} from "openai/helpers/zod";

const IROSchema = z.object({
    type: z.enum(["Chance", "Risiko", "Auswirkung"]),
    iro: z.string(),
});

let openai: OpenAI;

if (process.env.OPENAI_API_KEY !== undefined) {
    openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY
    });
} else {
    console.log("No OpenAI API key present.")
}

export async function fetchIROSuggestions(topic: full_topic) {
    if (!openai) {
        throw new Error("No OpenAI API key present.")
    }
    try {
        const response = await openai.beta.chat.completions.parse({
            model: "gpt-4o-2024-08-06",
            messages: [
                {
                    role: "system", content: "Du bist ein Nachhaltigkeitsexperte und wirst Chancen, " +
                        "Risiken und Auswirkungen für spezifische Themen für eine Wesentlichkeitsanalyse nach ESRS" +
                        "eines mittelständischesn Unternehmens definieren."
                },
                {
                    role: "user",
                    content: `Gib mir jeweils drei Chancen, Risiken und Auswirkungen für das Thema: 
                    ${topic.Topic.name} ${topic.SubSubTopic !== null ? topic.SubSubTopic.name : topic.SubTopic.name}`
                },
            ],
            response_format: zodResponseFormat(z.object({suggestions: z.array(IROSchema)}), 'iroResponse'),
        });

        return response.choices[0]?.message?.parsed;
    } catch (error) {
        console.error("Error fetching IRO suggestions: ", error);
        throw new Error("Failed to fetch suggestions from OpenAI");
    }
}
