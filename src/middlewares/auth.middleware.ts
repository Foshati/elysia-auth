import { Elysia } from "elysia";
import { auth } from "../lib/auth";

export const userMiddleware = (app: Elysia) =>
  app
    .derive(async ({ request: { headers }, set }) => {
      const session = await auth.api.getSession({
        headers,
      });

      if (!session) {
        set.status = 401;
        throw new Error("UNAUTHORIZED");
      }

      return {
        user: session.user,
        session: session.session,
      };
    })
    .onError(({ error, set }) => {
      if (error instanceof Error && error.message === "UNAUTHORIZED") {
        set.status = 401;
        return "Unauthorized";
      }
    });
