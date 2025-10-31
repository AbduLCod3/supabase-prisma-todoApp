"use server";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function addTodo(formData) {
  const title = formData.get("title");

  try {
    await prisma.todo.create({
      data: {
        title,
      },
    });
  } catch (e) {
    console.error(e);
  }
}
