export type code =
    | "RATE_LIMITED"
    | "EMAIL_TAKEN"
    | "INVALID_INPUT"
    | "UNEXPECTED"
    | "INVALID_CREDENTIALS"
    | "USER_NOT_FOUND";

export type ErrorResult = {
    success: false;
    code?: code;
    error: string;
    fieldErrors?: Record<string, string[]>;
};

export type ActionResult<TData = unknown> =
    | { success: true; data?: TData; message?: string }
    | ErrorResult;

export type ActionResultPromise = Promise<ActionResult>;

export type ErrorPromise = Promise<ErrorResult>;