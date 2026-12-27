import { Elysia } from "elysia";
import { z } from "zod";
import type { CoreDb } from "../../../lib/db";
import type { R2Storage } from "../../../lib/r2";
import { StoreRepository } from "../repository/index";
import { StoreService } from "../services/index";

interface StoreRoutesDeps {
  db: CoreDb;
  r2: R2Storage;
}

export function storeRoutes(deps: StoreRoutesDeps) {
  const storeRepository = new StoreRepository(deps.db);
  const storeService = new StoreService(storeRepository);

  return new Elysia({ prefix: "/store" })
    .get("/markets", async () => {
      const markets = await storeService.listMarkets();
      return { status: "ok", data: markets };
    })
    .get("/markets/:code", async ({ params }) => {
      const market = await storeService.getMarket(params.code);
      return { status: "ok", data: market };
    })
    .get("/merchants", async ({ query }) => {
      const merchants = await storeService.listMerchants(
        query.marketId as string | undefined,
      );
      return { status: "ok", data: merchants };
    })
    .get("/categories", async ({ query }) => {
      const categories = await storeService.listCategories(
        query.marketId as string | undefined,
      );
      return { status: "ok", data: categories };
    })
    .get("/products", async ({ query }) => {
      const products = await storeService.listProducts({
        marketId: query.marketId as string | undefined,
        categoryId: query.categoryId as string | undefined,
        merchantId: query.merchantId as string | undefined,
        status: query.status as string | undefined,
        search: query.search as string | undefined,
      });
      return { status: "ok", data: products };
    })
    .get("/products/:id", async ({ params }) => {
      const product = await storeService.getProduct(params.id);
      return { status: "ok", data: product };
    })
    .post(
      "/products",
      async ({ body }) => {
        const result = await storeService.createProduct({
          marketId: (body as any).marketId,
          merchantId: (body as any).merchantId,
          categoryId: (body as any).categoryId,
          title: (body as any).title,
          description: (body as any).description,
          basePrice: (body as any).basePrice,
          currency: (body as any).currency,
          sku: (body as any).sku,
          stock: (body as any).stock,
          status: (body as any).status,
          images: (body as any).images,
          tags: (body as any).tags,
          attributes: (body as any).attributes,
        });
        return { status: "ok", data: result };
      },
      {
        body: z.object({
          marketId: z.string().min(1),
          merchantId: z.string().min(1),
          categoryId: z.string().optional(),
          title: z.string().min(1),
          description: z.string().min(1),
          basePrice: z.number().positive(),
          currency: z.string().optional(),
          sku: z.string().min(1),
          stock: z.number().int().nonnegative().optional(),
          status: z.string().optional(),
          images: z.array(z.string()).optional(),
          tags: z.array(z.string()).optional(),
          attributes: z.record(z.any()).optional(),
        }),
      },
    )
    .get("/products/:productId/variants", async ({ params }) => {
      const variants = await storeService.listVariants(params.productId);
      return { status: "ok", data: variants };
    })
    .post(
      "/products/:productId/variants",
      async ({ params, body }) => {
        const result = await storeService.createVariant({
          productId: params.productId,
          name: (body as any).name,
          price: (body as any).price,
          sku: (body as any).sku,
          stock: (body as any).stock,
          attributes: (body as any).attributes,
        });
        return { status: "ok", data: result };
      },
      {
        body: z.object({
          name: z.string().min(1),
          price: z.number().positive(),
          sku: z.string().min(1),
          stock: z.number().int().nonnegative().optional(),
          attributes: z.record(z.any()).optional(),
        }),
      },
    )
    .get("/collections", async ({ query }) => {
      const collections = await storeService.listCollections(
        query.marketId as string | undefined,
      );
      return { status: "ok", data: collections };
    })
    .get("/collections/:id", async ({ params }) => {
      const collection = await storeService.getCollection(params.id);
      return { status: "ok", data: collection };
    });
}
