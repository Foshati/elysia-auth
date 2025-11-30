import { eq, desc, and } from "drizzle-orm";
import { db } from ".";
import { todos, type NewTodo } from "./schema";

export const insertTodo = async (todo: NewTodo) => {
  const result = await db.insert(todos).values(todo).returning();
  return result[0];
};

export const getTodosByUserId = async (userId: string) => {
  return await db.select().from(todos).where(eq(todos.userId, userId)).orderBy(desc(todos.createdAt));
};

export const getTodoById = async (id: string, userId: string) => {
  const result = await db.select().from(todos).where(and(eq(todos.id, id), eq(todos.userId, userId))).limit(1);
  return result[0] || null;
};

export const updateTodo = async (id: string, userId: string, data: Partial<NewTodo>) => {
  const result = await db
    .update(todos)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(todos.id, id), eq(todos.userId, userId)))
    .returning();
  return result[0] || null;
};

export const deleteTodo = async (id: string, userId: string) => {
  const result = await db.delete(todos).where(and(eq(todos.id, id), eq(todos.userId, userId))).returning();
  return result[0] || null;
};
