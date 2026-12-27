import { Elysia } from "elysia";
import { z } from "zod";
import type { CoreDb } from "../../../lib/db";
import type { R2Storage } from "../../../lib/r2";
import { TicketRepository } from "../repository/index";
import { TicketService } from "../services/index";

interface TicketRoutesDeps {
  db: CoreDb;
  r2: R2Storage;
}

export function ticketRoutes(deps: TicketRoutesDeps) {
  const ticketRepository = new TicketRepository(deps.db);
  const ticketService = new TicketService(ticketRepository);

  return new Elysia({ prefix: "/tickets" })
    .get("/", async () => {
      const tickets = await ticketService.listTickets();
      return { status: "ok", data: tickets };
    })
    .get("/:id", async ({ params }) => {
      const ticket = await ticketService.getTicket(params.id);
      return { status: "ok", data: ticket };
    })
    .post(
      "/",
      async ({ body }) => {
        const result = await ticketService.createTicket({
          name: (body as any).name,
          price: (body as any).price,
          quantity: (body as any).quantity,
          saleStart: (body as any).saleStart,
          saleEnd: (body as any).saleEnd,
          isFree: (body as any).isFree,
          imageKey: (body as any).imageKey,
          imageUrl: (body as any).imageUrl,
          eventId: (body as any).eventId,
          orgId: (body as any).orgId,
        });
        return { status: "ok", data: result };
      },
      {
        body: z.object({
          name: z.string().min(1),
          price: z.number().positive(),
          quantity: z.number().int().positive(),
          saleStart: z.string().optional(),
          saleEnd: z.string().optional(),
          isFree: z.boolean().optional(),
          imageKey: z.string().optional(),
          imageUrl: z.string().optional(),
          eventId: z.string().min(1),
          orgId: z.string().min(1),
        }),
      },
    )
    .get("/events/:eventId", async ({ params }) => {
      const tickets = await ticketService.getTicketsByEvent(params.eventId);
      return { status: "ok", data: tickets };
    });
}
