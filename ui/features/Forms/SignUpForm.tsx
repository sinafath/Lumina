"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { FormAction } from "@/ui/components/Form/FormAction";
import { useAppFormContext } from "@/ui/components/Form/FormAppContext";
import { useLocale } from "@/ui/lib/hooks/useLocale";
import registerUserAction from "@/actions/auth/register-user";
import { signUpSchema } from "../../../database/schema/signUpSchema";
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

function SignUpForm({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const locale = useLocale();
  const {
    dictionary: {
      auth: { error, signUp: { createAccount } },
    },
  } = useDictionary();

  return (
    <FormAction
      schema={signUpSchema(error)}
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
