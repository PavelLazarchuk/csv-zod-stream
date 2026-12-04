---
'csv-zod-stream': patch
---

The header check now looks through the wrappers that keep an object schema underneath: `.transform()`, the input side of `.pipe()`, `.refine()`/`.superRefine()`, `.optional()`/`.default()` and Zod 3's `.brand()`, plus the first schema of a Valibot `pipe`. A wrapped schema with a misspelled column now fails with `MissingColumnsError` instead of rejecting every row, or importing zero rows under `onInvalidRow: 'skip'`. Zod 3 `z.preprocess()` and `.catch()` are still left alone.
