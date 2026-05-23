import { Lock, Mail } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

const LoginPage = () => {
  return (
    <div className="mx-auto flex h-full w-full max-w-[360px] flex-col justify-center">
      <CardHeader className="px-0">
        <CardTitle className="text-2xl tracking-tight normal-case">
          Welcome back
        </CardTitle>
        <CardDescription>
          Sign in to continue to your VeLo workspace.
        </CardDescription>
      </CardHeader>

      <form className="mt-8" onSubmit={(event) => event.preventDefault()}>
        <FieldGroup className="gap-4">
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <InputGroup>
              <InputGroupAddon align="inline-start">
                <Mail />
              </InputGroupAddon>
              <InputGroupInput
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </InputGroup>
          </Field>

          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <InputGroup>
              <InputGroupAddon align="inline-start">
                <Lock />
              </InputGroupAddon>
              <InputGroupInput
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </InputGroup>
          </Field>

          <Button type="submit" size="lg" className="mt-2 w-full">
            Sign in
          </Button>
        </FieldGroup>
      </form>

      <CardFooter className="justify-center px-0 pt-8">
        <FieldDescription className="text-center">
          Don&apos;t have an account?{" "}
          <Link to="/auth/register">Create account</Link>
        </FieldDescription>
      </CardFooter>
    </div>
  );
};

export default LoginPage;
