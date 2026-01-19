import { OpenAI } from 'openai';
import dotenv from 'dotenv';
dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY as string,
});

export const generateCoverLetterText = async (
    greeting: string,
    resumeText: string,
    jobDescription: string,
    model: string
): Promise<string> => {
    const prompt = `
    Write a professional cover letter based on the following:
    
    - Greeting: "${greeting}"
    - Second paragraph: Express confidence as a strong candidate
    - End with contact info (phone/email)
    - Do NOT mention sponsorship, visa, or citizenship
    - Length: 350-400 words
    
    Resume:
    ${resumeText}
    
    Job Description:
    ${jobDescription}
    `;

    try {
        const response = await openai.chat.completions.create({
            model: model,
            messages: [
                { role: 'system', content: 'You are a helpful assistant that writes professional cover letters. Do NOT mention sponsorship, visa, or citizenship under any circumstances.' },
                { role: 'user', content: prompt }
            ],
            temperature: 0.5,
            max_tokens: 400,
        });

        // @ts-ignore
        const content = response.choices[0].message.content.trim();

        // Post-process to ensure restricted terms are not included
        const restrictedTerms = ['sponsorship', 'visa', 'citizenship'];
        for (const term of restrictedTerms) {
            if (content.toLowerCase().includes(term)) {
                throw new Error(`Generated content includes restricted term: "${term}"`);
            }
        }

        return content;
    } catch (error: any) {
        throw new Error(`Error generating cover letter: ${error.message}`);
    }
};