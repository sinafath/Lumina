import "server-only";

import { notFound } from "next/navigation";
import { verifyUserSession } from "./user-session";

async function requireAdminSession() {
  const session = await verifyUserSession();

  if (!session || session.role !== "ADMIN") {
    notFound();
  }

  return session;
}

export { requireAdminSession };
export default requireAdminSession;
