'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing an AI-powered initial response to user inquiries.
 *
 * - aiPoweredInitialResponse - A function that takes user inquiry as input and returns an AI-generated response.
 * - AiPoweredInitialResponseInput - The input type for the aiPoweredInitialResponse function.
 * - AiPoweredInitialResponseOutput - The return type for the aiPoweredInitialResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPoweredInitialResponseInputSchema = z.object({
  inquiry: z.string().describe('The user inquiry submitted through the contact form.'),
});
export type AiPoweredInitialResponseInput = z.infer<typeof AiPoweredInitialResponseInputSchema>;

const AiPoweredInitialResponseOutputSchema = z.object({
  response: z.string().describe('The AI-generated response to the user inquiry.'),
});
export type AiPoweredInitialResponseOutput = z.infer<typeof AiPoweredInitialResponseOutputSchema>;

export async function aiPoweredInitialResponse(input: AiPoweredInitialResponseInput): Promise<AiPoweredInitialResponseOutput> {
  return aiPoweredInitialResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredInitialResponsePrompt',
  input: {schema: AiPoweredInitialResponseInputSchema},
  output: {schema: AiPoweredInitialResponseOutputSchema},
  prompt: `You are an AI assistant providing initial responses to user inquiries submitted through a contact form.  Provide a helpful and informative response to the following inquiry:\n\nInquiry: {{{inquiry}}}`,
});

const aiPoweredInitialResponseFlow = ai.defineFlow(
  {
    name: 'aiPoweredInitialResponseFlow',
    inputSchema: AiPoweredInitialResponseInputSchema,
    outputSchema: AiPoweredInitialResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
