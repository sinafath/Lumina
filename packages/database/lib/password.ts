import "server-only";
import { hash, verify, Options } from "@node-rs/argon2";

const DEFAULT_ARGON2_OPTIONS: Options = {
  memoryCost: 19456,
  timeCost: 2,
  outputLen: 32,
  parallelism: 1,
};

const MAX_PASSWORD_LENGTH = 1024;

export async function hashPassword(password: string): Promise<string> {
  if (typeof password !== "string" || password.length === 0) {
    throw new Error("Password must not be empty");
  }
  if (password.length > MAX_PASSWORD_LENGTH) {
    throw new Error("Password is too long");
  }
  return await hash(password, DEFAULT_ARGON2_OPTIONS);
}

export async function verifyPassword(
  hashString: string,
  plainPassword: string,
): Promise<boolean> {
  try {
    return await verify(hashString, plainPassword);
  } catch {
    return false;
  }
}
