'use server';
/**
 * @fileOverview An AI agent that suggests video categories based on title and description.
 *
 * - suggestVideoCategories - A function that handles the video category suggestion process.
 * - AiVideoCategorySuggestionInput - The input type for the suggestVideoCategories function.
 * - AiVideoCategorySuggestionOutput - The return type for the suggestVideoCategories function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const AiVideoCategorySuggestionInputSchema = z.object({
  title: z.string().describe('The title of the video.'),
  description: z.string().describe('The description of the video.'),
  availableCategories: z.array(z.string()).describe('A list of available categories to choose from.'),
});
export type AiVideoCategorySuggestionInput = z.infer<typeof AiVideoCategorySuggestionInputSchema>;

// Output Schema
const AiVideoCategorySuggestionOutputSchema = z.object({
  suggestedCategories: z.array(z.string()).describe('A list of suggested categories for the video, chosen from the available categories.'),
});
export type AiVideoCategorySuggestionOutput = z.infer<typeof AiVideoCategorySuggestionOutputSchema>;

// Prompt Definition
const videoCategorySuggestionPrompt = ai.definePrompt({
  name: 'videoCategorySuggestionPrompt',
  input: { schema: AiVideoCategorySuggestionInputSchema },
  output: { schema: AiVideoCategorySuggestionOutputSchema },
  prompt: `You are an expert video content categorizer.
Your task is to suggest relevant categories for a video based on its title and description.
You MUST ONLY choose categories from the provided list of available categories. Do not make up new categories.
If no suitable categories are found, return an empty array.

Available Categories:
{{#each availableCategories}}- {{this}}
{{/each}}

Video Title: "{{{title}}}"
Video Description: "{{{description}}}"

Please provide a JSON array of suggested category names.`,
});

// Flow Definition
const aiVideoCategorySuggestionFlow = ai.defineFlow(
  {
    name: 'aiVideoCategorySuggestionFlow',
    inputSchema: AiVideoCategorySuggestionInputSchema,
    outputSchema: AiVideoCategorySuggestionOutputSchema,
  },
  async (input) => {
    const { output } = await videoCategorySuggestionPrompt(input);
    return output!;
  }
);

// Wrapper function
export async function suggestVideoCategories(input: AiVideoCategorySuggestionInput): Promise<AiVideoCategorySuggestionOutput> {
  return aiVideoCategorySuggestionFlow(input);
}
