'use server';
/**
 * @fileOverview An AI assistant flow for generating role-specific content.
 *
 * - generateRoleSpecificContent - A function that generates content tailored to a user's role and needs.
 * - GenerateRoleSpecificContentInput - The input type for the generateRoleSpecificContent function.
 * - GenerateRoleSpecificContentOutput - The return type for the generateRoleSpecificContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the GlobalRole enum as a Zod enum for validation
const GlobalRoleSchema = z.enum([
  "FREELANCER",
  "STUDENT",
  "SIDRA_COUNCIL",
  "ALSUNIST",
  "SHOP_OWNER",
  "COMPANY_ADMIN",
  "EMPLOYEE",
  "ADMIN"
]).describe('The global role of the user requesting content generation.');

const GenerateRoleSpecificContentInputSchema = z.object({
  userRole: GlobalRoleSchema,
  contentType: z.string().describe('The type of content to generate (e.g., "product description", "marketing copy", "task breakdown", "email").'),
  details: z.string().describe('Detailed information or context for the content generation request, such as product features, target audience, or task specifics.'),
});
export type GenerateRoleSpecificContentInput = z.infer<typeof GenerateRoleSpecificContentInputSchema>;

const GenerateRoleSpecificContentOutputSchema = z.object({
  generatedContent: z.string().describe('The AI-generated content tailored to the user\'s role and request.'),
});
export type GenerateRoleSpecificContentOutput = z.infer<typeof GenerateRoleSpecificContentOutputSchema>;

export async function generateRoleSpecificContent(input: GenerateRoleSpecificContentInput): Promise<GenerateRoleSpecificContentOutput> {
  return generateRoleSpecificContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRoleSpecificContentPrompt',
  input: {schema: GenerateRoleSpecificContentInputSchema},
  output: {schema: GenerateRoleSpecificContentOutputSchema},
  prompt: `You are an intelligent AI content assistant, highly skilled in adapting your writing style and focus to a user's professional role and specific content needs.

The user's professional role is: {{{userRole}}}.
They are requesting the following type of content: "{{{contentType}}}".
Here are the specific details and context provided by the user to guide your generation:
"""
{{{details}}}
"""

Please generate the requested content. Ensure it is:
1.  **Tailored to the user's role**: For a 'SHOP_OWNER', focus on business-oriented language; for a 'FREELANCER', perhaps a more client-facing or project-oriented tone. For an 'ADMIN', use a high-level, authoritative, and system-wide perspective.
2.  **High-quality and professional**: Appropriate for the specified content type.
3.  **Directly addresses the details**: Incorporate all relevant information from the 'details' section.

Examples of content adaptation based on role and content type:
- If 'SHOP_OWNER' requests 'product description', make it engaging, SEO-friendly, and highlight benefits for customers.
- If 'FREELANCER' requests 'marketing copy', make it persuasive for attracting clients or promoting services.
- If 'COMPANY_ADMIN' requests 'task breakdown', provide clear, actionable steps for team members.
- If 'STUDENT' requests 'email', format it as a professional academic inquiry or a cover letter.
- If 'ADMIN' requests 'announcement', make it formal and community-wide.

Output ONLY the generated content, structured according to its type. Do not include any conversational filler or introductory phrases.

Generated Content:`,
});

const generateRoleSpecificContentFlow = ai.defineFlow(
  {
    name: 'generateRoleSpecificContentFlow',
    inputSchema: GenerateRoleSpecificContentInputSchema,
    outputSchema: GenerateRoleSpecificContentOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate content.');
    }
    return output;
  }
);
