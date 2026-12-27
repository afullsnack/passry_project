import { Elysia } from "elysia";
import { z } from "zod";
import type { Auth } from "../../../lib/auth";
import type { CoreDb } from "../../../lib/db";
import type { R2Storage } from "../../../lib/r2";
import { AuthRepository } from "../repository/index";
import { AuthService } from "../services/index";

interface AuthRoutesDeps {
  auth: Auth;
  db: CoreDb;
  r2: R2Storage;
}

export function authRoutes(deps: AuthRoutesDeps) {
  const authRepository = new AuthRepository(deps.db);
  const authService = new AuthService(authRepository);

  return new Elysia({ prefix: "/auth" })
    .get("/session", async () => {
      return { status: "ok", message: "auth session endpoint" };
    })
    .post(
      "/signup",
      async ({ body }) => {
        const result = await authService.signup({
          name: (body as any).name,
          email: (body as any).email,
          password: (body as any).password,
        });
        return { status: "ok", data: result };
      },
      {
        body: z.object({
          name: z.string().min(1),
          email: z.string().email(),
          password: z.string().min(6),
        }),
      },
    )
    .post(
      "/login",
      async ({ body }) => {
        const result = await authService.login({
          email: (body as any).email,
          password: (body as any).password,
        });
        return { status: "ok", data: result };
      },
      {
        body: z.object({
          email: z.string().email(),
          password: z.string().min(1),
        }),
      },
    )
    .post(
      "/signout",
      async ({ body }) => {
        const result = await authService.signout((body as any).sessionToken);
        return { status: "ok", data: result };
      },
      {
        body: z.object({
          sessionToken: z.string().min(1),
        }),
      },
    );
}
