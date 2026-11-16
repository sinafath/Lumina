"use client";

import { hasChildren } from "@/ui/lib/type";
import {
    createContext,
    useContext,
} from "react";
import { useController, useFormContext } from "react-hook-form";

interface FormExtraContextValue {
    isPending: boolean;
    serverError?: string | null;
    setServerError?: (error: string | null) => void;
}

const FormAppContext = createContext<FormExtraContextValue | null>(null);

function FormAppProvider({
    children,
    setServerError ,
    serverError,
    isPending
}:  hasChildren & FormExtraContextValue) {
    return (
        <FormAppContext.Provider
            value={{ isPending, serverError, setServerError }}
        >
            {children}
        </FormAppContext.Provider>
    );
}

function useAppFormContext() {
    const ctx = useContext(FormAppContext);

    if (!ctx) {
        throw new Error("useAppFormContext must be used inside <FormProvider>");
    }

    return ctx;
}

function useControllerForm(name: string, defaultValue?: unknown) {
  const { control } = useFormContext();   

  return useController({
    name,
    control,
    defaultValue,
  });    
}

export { FormAppProvider, FormAppContext, useAppFormContext,useControllerForm };
