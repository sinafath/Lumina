"use client";

import { useMemo, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { FormAction } from "@/ui/components/Form/FormAction";
import { useAppFormContext } from "@/ui/components/Form/FormAppContext";
import { useLocale } from "@/ui/lib/hooks/useLocale";
import loginUserAction from "@/admin/actions/auth/login-user";
import {loginSchema} from "@/database/lib/schema/loginSchema";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";
import SubmitBase from "@/ui/components/Form/Submit";

function Submit({ label }: { label: string }) {
  return (
    <SubmitBase hasArrowIcon fullWidth>
      {label}
    </SubmitBase>
  );
}

function ServerError() {
  const { serverError } = useAppFormContext();

  if (!serverError) return null;

  return <p className="text-sm text-red-500">{serverError}</p>;
}

function LoginForm({ children }: { children: ReactNode }) {
  const router = useRouter();
  const locale = useLocale();
  const { dictionary } = useDictionary();

  const {
    auth: {
      login: { signIn },
    },
  } = dictionary;

  const schema = useMemo(
    () => loginSchema(dictionary),
    [dictionary],
  );

  return (
    <FormAction
      schema={schema}
      action={loginUserAction}
      className="flex w-full flex-col items-start gap-3 sm:gap-4"
      onSuccess={() => router.push(`/${locale}`)}
    >
      {children}
      <ServerError />
      <Submit label={signIn} />
    </FormAction>
  );
}

export default LoginForm;