const apiKey = process.env.NAVY_AI_API_KEY;

/*
 * Using Navy AI API with GPT-5 model
 */

import axios from 'axios';

const API_URL = 'https://api.navy/v1/chat/completions';

const model = "gpt-5"; // Changed from gemini-1.5-pro-latest to gpt-5

const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 64,
    maxTokens: 8192, // Changed from maxOutputTokens to maxTokens
    responseMimeType: "text/plain",
};

const safetySettings = [
    {
        category: "HARM_CATEGORY_HARASSMENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
    },
    {
        category: "HARM_CATEGORY_HATE_SPEECH",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
    },
    {
        category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
    },
    {
        category: "HARM_CATEGORY_DANGEROUS_CONTENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
    },
];

async function run(prompt) {
    try {
        const response = await axios.post(
            API_URL,
            {
                model: model,
                messages: [
                    {
                        role: "user",
                        content: prompt,
                    }
                ],
                temperature: generationConfig.temperature,
                top_p: generationConfig.topP,
                max_tokens: generationConfig.maxTokens,
            },
            {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
            }
        );
        
        console.log(response.data.choices[0].message.content);
        return response.data.choices[0].message.content;
    } catch (error) {
        console.error("Error calling Navy AI API:", error);
        throw error;
    }
}

export default run;