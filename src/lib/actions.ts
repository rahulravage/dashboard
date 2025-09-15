"use server";

import {
  predictFutureValueRealization,
  type PredictFutureValueRealizationInput,
  type PredictFutureValueRealizationOutput,
} from "@/ai/flows/predict-future-value-realization";

export async function getPrediction(
  input: PredictFutureValueRealizationInput
): Promise<PredictFutureValueRealizationOutput> {
  // Here you could add authentication checks or further data processing
  const result = await predictFutureValueRealization(input);
  return result;
}
