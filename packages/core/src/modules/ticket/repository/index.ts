import type { CoreDb } from "../../../lib/db";
import { ticket } from "@passry/db/schema/app-schema";
import { eq, desc } from "drizzle-orm";

export class TicketRepository {
  constructor(private db: CoreDb) {}

  async listTickets() {
    return this.db.query.ticket.findMany({
      orderBy: [desc(ticket.createdAt)],
      with: {
        event: true,
      },
    });
  }

  async getTicketById(id: string) {
    return this.db.query.ticket.findFirst({
      where: eq(ticket.id, id),
      with: {
        event: true,
        organization: true,
      },
    });
  }

  async createTicket(data: {
    name: string;
    price: number;
    quantity: number;
    saleStart?: Date;
    saleEnd?: Date;
    isFree?: boolean;
    imageKey?: string;
    imageUrl?: string;
    eventId: string;
    orgId: string;
  }) {
    return this.db.insert(ticket).values(data).returning();
  }

  async getTicketsByEvent(eventId: string) {
    return this.db.query.ticket.findMany({
      where: eq(ticket.eventId, eventId),
      orderBy: [desc(ticket.createdAt)],
    });
  }
}
