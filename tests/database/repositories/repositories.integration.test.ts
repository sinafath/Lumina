import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import prisma from "@/database/prisma/prisma";
import * as repositories from "@/database/repositories";
import { Language } from "@/database/generated/prisma/client";

const runId = randomUUID();
const emailPrefix = `lumina-repo-${runId}-`;

let userId: number;
let experienceId: number;
let categoryId: number;

beforeAll(async () => {
  const user = await prisma.user.create({
    data: { email: `${emailPrefix}owner@example.test`, role: "USER" },
  });
  userId = user.id;

  const category = await prisma.category.create({ data: { slug: `cat-${runId}` } });
  categoryId = category.id;

  const experience = await prisma.experience.create({
    data: {
      slug: `exp-${runId}`,
      owner: { connect: { id: userId } },
      published: true,
      categories: { connect: [{ id: categoryId }] },
    },
  });
  experienceId = experience.id;
});

afterAll(async () => {
  await prisma.user.deleteMany({ where: { email: { startsWith: emailPrefix } } });
  await prisma.experience.deleteMany({ where: { slug: { startsWith: `exp-${runId}` } } });
  await prisma.category.deleteMany({ where: { slug: { startsWith: `cat-${runId}` } } });
});

describe("repositories: users", () => {
  it("getUserByEmail returns null for missing email", async () => {
    expect(await repositories.getUserByEmail(`${emailPrefix}nope@example.test`)).toBeNull();
  });

  it("createUser throws on duplicate email (P2002)", async () => {
    const email = `${emailPrefix}dup@example.test`;
    await repositories.createUser({ email });
    await expect(
      repositories.createUser({ email })
    ).rejects.toMatchObject({
      code: "P2002",
    });
  });

  it("updateUser changes fields", async () => {
    const user = await repositories.createUser({ email: `${emailPrefix}upd@example.test` });
    const updated = await repositories.updateUser(user.id, { role: "HOST" });
    expect(updated.role).toBe("HOST");
  });

  it("deleteUser removes the user", async () => {
    const user = await repositories.createUser({ email: `${emailPrefix}del@example.test` });
    await repositories.deleteUser(user.id);
    expect(await repositories.getUserById(user.id)).toBeNull();
  });

  it("deleteUser also removes profile (cascade)", async () => {
    const user = await repositories.createUser({
      email: `${emailPrefix}delp@example.test`,
      profile: { create: { firstName: "A", lastName: "B" } },
    });
    await repositories.deleteUser(user.id);
    const profile = await prisma.profile.findUnique({ where: { userId: user.id } });
    expect(profile).toBeNull();
  });

  it("deleteUser also removes reviews by the user", async () => {
    const user = await repositories.createUser({ email: `${emailPrefix}delr@example.test` });
    await prisma.review.create({
      data: { userId: user.id, experienceId, rating: 5 },
    });
    await repositories.deleteUser(user.id);
    const remaining = await prisma.review.count({ where: { userId: user.id } });
    expect(remaining).toBe(0);
  });

  it("deleteUser also removes bookmarks by the user", async () => {
    const user = await repositories.createUser({ email: `${emailPrefix}delb@example.test` });
    await prisma.bookmark.create({ data: { userId: user.id, experienceId } });
    await repositories.deleteUser(user.id);
    const remaining = await prisma.bookmark.count({ where: { userId: user.id } });
    expect(remaining).toBe(0);
  });

  it("deleteUser removes owned experiences or reassigns them", async () => {
    const owner = await repositories.createUser({ email: `${emailPrefix}delo@example.test` });
    const exp = await prisma.experience.create({
      data: { slug: `exp-owned-${runId}`, owner: { connect: { id: owner.id } }, published: false },
    });
    await repositories.deleteUser(owner.id);
    const remaining = await prisma.experience.findUnique({ where: { id: exp.id } });
    expect(remaining).toBeNull();
  });

  it("upsertUserByEmail creates when missing", async () => {
    const email = `${emailPrefix}upsert@example.test`;
    const user = await repositories.upsertUserByEmail(email, "First", "Last");
    expect(user.email).toBe(email);
  });

  it("upsertUserByEmail updates profile on repeat call (desired)", async () => {
    const email = `${emailPrefix}upsert2@example.test`;
    await repositories.upsertUserByEmail(email, "First", "Last");
    const again = await repositories.upsertUserByEmail(email, "NewFirst", "NewLast");
    const profile = await prisma.profile.findUnique({ where: { userId: again.id } });
    expect(profile?.firstName).toBe("NewFirst");
  });
});

describe("repositories: experiences & filters", () => {
  it("listExperiencesFilter returns paginated shape", async () => {
    const result = await repositories.listExperiencesFilter({
      pagination: { page: 1, pageSize: 5 },
      language: Language.en,
    });
    expect(result.pagination).toBeDefined();
    expect(Array.isArray(result.experiences)).toBe(true);
  });

  it("listExperiencesFilter rejects negative page via service only (repo trusts input)", async () => {
    const result = await repositories.listExperiencesFilter({
      pagination: { page: 0, pageSize: 5 },
      language: Language.en,
    });
    expect(result).toBeDefined();
  });

  it("getExperienceCardDataBySlug returns null for missing", async () => {
    const result = await repositories.getExperienceCardDataBySlug("no-such-slug-xyz", Language.en);
    expect(result).toBeNull();
  });

  it("creates an experience in the database", async () => {
    const exp = await repositories.createExperience({
      slug: `exp-create-${runId}`,
      owner: { connect: { id: userId } },
      published: false,
    });
    expect(exp.id).toBeGreaterThan(0);
    await repositories.deleteExperience(exp.id);
  });
});

describe("repositories: destinations", () => {
  it("listDestinationsFilter returns shape", async () => {
    const result = await repositories.listDestinationsFilter({
      pagination: { page: 1, pageSize: 5 },
      language: Language.en,
    });
    expect(result.pagination).toBeDefined();
    expect(Array.isArray(result.cities)).toBe(true);
  });

  it("getCities returns array", async () => {
    const result = await repositories.getCities("a", Language.en);
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("repositories: categories/tags/locations CRUD", () => {
  it("createCategory then deleteCategory", async () => {
    const c = await repositories.createCategory({ slug: `cat-crud-${runId}` });
    await repositories.updateCategory(c.id, { slug: `cat-crud2-${runId}` });
    await repositories.deleteCategory(c.id);
    expect(await repositories.getCategoryById(c.id)).toBeNull();
  });


  it("createLocation then deleteLocation", async () => {
    const l = await repositories.createLocation({ translations: { create: { language: Language.en, name: "loc" } } });
    await repositories.deleteLocation(l.id);
    expect(await repositories.getLocationById(l.id)).toBeNull();
  });
});


describe("repositories: not-found mutations throw", () => {
  it("updateUser on missing id throws", async () => {
    await expect(repositories.updateUser(999999999, { role: "USER" })).rejects.toThrow();
  });

  it("deleteUser on missing id throws", async () => {
    await expect(repositories.deleteUser(999999999)).rejects.toThrow();
  });

});