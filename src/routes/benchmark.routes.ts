import { Elysia, t } from "elysia";

export const benchmarkRoutes = new Elysia({ prefix: "/api/benchmark" })
  .post("/todos", ({ body }) => {
    return {
      success: true,
      data: body,
      timestamp: Date.now()
    };
  }, {
    body: t.Object({
      title: t.String(),
      description: t.String()
    })
  });
