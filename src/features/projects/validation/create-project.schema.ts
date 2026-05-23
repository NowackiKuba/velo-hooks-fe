import z from "zod";

const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;

export const CreateProjectSchema = z.object({
  name: z
    .string({ error: "Project name is required" })
    .min(1, "Project name is required")
    .max(25, "Project name must be at most 25 characters"),
  color: z
    .string()
    .regex(HEX_COLOR_PATTERN, "Color must be a valid hex code (e.g. #8B5CF6)")
    .optional(),
});

export type CreateProjectFormValues = z.infer<typeof CreateProjectSchema>;
