"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BrainCircuit, Lightbulb, Loader2 } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { getPrediction } from "@/lib/actions";
import type { PredictFutureValueRealizationOutput } from "@/ai/flows/predict-future-value-realization";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  currentTrends: z
    .string()
    .min(10, "Please provide more details on current trends."),
  historicalData: z
    .string()
    .min(10, "Please provide more details on historical data."),
});

type FormValues = z.infer<typeof formSchema>;

export default function PredictiveAnalysis() {
  const [prediction, setPrediction] = useState<PredictFutureValueRealizationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentTrends: "Customer satisfaction scores are up 15% quarter-over-quarter. Product adoption rates have increased by 20% for new features.",
      historicalData: "Historically, a 10% increase in customer satisfaction correlates with a 5% increase in contract renewals. Last year, we saw a 30% revenue growth post-launch of a major feature set.",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setPrediction(null);
    try {
      const result = await getPrediction(values);
      setPrediction(result);
    } catch (error) {
      console.error("Prediction error:", error);
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: "Could not generate prediction. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-primary" />
          Predictive Analysis
        </CardTitle>
        <CardDescription>
          Use AI to predict future value realization based on trends and data.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col flex-grow">
          <CardContent className="grid gap-4 flex-grow">
            <FormField
              control={form.control}
              name="currentTrends"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Trends</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Customer satisfaction up 15%..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="historicalData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Historical Data</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Historically, a 10% increase in satisfaction leads to..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex flex-col items-stretch gap-4">
             <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Prediction"
              )}
            </Button>
            {prediction && (
                <div className="space-y-4">
                    <Alert>
                        <BrainCircuit className="h-4 w-4" />
                        <AlertTitle>Future Value Prediction</AlertTitle>
                        <AlertDescription>{prediction.prediction}</AlertDescription>
                    </Alert>
                    <Alert>
                        <Lightbulb className="h-4 w-4" />
                        <AlertTitle>Rationale</AlertTitle>
                        <AlertDescription>{prediction.rationale}</AlertDescription>
                    </Alert>
                </div>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
