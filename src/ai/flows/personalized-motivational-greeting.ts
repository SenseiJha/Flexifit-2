'use server';
/**
 * @fileOverview A personalized motivational greeting AI agent.
 *
 * - personalizedMotivationalGreeting - A function that generates a personalized motivational greeting.
 * - PersonalizedMotivationalGreetingInput - The input type for the personalizedMotivationalGreeting function.
 * - PersonalizedMotivationalGreetingOutput - The return type for the personalizedMotivationalGreeting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedMotivationalGreetingInputSchema = z.object({
  userName: z.string().describe('The name of the user.'),
  streak: z.number().describe('The current streak of the user.'),
  points: z.number().describe('The number of points the user has.'),
  lastActivity: z.string().describe('The last activity the user performed.'),
  preferredActivity: z.string().describe('The preferred activity of the user.'),
});
export type PersonalizedMotivationalGreetingInput = z.infer<typeof PersonalizedMotivationalGreetingInputSchema>;

const PersonalizedMotivationalGreetingOutputSchema = z.object({
  greeting: z.string().describe('A personalized motivational greeting for the user.'),
});
export type PersonalizedMotivationalGreetingOutput = z.infer<typeof PersonalizedMotivationalGreetingOutputSchema>;

export async function personalizedMotivationalGreeting(input: PersonalizedMotivationalGreetingInput): Promise<PersonalizedMotivationalGreetingOutput> {
  return personalizedMotivationalGreetingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedMotivationalGreetingPrompt',
  input: {schema: PersonalizedMotivationalGreetingInputSchema},
  output: {schema: PersonalizedMotivationalGreetingOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized motivational greetings to users of a fitness app.

  The user's name is {{{userName}}}.
  The user's current streak is {{{streak}}} days.
  The user has {{{points}}} points.
  The user's last activity was {{{lastActivity}}}.
  The user's preferred activity is {{{preferredActivity}}}.

  Generate a short, personalized, and motivational greeting to encourage the user to engage with the app today. Tailor the greeting to their activity, preferences and statistics. Focus on encouraging them based on their current data.
  Ensure that your response is under 20 words.
  Do not mention that you are an AI assistant.
  Do not include any hashtags or links.
  Do not include any introductory phrase, such as "Here is your personalized greeting:".

  {{#if streak}}
  Acknowledge the user's current streak and encourage them to maintain it.
  {{/if}}

  {{#if points}}
  Encourage the user to earn more points today.
  {{/if}}
  `,
});

const personalizedMotivationalGreetingFlow = ai.defineFlow(
  {
    name: 'personalizedMotivationalGreetingFlow',
    inputSchema: PersonalizedMotivationalGreetingInputSchema,
    outputSchema: PersonalizedMotivationalGreetingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
