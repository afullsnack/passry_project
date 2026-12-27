import type { CoreDb } from "../../../lib/db";
import {
  cart,
  cartItem,
  order,
  orderItem,
} from "@passry/db/schema/commerce-schema";
import { eq, desc, and } from "drizzle-orm";

export class CommerceRepository {
  constructor(private db: CoreDb) {}

  // Carts
  async getCartByUser(userId: string) {
    return this.db.query.cart.findFirst({
      where: eq(cart.userId, userId),
      with: {
        items: {
          with: {
            product: true,
            variant: true,
          },
        },
      },
    });
  }

  async createCart(data: { userId: string; marketId: string }) {
    return this.db.insert(cart).values(data).returning();
  }

  async getCartById(cartId: string) {
    return this.db.query.cart.findFirst({
      where: eq(cart.id, cartId),
      with: {
        items: {
          with: {
            product: true,
            variant: true,
          },
        },
      },
    });
  }

  async addCartItem(data: {
    cartId: string;
    productId: string;
    variantId?: string;
    quantity: number;
  }) {
    const existing = await this.db.query.cartItem.findFirst({
      where: and(
        eq(cartItem.cartId, data.cartId),
        eq(cartItem.productId, data.productId),
        data.variantId ? eq(cartItem.variantId, data.variantId) : undefined,
      ),
    });

    if (existing) {
      return this.db
        .update(cartItem)
        .set({ quantity: existing.quantity + data.quantity })
        .where(eq(cartItem.id, existing.id))
        .returning();
    }

    return this.db.insert(cartItem).values(data).returning();
  }

  async removeCartItem(cartItemId: string) {
    return this.db.delete(cartItem).where(eq(cartItem.id, cartItemId));
  }

  // Orders
  async createOrder(data: {
    userId: string;
    marketId: string;
    total: number;
    currency?: string;
    status?: string;
    paymentId?: string;
  }) {
    return this.db.insert(order).values(data).returning();
  }

  async createOrderItem(data: {
    orderId: string;
    productId: string;
    variantId?: string;
    quantity: number;
    price: number;
  }) {
    return this.db.insert(orderItem).values(data).returning();
  }

  async getOrdersByUser(userId: string) {
    return this.db.query.order.findMany({
      where: eq(order.userId, userId),
      orderBy: [desc(order.createdAt)],
      with: {
        items: {
          with: {
            product: true,
            variant: true,
          },
        },
      },
    });
  }

  async getOrderById(orderId: string) {
    return this.db.query.order.findFirst({
      where: eq(order.id, orderId),
      with: {
        items: {
          with: {
            product: true,
            variant: true,
          },
        },
      },
    });
  }
}
