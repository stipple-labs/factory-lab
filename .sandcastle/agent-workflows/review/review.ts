import fs from "node:fs";
import path from "node:path";
import * as sandcastle from "@ai-hero/sandcastle";
import { noSandbox } from "@ai-hero/sandcastle/sandboxes/no-sandbox";
import { z } from "zod";
import { factoryAgent, required } from "../shared/common.js";

const reviewSchema = z.strictObject({
  approved: z.boolean(),
  summary: z.string().min(1),
  comments: z.array(
    z.strictObject({
      path: z.string().min(1),
      line: z.number().int().positive(),
      body: z.string().min(1),
    }),
  ),
});

const result = await sandcastle.run({
  name: "review",
  agent: factoryAgent(),
  sandbox: noSandbox(),
  logging: { type: "stdout" },
  promptFile: path.join(import.meta.dirname, "prompt.md"),
  promptArgs: {
    PR_NUMBER: required("PR_NUMBER"),
    BRANCH: required("BRANCH"),
    BASE_REF: required("BASE_REF"),
  },
  output: sandcastle.Output.object({
    tag: "review",
    schema: reviewSchema,
    maxRetries: 1,
  }),
});

fs.writeFileSync("/tmp/review-output.json", JSON.stringify(result.output, null, 2));
console.log("Structured review saved to /tmp/review-output.json");
