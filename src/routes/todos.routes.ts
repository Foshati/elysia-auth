import { Elysia } from "elysia";
import { createTodoSchema, updateTodoSchema, todoParamSchema } from "../validators/todos.validator";
import { userMiddleware } from "../middlewares/auth.middleware";
import { insertTodo, getTodosByUserId, getTodoById, updateTodo, deleteTodo } from "../db/queries";

export const todoRoutes = new Elysia({ prefix: '/todos' })
  .use(userMiddleware)
  .get('/', async ({ user }) => {
    return await getTodosByUserId(user.id);
  }, {
    auth: true,
    detail: { tags: ['Todos'], summary: 'Get all todos' }
  })
  .get('/:id', async ({ params: { id }, user, set }) => {
    const todo = await getTodoById(id, user.id);
    if (!todo) {
      set.status = 404;
      return 'Todo not found';
    }
    return todo;
  }, {
    auth: true,
    params: todoParamSchema,
    detail: { tags: ['Todos'], summary: 'Get todo by ID' }
  })
  .post('/', async ({ body, user }) => {
    return await insertTodo({ ...body, userId: user.id });
  }, {
    auth: true,
    body: createTodoSchema,
    detail: { tags: ['Todos'], summary: 'Create a todo' }
  })
  .patch('/:id', async ({ params: { id }, body, user, set }) => {
    const updated = await updateTodo(id, user.id, body);
    if (!updated) {
      set.status = 404;
      return 'Todo not found';
    }
    return updated;
  }, {
    auth: true,
    params: todoParamSchema,
    body: updateTodoSchema,
    detail: { tags: ['Todos'], summary: 'Update a todo' }
  })
  .delete('/:id', async ({ params: { id }, user, set }) => {
    const deleted = await deleteTodo(id, user.id);
    if (!deleted) {
      set.status = 404;
      return 'Todo not found';
    }
    return { message: 'Todo deleted successfully', todo: deleted };
  }, {
    auth: true,
    params: todoParamSchema,
    detail: { tags: ['Todos'], summary: 'Delete a todo' }
  });
