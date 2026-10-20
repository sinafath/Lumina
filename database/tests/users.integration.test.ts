// import { describe, expect, it } from "vitest";
// import {
//   createUser,
//   deleteUser,
//   getUserByEmail,
//   getUserById,
//   updateUser,
// } from "@/database/repositories/users";
// import { useDatabaseTestContext } from "./test-helpers";

// describe("user database helpers", () => {
//   const { getRunId } = useDatabaseTestContext();

//   it("creates, reads, updates, and deletes a user", async () => {
//     const runId = getRunId();
//     const email = `lumina-it-${runId}-user@example.test`;
//     const user = await createUser({ email });

//     await expect(getUserById(user.id)).resolves.toMatchObject({
//       id: user.id,
//       email,
//       profile: null,
//       experiences: [],
//     });
//     await expect(getUserByEmail(email)).resolves.toMatchObject({ id: user.id, email });

//     const updated = await updateUser(user.id, { email: `lumina-it-${runId}-updated@example.test` });
//     expect(updated.email).toBe(`lumina-it-${runId}-updated@example.test`);

//     await expect(deleteUser(user.id)).resolves.toMatchObject({ id: user.id });
//     await expect(getUserById(user.id)).resolves.toBeNull();
//   });
// });
