import { code } from "@/ui/components/Form/FormAction";

type AuthError = {
  success: false;
  code: code;
  error: string;
  fieldErrors?: Record<string, string[]>
};

type AuthSuccess = {
  success: true;
};

type authPromise = Promise<AuthSuccess | AuthError>

export default authPromise 