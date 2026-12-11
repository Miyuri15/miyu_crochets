import { defineCollection, z } from 'astro:content';

const products = defineCollection({
  type: 'data',
  schema: z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    category: z.string().min(1),
    description: z.string().min(1),
    images: z.array(z.string().min(1)).min(1),
    basePrice: z.number().nonnegative().nullable(),
    currency: z.string().min(1),
    customizable: z.boolean(),
    leadTimeDays: z.number().int().positive(),
    active: z.boolean(),
  }),
});

export const collections = { products };
