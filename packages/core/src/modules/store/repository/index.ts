import type { CoreDb } from "../../../lib/db";
import {
  market,
  merchant,
  category,
  product,
  variant,
  collection,
} from "@passry/db/schema/store-schema";
import { eq, desc, and, or, ilike } from "drizzle-orm";

export class StoreRepository {
  constructor(private db: CoreDb) {}

  // Markets
  async listMarkets() {
    return this.db.query.market.findMany({
      where: eq(market.isActive, true),
      orderBy: [desc(market.createdAt)],
    });
  }

  async getMarketByCode(code: string) {
    return this.db.query.market.findFirst({
      where: eq(market.code, code),
    });
  }

  // Merchants
  async listMerchants(marketId?: string) {
    return this.db.query.merchant.findMany({
      where: marketId ? eq(merchant.marketId, marketId) : undefined,
      orderBy: [desc(merchant.createdAt)],
      with: {
        market: true,
        products: true,
      },
    });
  }

  // Categories
  async listCategories(marketId?: string) {
    return this.db.query.category.findMany({
      where: marketId ? eq(category.marketId, marketId) : undefined,
      orderBy: [desc(category.createdAt)],
    });
  }

  // Products
  async listProducts(filters?: {
    marketId?: string;
    categoryId?: string;
    merchantId?: string;
    status?: string;
    search?: string;
  }) {
    const conditions = [];

    if (filters?.marketId) {
      conditions.push(eq(product.marketId, filters.marketId));
    }
    if (filters?.categoryId) {
      conditions.push(eq(product.categoryId, filters.categoryId));
    }
    if (filters?.merchantId) {
      conditions.push(eq(product.merchantId, filters.merchantId));
    }
    if (filters?.status) {
      conditions.push(eq(product.status, filters.status));
    }
    if (filters?.search) {
      conditions.push(
        or(
          ilike(product.title, `%${filters.search}%`),
          ilike(product.description, `%${filters.search}%`),
        ),
      );
    }

    return this.db.query.product.findMany({
      where: conditions.length ? and(...conditions) : undefined,
      orderBy: [desc(product.createdAt)],
      with: {
        market: true,
        merchant: true,
        category: true,
        variants: true,
      },
    });
  }

  async getProductById(id: string) {
    return this.db.query.product.findFirst({
      where: eq(product.id, id),
      with: {
        market: true,
        merchant: true,
        category: true,
        variants: true,
      },
    });
  }

  async getProductBySku(sku: string) {
    return this.db.query.product.findFirst({
      where: eq(product.sku, sku),
    });
  }

  async createProduct(data: {
    marketId: string;
    merchantId: string;
    categoryId?: string;
    title: string;
    description: string;
    basePrice: number;
    currency?: string;
    sku: string;
    stock?: number;
    status?: string;
    images?: string[];
    tags?: string[];
    attributes?: Record<string, unknown>;
  }) {
    return this.db.insert(product).values({
      marketId: data.marketId,
      merchantId: data.merchantId,
      categoryId: data.categoryId,
      title: data.title,
      description: data.description,
      basePrice: data.basePrice,
      currency: data.currency ?? "USD",
      sku: data.sku,
      stock: data.stock ?? 0,
      status: data.status ?? "draft",
      images: data.images ? JSON.stringify(data.images) : "[]",
      tags: data.tags ? JSON.stringify(data.tags) : "[]",
      attributes: data.attributes ? JSON.stringify(data.attributes) : "{}",
    }).returning();
  }

  async updateProduct(id: string, data: Partial<{
    title: string;
    description: string;
    basePrice: number;
    currency: string;
    sku: string;
    stock: number;
    status: string;
    images: string[];
    tags: string[];
    attributes: Record<string, unknown>;
  }>) {
    const values: Record<string, unknown> = { ...data };
    if (data.images !== undefined) values.images = JSON.stringify(data.images);
    if (data.tags !== undefined) values.tags = JSON.stringify(data.tags);
    if (data.attributes !== undefined) values.attributes = JSON.stringify(data.attributes);
    return this.db.update(product).set(values).where(eq(product.id, id)).returning();
  }

  // Variants
  async listVariants(productId: string) {
    return this.db.query.variant.findMany({
      where: eq(variant.productId, productId),
    });
  }

  async createVariant(data: {
    productId: string;
    name: string;
    price: number;
    sku: string;
    stock?: number;
    attributes?: Record<string, unknown>;
  }) {
    return this.db.insert(variant).values({
      productId: data.productId,
      name: data.name,
      price: data.price,
      sku: data.sku,
      stock: data.stock ?? 0,
      attributes: data.attributes ? JSON.stringify(data.attributes) : "{}",
    }).returning();
  }

  // Collections
  async listCollections(marketId?: string) {
    return this.db.query.collection.findMany({
      where: marketId ? eq(collection.marketId, marketId) : undefined,
      orderBy: [desc(collection.createdAt)],
      with: {
        market: true,
      },
    });
  }

  async getCollectionById(id: string) {
    return this.db.query.collection.findFirst({
      where: eq(collection.id, id),
      with: {
        market: true,
      },
    });
  }
}
