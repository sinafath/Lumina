import { code } from "@/ui/components/Form/FormAction";

 class AppError extends Error {
  constructor(
    public code: code,
    message: string,
    public fieldErrors?: Record<string, string[]>
  ) {
    super(message);
    this.name = "AppError";
  }
}
export default AppError