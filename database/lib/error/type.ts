import { code } from "@/ui/components/Form/FormAction";

type ErrorPromise = Promise<{
  success: false;
  code: code;
  error: string;
  fieldErrors?: Record<string, string[]>}>;
  export default ErrorPromise