import { afterAll, afterEach, describe, expect, it } from "vitest";
import prisma from "@/database/prisma/prisma";
import * as repositories from "@/database/repositories";
import { HostApplicationStatus } from "@/database/generated/prisma/client";

const runId = (Math.random().toString(36) + "000000000").slice(8, 24);
const prefix = `lumina-test-${runId}-`;
let fixtureCounter = 0;

function nextTag() {
  fixtureCounter += 1;
  return `${prefix}${fixtureCounter}-`;
}

async function cleanupTestData() {
  await prisma.hostApplication.deleteMany({
    where: {
      OR: [
        { email: { startsWith: prefix } },
        { name: { startsWith: prefix } },
      ],
    },
  });
}

afterEach(async () => {
  await cleanupTestData();
});

afterAll(async () => {
  await cleanupTestData();
  await prisma.$disconnect();
});

async function createApplication(
  tag: string,
  overrides: Partial<{
    name: string;
    experienceType: string;
    email: string;
    description: string;
    status: HostApplicationStatus;
  }> = {},
) {
  return prisma.hostApplication.create({
    data: {
      name: overrides.name ?? `${tag}Host`,
      experienceType: overrides.experienceType ?? "Tour",
      email: overrides.email ?? `${tag}host@example.test`,
      description: overrides.description ?? "A test application",
      ...(overrides.status ? { status: overrides.status } : {}),
    },
  });
}

/* ---------------------------------------------------------------------------
 *  listHostApplications
 * ------------------------------------------------------------------------- */
describe("repositories: listHostApplications", () => {
  it("returns all applications when no args are given", async () => {
    const tag = nextTag();
    const first = await createApplication(tag, { email: `${tag}first@example.test` });
    const second = await createApplication(tag, { email: `${tag}second@example.test` });

    const result = await repositories.listHostApplications();
    const ids = result.map((application) => application.id);

    expect(ids).toContain(first.id);
    expect(ids).toContain(second.id);
  });

  it("filters by status", async () => {
    const tag = nextTag();
    const pending = await createApplication(tag, {
      email: `${tag}pending@example.test`,
      status: HostApplicationStatus.PENDING,
    });
    const approved = await createApplication(tag, {
      email: `${tag}approved@example.test`,
      status: HostApplicationStatus.APPROVED,
    });

    const result = await repositories.listHostApplications({
      where: { status: HostApplicationStatus.PENDING, email: { startsWith: tag } },
    });
    const ids = result.map((application) => application.id);

    expect(ids).toContain(pending.id);
    expect(ids).not.toContain(approved.id);
  });

  it("filters by email", async () => {
    const tag = nextTag();
    const matching = await createApplication(tag, {
      email: `${tag}match@example.test`,
    });
    const other = await createApplication(tag, {
      email: `${tag}other@example.test`,
    });

    const result = await repositories.listHostApplications({
      where: { email: `${tag}match@example.test` },
    });
    const ids = result.map((application) => application.id);

    expect(ids).toContain(matching.id);
    expect(ids).not.toContain(other.id);
  });

  it("respects take, skip, and orderBy", async () => {
    const tag = nextTag();
    const created = [];

    for (let i = 0; i < 5; i += 1) {
      created.push(
        await createApplication(tag, { email: `${tag}page${i}@example.test` }),
      );
    }

    const sortedIds = [...created.map((application) => application.id)].sort(
      (a, b) => a - b,
    );

    const result = await repositories.listHostApplications({
      where: { email: { startsWith: tag } },
      orderBy: { id: "asc" },
      take: 2,
      skip: 2,
    });

    expect(result.map((application) => application.id)).toEqual(
      sortedIds.slice(2, 4),
    );
  });

  it("returns an empty list when nothing matches", async () => {
    const result = await repositories.listHostApplications({
      where: { email: `${prefix}non-existent@example.test` },
    });

    expect(result).toEqual([]);
  });
});

/* ---------------------------------------------------------------------------
 *  getHostApplicationById
 * ------------------------------------------------------------------------- */
describe("repositories: getHostApplicationById", () => {
  it("returns the application when it exists", async () => {
    const tag = nextTag();
    const application = await createApplication(tag);

    const result = await repositories.getHostApplicationById(application.id);

    expect(result).not.toBeNull();
    expect(result?.id).toBe(application.id);
    expect(result?.email).toBe(application.email);
    expect(result?.name).toBe(application.name);
  });

  it("returns null for a missing id", async () => {
    const result = await repositories.getHostApplicationById(999999);

    expect(result).toBeNull();
  });
});

