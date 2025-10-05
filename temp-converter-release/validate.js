// validate.js
const { z } = require('zod');

const TempInputSchema = z.object({
  value: z.number(),
  from: z.enum(['C', 'F']),
  to: z.enum(['C', 'F']),
}).refine(data => data.from !== data.to, {
  message: "Input and output units must be different.",
});

module.exports = { TempInputSchema };