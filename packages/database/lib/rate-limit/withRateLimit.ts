
import type { ActionResult } from "@/ui/components/Form/FormAction";
import checkUserRateLimit from "@/database/lib/rate-limit/services/user";
import { getCurrentActionDictionary } from "@/database/lib/action-dictionaries";
import { tooManyAttemptsErrorAction } from "../error";
import { checkIpRateLimit } from "@/database/lib/rate-limit";


type Locale = Awaited<
  ReturnType<typeof getCurrentActionDictionary>
>["locale"];

type RateLimitPolicy = Parameters<typeof checkUserRateLimit>[0];
type IpRateLimitPolicy = Parameters<typeof checkUserRateLimit>[1];

type Prepared<T> =
  | {
      prepared: true;
      context: T & {
        locale: Locale;
        identifier: string;
      };
    }
  | {
      prepared: false;
      result: ActionResult;
    };

type WithRateLimitOptions<
  Args extends unknown[],
  Context extends { locale: Locale; identifier: string },
> = {
  policies: {
    email: RateLimitPolicy;
    ip: IpRateLimitPolicy;
  };

  prepare: (...args: Args) => Promise<Prepared<Context>>;

  execute: (context: Context) => Promise<ActionResult>;
};

function withRateLimitAuth<
  Args extends unknown[],
  Context extends { locale: Locale; identifier: string },
>({
  policies,
  prepare,
  execute,
}: WithRateLimitOptions<Args, Context>) {
  return async (...args: Args): Promise<ActionResult> => {
    const result = await prepare(...args);

    if (!result.prepared) {
      return result.result;
    }

    const { locale, identifier } = result.context;

    const { isAllowed } = await checkUserRateLimit(
      policies.email,
      policies.ip,
      identifier,
    );

    if (!isAllowed) {
      return tooManyAttemptsErrorAction(locale);
    }

    return execute(result.context);
  };
}


type WithIpRateLimitOptions<Args extends unknown[]> = {
  policy: IpRateLimitPolicy;
  action: (...args: Args) => Promise<ActionResult>;
};

function withIpRateLimit<Args extends unknown[]>({
  policy,
  action,
}: WithIpRateLimitOptions<Args>) {
  return async (...args: Args): Promise<ActionResult> => {
    const { locale } = await getCurrentActionDictionary();

    const { ok } = await checkIpRateLimit(policy);

    if (!ok) {
      return tooManyAttemptsErrorAction(locale);
    }

    return action(...args);
  };
}

export default {withIpRateLimit,withRateLimitAuth};
;
