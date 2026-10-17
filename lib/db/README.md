Prisma DB helpers

This folder exports small helper functions that wrap common Prisma operations for the Lumina app.

Files:
- experiences.ts: list/get/create/update/delete for Experience
- users.ts: get/create/update/delete for User
- bookings.ts: list/get/create/update/delete for Booking
- index.ts: re-exports all helpers

Usage example:

import { listExperiences, getExperienceById } from 'lib/db';

const experiences = await listExperiences({ take: 10 });
const one = await getExperienceById(1);

Notes:
- Functions intentionally keep inputs untyped (any) to remain flexible; add typed DTOs as needed.
- All functions use the global Prisma client at lib/prisma.ts — catch and wrap errors in callers when used in API routes.
