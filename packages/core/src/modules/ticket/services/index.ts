import type { TicketRepository } from "../repository";

export class TicketService {
  constructor(private ticketRepository: TicketRepository) {}

  async listTickets() {
    return this.ticketRepository.listTickets();
  }

  async getTicket(id: string) {
    const ticket = await this.ticketRepository.getTicketById(id);
    if (!ticket) {
      throw new Error("Ticket not found");
    }
    return ticket;
  }

  async createTicket(data: {
    name: string;
    price: number;
    quantity: number;
    saleStart?: string;
    saleEnd?: string;
    isFree?: boolean;
    imageKey?: string;
    imageUrl?: string;
    eventId: string;
    orgId: string;
  }) {
    return this.ticketRepository.createTicket({
      name: data.name,
      price: data.price,
      quantity: data.quantity,
      saleStart: data.saleStart ? new Date(data.saleStart) : undefined,
      saleEnd: data.saleEnd ? new Date(data.saleEnd) : undefined,
      isFree: data.isFree ?? false,
      imageKey: data.imageKey,
      imageUrl: data.imageUrl,
      eventId: data.eventId,
      orgId: data.orgId,
    });
  }

  async getTicketsByEvent(eventId: string) {
    return this.ticketRepository.getTicketsByEvent(eventId);
  }
}
