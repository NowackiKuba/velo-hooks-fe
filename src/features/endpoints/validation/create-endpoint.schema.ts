import z from "zod";

export const CreateEndpointSchema = z.object({
  name: z
    .string({ error: "Endpoint name is required" })
    .min(1, "Endpoint name is required")
    .max(75, "Endpoint name must be at most 75 characters"),
  description: z
    .string()
    .max(500, "Description must be at most 500 characters")
    .optional(),
  url: z
    .string({ error: "URL is required" })
    .min(1, "URL is required")
    .url("Must be a valid URL"),
  secret: z
    .string({ error: "Secret is required" })
    .min(1, "Secret is required")
    .max(255, "Secret must be at most 255 characters"),
  isActive: z.boolean().optional(),
});

export type CreateEndpointFormValues = z.infer<typeof CreateEndpointSchema>;
