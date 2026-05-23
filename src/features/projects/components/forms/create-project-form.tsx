import { zodResolver } from "@hookform/resolvers/zod";
import { FolderKanban } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Form, FormField } from "@/components/ui/form";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { ApiClientError } from "@/lib/api";
import { cn } from "@/lib/utils";

import { useCreateProject } from "../../hooks/use-create-project";
import {
  CreateProjectSchema,
  type CreateProjectFormValues,
} from "../../validation/create-project.schema";

const PROJECT_COLORS = [
  { value: "#8B5CF6", label: "Violet" },
  { value: "#6366F1", label: "Indigo" },
  { value: "#3B82F6", label: "Blue" },
  { value: "#06B6D4", label: "Cyan" },
  { value: "#10B981", label: "Emerald" },
  { value: "#F97316", label: "Orange" },
  { value: "#EF4444", label: "Red" },
  { value: "#EC4899", label: "Pink" },
  { value: "#64748B", label: "Slate" },
  { value: "#FFFFFF", label: "White" },
] as const;

interface Props {
  onSuccess?: () => void;
}

const CreateProjectForm = ({ onSuccess }: Props) => {
  const [formError, setFormError] = useState<string | null>(null);
  const createProject = useCreateProject();

  const form = useForm<CreateProjectFormValues>({
    resolver: zodResolver(CreateProjectSchema),
    defaultValues: {
      name: "",
      color: PROJECT_COLORS[0].value,
    },
  });

  const selectedColor = form.watch("color");

  const onSubmit = async (values: CreateProjectFormValues) => {
    setFormError(null);

    try {
      await createProject.mutateAsync(values);
      form.reset({
        name: "",
        color: PROJECT_COLORS[0].value,
      });
      onSuccess?.();
    } catch (error) {
      if (error instanceof ApiClientError) {
        setFormError(error.message);
        return;
      }

      setFormError("Something went wrong. Please try again.");
    }
  };

  return (
    <Form {...form}>
      <form
        className="mt-2"
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
      >
        <FieldGroup className="gap-5">
          <FormField
            control={form.control}
            name="name"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="create-project-name">
                  Project name
                </FieldLabel>
                <InputGroup>
                  <InputGroupAddon align="inline-start">
                    <FolderKanban />
                  </InputGroupAddon>
                  <InputGroupInput
                    {...field}
                    id="create-project-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="My webhook project"
                    autoComplete="off"
                  />
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <FormField
            control={form.control}
            name="color"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Project color</FieldLabel>
                <FieldDescription>
                  Pick a color for badges, avatars, and project accents.
                </FieldDescription>
                <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                  {PROJECT_COLORS.map((color) => {
                    const isSelected = field.value === color.value;

                    return (
                      <button
                        key={color.value}
                        type="button"
                        aria-label={color.label}
                        aria-pressed={isSelected}
                        className={cn(
                          "size-9 rounded-xl ring-1 ring-black/10 transition-all hover:scale-105",
                          isSelected &&
                            "ring-2 ring-primary ring-offset-2 ring-offset-background",
                          color.value === "#FFFFFF" && "border border-border",
                        )}
                        style={{ backgroundColor: color.value }}
                        onClick={() => field.onChange(color.value)}
                      />
                    );
                  })}
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <input
                    type="color"
                    aria-label="Custom color"
                    value={selectedColor ?? PROJECT_COLORS[0].value}
                    className="size-10 cursor-pointer rounded-lg border border-border bg-transparent p-1"
                    onChange={(event) => field.onChange(event.target.value)}
                  />
                  <InputGroup className="max-w-[160px]">
                    <InputGroupInput
                      value={selectedColor ?? ""}
                      aria-invalid={fieldState.invalid}
                      placeholder="#8B5CF6"
                      onChange={(event) =>
                        field.onChange(event.target.value.toUpperCase())
                      }
                    />
                  </InputGroup>
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {formError && (
            <FieldDescription className="text-destructive">
              {formError}
            </FieldDescription>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={createProject.isPending}
          >
            {createProject.isPending ? "Creating project..." : "Create project"}
          </Button>
        </FieldGroup>
      </form>
    </Form>
  );
};

export default CreateProjectForm;
