import { Elysia } from "elysia";
import type { D1Database, R2Bucket } from "@cloudflare/workers-types";

import { createCoreDb } from "./lib/db";
import { createR2Storage } from "./lib/r2";
import { createAuth } from "./lib/auth";

import { authRoutes } from "./modules/auth/http/routes";
import { ticketRoutes } from "./modules/ticket/http/routes";
import { storeRoutes } from "./modules/store/http/routes";
import { commerceRoutes } from "./modules/commerce/http/routes";
import { cmsRoutes } from "./modules/cms/http/routes";

export interface Bindings {
  DB: D1Database;
  R2_BUCKET: R2Bucket;
  BETTER_AUTH_SECRET: string;
  BETTER_AUTH_URL: string;
}

export function createApp(bindings: Bindings) {
  const db = createCoreDb(bindings.DB);
  const r2 = createR2Storage(bindings.R2_BUCKET, "passry-assets");
  const auth = createAuth(db, bindings.BETTER_AUTH_SECRET, bindings.BETTER_AUTH_URL);

  const app = new Elysia()
    .get("/", () => ({ status: "ok", service: "passry-core" }))
    .use(authRoutes({ auth, db, r2 }))
    .use(ticketRoutes({ db, r2 }))
    .use(storeRoutes({ db, r2 }))
    .use(commerceRoutes({ db, r2 }))
    .use(cmsRoutes({ db, r2 }));

  return app;
}

export default {
  fetch(request: Request, env: Bindings) {
    const app = createApp(env);
    return app.handle(request);
  },
};
