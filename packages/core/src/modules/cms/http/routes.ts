import { Elysia } from "elysia";
import type { CoreDb } from "../../../lib/db";
import type { R2Storage } from "../../../lib/r2";

interface CmsRoutesDeps {
  db: CoreDb;
  r2: R2Storage;
}

export function cmsRoutes(_deps: CmsRoutesDeps) {
  return new Elysia({ prefix: "/cms" })
    .get("/collections", async () => {
      return { status: "ok", message: "list CMS collections endpoint" };
    })
    .get("/collections/:id", async ({ params }) => {
      return { status: "ok", message: `get CMS collection ${params.id}` };
    });
}
