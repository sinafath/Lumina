"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/ui/components/Buttons";
import { useDictionary } from "@/ui/lib/i18n/use-dictionary";

type FormOptionsErrorBoundaryProps = {
  children: ReactNode;
};

type FormOptionsErrorBoundaryState = {
  hasError: boolean;
  retryKey: number;
};

function FormOptionsErrorFallback({
  onRetry,
}: {
  onRetry: () => void;
}) {
  const {
    dictionary: { common },
  } = useDictionary();

  return (
    <div
      role="alert"
      className="flex w-full flex-col gap-3 border-b border-gray-400 bg-primary-200 p-4 text-black"
    >
      <p className="font-medium">{common.searchFailureTitle}</p>
      <p className="text-sm text-gray-700">{common.searchFailureDescription}</p>
      <Button
        type="button"
        theme="outline"
        size="small"
        className="w-fit"
        onClick={onRetry}
      >
        {common.tryAgain}
      </Button>
    </div>
  );
}

class FormOptionsErrorBoundary extends Component<
  FormOptionsErrorBoundaryProps,
  FormOptionsErrorBoundaryState
> {
  state: FormOptionsErrorBoundaryState = {
    hasError: false,
    retryKey: 0,
  };

  static getDerivedStateFromError(): Partial<FormOptionsErrorBoundaryState> {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("FormOptions failed to render", error, errorInfo);
  }

  retry = () => {
    this.setState((state) => ({
      hasError: false,
      retryKey: state.retryKey + 1,
    }));
  };

  render() {
    if (this.state.hasError) {
      return <FormOptionsErrorFallback onRetry={this.retry} />;
    }

    return (
      <div key={this.state.retryKey} className="contents">
        {this.props.children}
      </div>
    );
  }
}

export default FormOptionsErrorBoundary;
