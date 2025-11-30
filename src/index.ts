import { Elysia } from "elysia";
import { swaggerConfig } from "./lib/swagger";
import { auth } from "./lib/auth";
import { todoRoutes } from "./routes/todos.routes";
import { benchmarkRoutes } from "./routes/benchmark.routes";

const app = new Elysia()
  .use(swaggerConfig)
  .mount(auth.handler)
  .use(todoRoutes)
  .use(benchmarkRoutes)
  .listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