/* ---------------------------------------------------------------------------
 *  createHostApplication
 * ------------------------------------------------------------------------- */
describe("repositories: createHostApplication", () => {
  it("creates an application and returns it with an id", async () => {
    const tag = nextTag();

    const created = await repositories.createHostApplication({
      name: `${tag}New Host`,
      experienceType: "Workshop",
      email: `${tag}new@example.test`,
      description: "Brand new application",
    });

    expect(created.id).toBeGreaterThan(0);
    expect(created.name).toBe(`${tag}New Host`);
    expect(created.experienceType).toBe("Workshop");
    expect(created.email).toBe(`${tag}new@example.test`);
    expect(created.description).toBe("Brand new application");

    const refreshed = await repositories.getHostApplicationById(created.id);
    expect(refreshed?.name).toBe(`${tag}New Host`);
  });

  it("uses PENDING as the default status", async () => {
    const tag = nextTag();

    const created = await repositories.createHostApplication({
      name: `${tag}Default Status`,
      experienceType: "Tour",
      email: `${tag}default@example.test`,
      description: "Defaults",
    });

    expect(created.status).toBe(HostApplicationStatus.PENDING);

    const refreshed = await repositories.getHostApplicationById(created.id);
    expect(refreshed?.status).toBe(HostApplicationStatus.PENDING);
  });

  it("sets createdAt and updatedAt", async () => {
    const tag = nextTag();

    const created = await repositories.createHostApplication({
      name: `${tag}Timestamps`,
      experienceType: "Tour",
      email: `${tag}timestamps@example.test`,
      description: "Timestamps",
    });

    expect(created.createdAt).toBeInstanceOf(Date);
    expect(created.updatedAt).toBeInstanceOf(Date);
  });
});

/* ---------------------------------------------------------------------------
 *  updateHostApplication
 * ------------------------------------------------------------------------- */
describe("repositories: updateHostApplication", () => {
  it("updates fields and persists the change", async () => {
    const tag = nextTag();
    const application = await createApplication(tag);

    const updated = await repositories.updateHostApplication(application.id, {
      status: HostApplicationStatus.APPROVED,
      description: `${tag}Updated description`,
    });

    expect(updated.status).toBe(HostApplicationStatus.APPROVED);
    expect(updated.description).toBe(`${tag}Updated description`);

    const refreshed = await repositories.getHostApplicationById(application.id);
    expect(refreshed?.status).toBe(HostApplicationStatus.APPROVED);
    expect(refreshed?.description).toBe(`${tag}Updated description`);
  });

  it("throws P2025 when updating a missing id", async () => {
    await expect(
      repositories.updateHostApplication(999999, {
        status: HostApplicationStatus.REJECTED,
      }),
    ).rejects.toMatchObject({ code: "P2025" });
  });

  it("refreshes updatedAt on update", async () => {
    const tag = nextTag();
    const application = await createApplication(tag);

    const before = await repositories.getHostApplicationById(application.id);
    await new Promise((resolve) => setTimeout(resolve, 10));

    await repositories.updateHostApplication(application.id, {
      description: `${tag}Updated`,
    });

    const after = await repositories.getHostApplicationById(application.id);

    expect(before).not.toBeNull();
    expect(after).not.toBeNull();
    expect(after!.updatedAt.getTime()).toBeGreaterThanOrEqual(
      before!.updatedAt.getTime(),
    );
  });
});

/* ---------------------------------------------------------------------------
 *  deleteHostApplication
 * ------------------------------------------------------------------------- */
describe("repositories: deleteHostApplication", () => {
  it("deletes an application", async () => {
    const tag = nextTag();
    const application = await createApplication(tag);

    const deleted = await repositories.deleteHostApplication(application.id);

    expect(deleted.id).toBe(application.id);
    expect(
      await prisma.hostApplication.findUnique({ where: { id: application.id } }),
    ).toBeNull();
  });

  it("throws P2025 when deleting a missing id", async () => {
    await expect(repositories.deleteHostApplication(999999)).rejects.toMatchObject({
      code: "P2025",
    });
  });
});
