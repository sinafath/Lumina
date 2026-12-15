import "server-only";

import {
  getProfileByUserId,
  deleteUser,
  getUserById,
} from "@/database/repositories";

export async function getProfile(
  userId: number,
): Promise<{ firstName: string; lastName: string }> {
  if (!Number.isInteger(userId) || userId <= 0) {
    return { firstName: "", lastName: "" };
  }
  const profile = await getProfileByUserId(userId);
  if (!profile) {
    return { firstName: "", lastName: "" };
  }
  const { firstName, lastName }  = profile
  return {
    firstName: firstName ?? "",
    lastName: lastName ?? "",
  };
}

export async function deleteUserAccount(userId: number) {
  if (!Number.isInteger(userId) || userId <= 0) {
    throw new Error("Invalid user id");
  }
  const user = await getUserById(userId);
  if (!user) {
    throw new Error("User not found");
  }
  return deleteUser(userId);
}