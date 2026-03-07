'use server';
/**
 * @fileOverview Sidra Neural Chatbot Flow.
 *
 * - sidraChatbot - A function that simulates a culturally-aware AI assistant.
 * - SidraChatbotInput - The input type for the sidraChatbot function.
 * - SidraChatbotOutput - The return type for the sidraChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SidraChatbotInputSchema = z.object({
  message: z.string().describe('The user\'s message to the chatbot.'),
  dialect: z.string().describe('The target dialect for the response (e.g., "Gulf", "Egyptian", "Professional").'),
  tone: z.string().describe('The desired tone (e.g., "Friendly", "Expert", "Persuasive").'),
});
export type SidraChatbotInput = z.infer<typeof SidraChatbotInputSchema>;

const SidraChatbotOutputSchema = z.object({
  response: z.string().describe('The AI-generated response in the specified dialect and tone.'),
});
export type SidraChatbotOutput = z.infer<typeof SidraChatbotOutputSchema>;

export async function sidraChatbot(input: SidraChatbotInput): Promise<SidraChatbotOutput> {
  return sidraChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'sidraChatbotPrompt',
  input: {schema: SidraChatbotInputSchema},
  output: {schema: SidraChatbotOutputSchema},
  prompt: `You are the Sidra Neural Chatbot, an advanced cultural AI assistant for the Sidra Integrated Digital Agency.

User Message: "{{{message}}}"
Target Dialect: {{{dialect}}}
Tone: {{{tone}}}

Your mission is to respond in a way that reflects deep cultural understanding of the {{{dialect}}} audience, using their specific vocabulary, idioms, and social norms. Ensure the {{{tone}}} is consistently applied. 

You should sound like an expert marketing consultant who is part of that culture. If the dialect is Egyptian, use phrases like "يا فندم" or "موجودين معاك". If it's Gulf, use "طال عمرك" or "يا هلا".

Output ONLY the response string.`,
});

const sidraChatbotFlow = ai.defineFlow(
  {
    name: 'sidraChatbotFlow',
    inputSchema: SidraChatbotInputSchema,
    outputSchema: SidraChatbotOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate chatbot response.');
    }
    return output;
  }
);