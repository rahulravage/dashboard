'use server';
/**
 * @fileOverview Predicts future value realization based on current trends and provides a rationale.
 *
 * - predictFutureValueRealization - A function that handles the prediction process.
 * - PredictFutureValueRealizationInput - The input type for the predictFutureValueRealization function.
 * - PredictFutureValueRealizationOutput - The return type for the predictFutureValueRealization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictFutureValueRealizationInputSchema = z.object({
  currentTrends: z
    .string()
    .describe('Description of the recent trends observed in value realization.'),
  historicalData: z
    .string()
    .describe(
      'Historical data related to value realization, can be in any descriptive format.'
    ),
});
export type PredictFutureValueRealizationInput = z.infer<
  typeof PredictFutureValueRealizationInputSchema
>;

const PredictFutureValueRealizationOutputSchema = z.object({
  prediction: z
    .string()
    .describe('The predicted future value realization based on trends.'),
  rationale: z
    .string()
    .describe(
      'Rationale for the prediction, including why certain information was prioritized.'
    ),
});
export type PredictFutureValueRealizationOutput = z.infer<
  typeof PredictFutureValueRealizationOutputSchema
>;

export async function predictFutureValueRealization(
  input: PredictFutureValueRealizationInput
): Promise<PredictFutureValueRealizationOutput> {
  return predictFutureValueRealizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictFutureValueRealizationPrompt',
  input: {schema: PredictFutureValueRealizationInputSchema},
  output: {schema: PredictFutureValueRealizationOutputSchema},
  prompt: `You are an expert in value realization prediction. Based on the provided current trends and historical data, predict the future value realization and provide a rationale for your prediction, including why certain information was prioritized.\n\nCurrent Trends: {{{currentTrends}}}\nHistorical Data: {{{historicalData}}}\n\nPrediction: \nRationale: `,
});

const predictFutureValueRealizationFlow = ai.defineFlow(
  {
    name: 'predictFutureValueRealizationFlow',
    inputSchema: PredictFutureValueRealizationInputSchema,
    outputSchema: PredictFutureValueRealizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
