"use client";

import { useMemo, useState } from "react";
import { FormAction } from "@/ui/components/Form/FormAction";
import Submit from "@/ui/components/Form/Submit";
import { useDictionary } from "@/ui/lib/hooks/useDictionary";
import submitHostApplicationAction from "@/web/actions/host/submit-host-application";
import hostSchema from "@/database/lib/schema/hostSchema";

function HostForm({children}: {children: React.ReactNode}) {
  const {
    dictionary,
  } = useDictionary();
  const {
      host: {
        success,
      },
      common: { submit },
    } = dictionary
  const [isSent, setIsSent] = useState(false);
    const schema = useMemo(
    () => hostSchema(dictionary),
    [dictionary],
  );
  return (
    <FormAction
      schema={schema}
      action={submitHostApplicationAction}
      className="mt-4 flex flex-col gap-5"
      onSuccess={(_, form) => {
        setIsSent(true);
        form?.reset();
      }}
    >
{children}
      {isSent && (
        <p role="status" className="text-sm text-gray-200">
          {success}
        </p>
      )}
      <Submit hasArrowIcon>{submit}</Submit>
    </FormAction>
  );
}

export default HostForm;
