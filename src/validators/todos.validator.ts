import { t } from "elysia";

export const createTodoSchema = t.Object({
  title: t.String({ minLength: 1, maxLength: 500 }),
  description: t.String({ minLength: 1, maxLength: 500 }),
  completed: t.Optional(t.Boolean())
});

export const updateTodoSchema = t.Object({
  title: t.Optional(t.String({ minLength: 1, maxLength: 500 })),
  description: t.Optional(t.String({ minLength: 1, maxLength: 500 })),
  completed: t.Optional(t.Boolean())
});

export const todoParamSchema = t.Object({
  id: t.String()
});
