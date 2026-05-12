import { generateBucket } from "../utils/hash";

const EXPERIMENT_KEY = "homepage_button_test:v1";

export function assignVariant(userId: string): string {
  const bucket = generateBucket(`${EXPERIMENT_KEY}:${userId}`);

  return bucket < 50 ? "A" : "B";
}