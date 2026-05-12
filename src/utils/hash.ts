import crypto from "crypto";

function generateBucket(input: string): number {
  const hash = crypto
    .createHash("sha256")
    .update(input)
    .digest("hex");

  return parseInt(hash.substring(0, 8), 16) % 100;
}

export = generateBucket;