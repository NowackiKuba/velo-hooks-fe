import { login, register } from "@/lib/api";

import type { RegisterFormValues } from "../validation/register.schema";

export async function registerUser(values: RegisterFormValues) {
  await register(values);
  await login({ identifier: values.email, password: values.password });
}
