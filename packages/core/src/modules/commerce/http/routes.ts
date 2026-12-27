import { Elysia } from "elysia";
import { z } from "zod";
import type { CoreDb } from "../../../lib/db";
import type { R2Storage } from "../../../lib/r2";
import { CommerceRepository } from "../repository/index";
import { CommerceService } from "../services/index";

interface CommerceRoutesDeps {
  db: CoreDb;
  r2: R2Storage;
}

export function commerceRoutes(deps: CommerceRoutesDeps) {
  const commerceRepository = new CommerceRepository(deps.db);
  const commerceService = new CommerceService(commerceRepository);

  return new Elysia({ prefix: "/commerce" })
    .get("/carts/:userId", async ({ params }) => {
      const cart = await commerceService.getCart(params.userId);
      return { status: "ok", data: cart };
    })
    .post(
      "/carts",
      async ({ body }) => {
        const result = await commerceService.createCart(
          (body as any).userId,
          (body as any).marketId,
        );
        return { status: "ok", data: result };
      },
      {
        body: z.object({
          userId: z.string().min(1),
          marketId: z.string().min(1),
        }),
      },
    )
    .post(
      "/carts/:cartId/items",
      async ({ params, body }) => {
        const result = await commerceService.addToCart({
          cartId: params.cartId,
          productId: (body as any).productId,
          variantId: (body as any).variantId,
          quantity: (body as any).quantity,
        });
        return { status: "ok", data: result };
      },
      {
        body: z.object({
          productId: z.string().min(1),
          variantId: z.string().optional(),
          quantity: z.number().int().positive().default(1),
        }),
      },
    )
    .delete("/cart-items/:cartItemId", async ({ params }) => {
      await commerceService.removeFromCart(params.cartItemId);
      return { status: "ok", message: "item removed" };
    })
    .post(
      "/orders",
      async ({ body }) => {
        const result = await commerceService.createOrder({
          userId: (body as any).userId,
          marketId: (body as any).marketId,
          total: (body as any).total,
          currency: (body as any).currency,
          items: (body as any).items,
        });
        return { status: "ok", data: result };
      },
      {
        body: z.object({
          userId: z.string().min(1),
          marketId: z.string().min(1),
          total: z.number().positive(),
          currency: z.string().optional(),
          items: z.array(
            z.object({
              productId: z.string().min(1),
              variantId: z.string().optional(),
              quantity: z.number().int().positive(),
              price: z.number().positive(),
            }),
          ),
        }),
      },
    )
    .get("/orders/:userId", async ({ params }) => {
      const orders = await commerceService.getOrders(params.userId);
      return { status: "ok", data: orders };
    })
    .get("/orders/:orderId/details", async ({ params }) => {
      const order = await commerceService.getOrder(params.orderId);
      return { status: "ok", data: order };
    });
}
