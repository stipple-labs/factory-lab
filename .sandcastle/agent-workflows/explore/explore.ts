import fs from "node:fs";
import path from "node:path";
import * as sandcastle from "@ai-hero/sandcastle";
import { noSandbox } from "@ai-hero/sandcastle/sandboxes/no-sandbox";
import { z } from "zod";
import { factoryAgent } from "../shared/common.js";

const exploreSchema = z.strictObject({
  verdict: z.enum(["easy-call", "needs-a-human", "blocked"]),
  comment: z.string().min(1),
});

const result = await sandcastle.run({
  name: "explore",
  agent: factoryAgent(),
  sandbox: noSandbox(),
  logging: { type: "stdout" },
  promptFile: path.join(import.meta.dirname, "prompt.md"),
  output: sandcastle.Output.object({
    tag: "explore",
    schema: exploreSchema,
    maxRetries: 1,
  }),
});

fs.writeFileSync("/tmp/explore-output.json", JSON.stringify(result.output, null, 2));
console.log("Explore verdict:", result.output.verdict);
