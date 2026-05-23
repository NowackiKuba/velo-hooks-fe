import { zodResolver } from "@hookform/resolvers/zod";
import { Globe, KeyRound, Webhook } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import { ApiClientError } from "@/lib/api";

import { useCreateEndpoint } from "../../hooks/use-create-endpoint";
import {
  CreateEndpointSchema,
  type CreateEndpointFormValues,
} from "../../validation/create-endpoint.schema";

interface Props {
  projectId: string;
  onSuccess?: () => void;
}

const CreateEndpointForm = ({ projectId, onSuccess }: Props) => {
  const [formError, setFormError] = useState<string | null>(null);
  const createEndpoint = useCreateEndpoint();

  const form = useForm<CreateEndpointFormValues>({
    resolver: zodResolver(CreateEndpointSchema),
    defaultValues: {
      name: "",
      description: "",
      url: "",
      secret: "",
      isActive: true,
    },
  });

  const onSubmit = async (values: CreateEndpointFormValues) => {
    setFormError(null);

    try {
      await createEndpoint.mutateAsync({
        projectId,
        ...values,
      });
      form.reset({
        name: "",
        description: "",
        url: "",
        secret: "",
        isActive: true,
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
                <FieldLabel htmlFor="create-endpoint-name">
                  Endpoint name
                </FieldLabel>
                <InputGroup>
                  <InputGroupAddon align="inline-start">
                    <Webhook />
                  </InputGroupAddon>
                  <InputGroupInput
                    {...field}
                    id="create-endpoint-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="Production webhook"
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
            name="description"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="create-endpoint-description">
                  Description
                </FieldLabel>
                <FieldDescription>
                  Optional context for this endpoint.
                </FieldDescription>
                <Textarea
                  {...field}
                  id="create-endpoint-description"
                  aria-invalid={fieldState.invalid}
                  placeholder="Receives Stripe payment events"
                  rows={3}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <FormField
            control={form.control}
            name="url"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="create-endpoint-url">
                  Destination URL
                </FieldLabel>
                <InputGroup>
                  <InputGroupAddon align="inline-start">
                    <Globe />
                  </InputGroupAddon>
                  <InputGroupInput
                    {...field}
                    id="create-endpoint-url"
                    type="url"
                    aria-invalid={fieldState.invalid}
                    placeholder="https://api.example.com/webhooks"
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
            name="secret"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="create-endpoint-secret">
                  Signing secret
                </FieldLabel>
                <FieldDescription>
                  Used to verify incoming webhook signatures.
                </FieldDescription>
                <InputGroup>
                  <InputGroupAddon align="inline-start">
                    <KeyRound />
                  </InputGroupAddon>
                  <InputGroupInput
                    {...field}
                    id="create-endpoint-secret"
                    type="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="whsec_..."
                    autoComplete="new-password"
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
            name="isActive"
            render={({ field }) => (
              <Field orientation="horizontal">
                <input
                  id="create-endpoint-active"
                  type="checkbox"
                  role="checkbox"
                  data-slot="checkbox"
                  className="size-4 rounded border border-border accent-primary"
                  checked={field.value ?? true}
                  onChange={(event) => field.onChange(event.target.checked)}
                />
                <FieldLabel htmlFor="create-endpoint-active">
                  Active
                </FieldLabel>
                <FieldDescription>
                  Inactive endpoints will not receive deliveries.
                </FieldDescription>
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
            disabled={createEndpoint.isPending}
          >
            {createEndpoint.isPending
              ? "Creating endpoint..."
              : "Create endpoint"}
          </Button>
        </FieldGroup>
      </form>
    </Form>
  );
};

export default CreateEndpointForm;
