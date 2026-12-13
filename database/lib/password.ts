import "server-only";
import { hash, verify, Options } from "@node-rs/argon2";

const DEFAULT_ARGON2_OPTIONS: Options = {
  memoryCost: 19456,
  timeCost: 2,
  outputLen: 32,
  parallelism: 1,
};

export async function hashPassword(password: string): Promise<string> {
  return await hash(password, DEFAULT_ARGON2_OPTIONS);
}

export async function verifyPassword(
  hashString: string,
  plainPassword: string
): Promise<boolean> {
  return await verify(hashString, plainPassword);
}
