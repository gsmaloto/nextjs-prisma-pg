"use server";

import { prisma } from "@/lib/prisma";
import { createUserSchema } from "../types/user";

export async function createUser(formData: FormData) {
  const rawData = Object.fromEntries(formData.entries());

  const parsed = createUserSchema.parse(rawData);

  await prisma.user.create({
    data: {
      name: parsed.name,
      email: parsed.email,
    },
  });
}