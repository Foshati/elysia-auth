import { Elysia } from "elysia";
import { createTodoSchema, updateTodoSchema, todoParamSchema } from "../validators/todos.validator";
import { userMiddleware } from "../middlewares/auth.middleware";
import { insertTodo, getTodosByUserId, getTodoById, updateTodo, deleteTodo } from "../db/queries";

export const todoRoutes = new Elysia({ prefix: '/todos' })
  .use(userMiddleware)

  // Get all todos for the authenticated user
  .get('/', async ({ user }) => {
    return await getTodosByUserId(user.id);
  }, {
    detail: { tags: ['Todos'], summary: 'Get all todos' }
  })

  // Get a single todo by ID
  .get('/:id', async ({ params: { id }, user, set }) => {
    const todo = await getTodoById(id, user.id);
    if (!todo) {
      set.status = 404;
      return 'Todo not found';
    }
    return todo;
  }, {
    params: todoParamSchema,
    detail: { tags: ['Todos'], summary: 'Get todo by ID' }
  })

// Create a new todo
  .post('/', async ({ body, user }) => {
    return await insertTodo({ ...body, userId: user.id });
  }, {
    body: createTodoSchema,
    detail: { tags: ['Todos'], summary: 'Create a todo' }
  })

  // Update a todo
  .patch('/:id', async ({ params: { id }, body, user, set }) => {
    const updated = await updateTodo(id, user.id, body);
    if (!updated) {
      set.status = 404;
      return 'Todo not found';
    }
    return updated;
  }, {
    params: todoParamSchema,
    body: updateTodoSchema,
    detail: { tags: ['Todos'], summary: 'Update a todo' }
  })

  // Delete a todo
  .delete('/:id', async ({ params: { id }, user, set }) => {
    const deleted = await deleteTodo(id, user.id);
    if (!deleted) {
      set.status = 404;
      return 'Todo not found';
    }
    return { message: 'Todo deleted successfully', todo: deleted };
  }, {
    params: todoParamSchema,
    detail: { tags: ['Todos'], summary: 'Delete a todo' }
  });
