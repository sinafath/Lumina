"use client";

import { useMemo, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { FormAction } from "@/ui/components/Form/FormAction";
import { useAppFormContext } from "@/ui/components/Form/FormAppContext";
import { useLocale } from "@/ui/lib/hooks/useLocale";
import registerUserAction from "@/web/actions/auth/register-user";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";
import SubmitBase from "@/ui/components/Form/Submit";
import {signUpSchema} from "@/database/lib/schema/signUpSchema";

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

function SignUpForm({ children }: { children: ReactNode }) {
  const router = useRouter();
  const locale = useLocale();
  const { dictionary } = useDictionary();

  const {
    auth: {
      signUp: { createAccount },
    },
  } = dictionary;

  const schema = useMemo(
    () => signUpSchema(dictionary),
    [dictionary],
  );

  return (
    <FormAction
      schema={schema}
      action={registerUserAction}
      className="flex w-full flex-col items-start gap-3 sm:gap-4"
      onSuccess={() => router.push(`/${locale}/login`)}
    >
      {children}
      <ServerError />
      <Submit label={createAccount} />
    </FormAction>
  );
}

export default SignUpForm;