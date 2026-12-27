import type { CommerceRepository } from "../repository";

export class CommerceService {
  constructor(private commerceRepository: CommerceRepository) {}

  // Carts
  async getCart(userId: string) {
    let cart = await this.commerceRepository.getCartByUser(userId);
    if (!cart) {
      throw new Error("Cart not found");
    }
    return cart;
  }

  async createCart(userId: string, marketId: string) {
    return this.commerceRepository.createCart({ userId, marketId });
  }

  async addToCart(data: {
    cartId: string;
    productId: string;
    variantId?: string;
    quantity: number;
  }) {
    return this.commerceRepository.addCartItem(data);
  }

  async removeFromCart(cartItemId: string) {
    return this.commerceRepository.removeCartItem(cartItemId);
  }

  // Orders
  async createOrder(data: {
    userId: string;
    marketId: string;
    total: number;
    currency?: string;
    items: Array<{
      productId: string;
      variantId?: string;
      quantity: number;
      price: number;
    }>;
  }) {
    const orderResult = await this.commerceRepository.createOrder({
      userId: data.userId,
      marketId: data.marketId,
      total: data.total,
      currency: data.currency ?? "USD",
      status: "pending",
    });

    const orderId = orderResult[0].id;

    const orderItems = await Promise.all(
      data.items.map((item) =>
        this.commerceRepository.createOrderItem({
          orderId,
          productId: item.productId,
          variantId: item.variantId,
          quantity: item.quantity,
          price: item.price,
        }),
      ),
    );

    return { order: orderResult[0], items: orderItems };
  }

  async getOrders(userId: string) {
    return this.commerceRepository.getOrdersByUser(userId);
  }

  async getOrder(orderId: string) {
    const order = await this.commerceRepository.getOrderById(orderId);
    if (!order) {
      throw new Error("Order not found");
    }
    return order;
  }
}
