import { t, type Static } from "elysia";

// Schemas
export const createTodoSchema = t.Object({
  title: t.String({ minLength: 1, maxLength: 500 }),
  description: t.String({ minLength: 1, maxLength: 500 }),
  completed: t.Optional(t.Boolean()),
});

export const updateTodoSchema = t.Object({
  title: t.Optional(t.String({ minLength: 1, maxLength: 500 })),
  description: t.Optional(t.String({ minLength: 1, maxLength: 500 })),
  completed: t.Optional(t.Boolean()),
});

export const todoParamSchema = t.Object({
  id: t.String({ minLength: 36, maxLength: 36 }),
});

// Export types (Type Inference)
export type CreateTodoInput = Static<typeof createTodoSchema>;
export type UpdateTodoInput = Static<typeof updateTodoSchema>;
export type TodoParam = Static<typeof todoParamSchema>;

// // Validators  
// export const validateCreateTodo = createTodoSchema.validate;
// export const validateUpdateTodo = updateTodoSchema.validate;
// export const validateTodoParam = todoParamSchema.validate;
