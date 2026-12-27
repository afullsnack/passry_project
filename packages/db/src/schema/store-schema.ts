import { relations } from "drizzle-orm";
import {
  index,
  integer,
  real,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core";
import { createSelectSchema } from "drizzle-zod";

import { user } from "./auth-schema";

// Markets: china, local, global
export const market = sqliteTable("market", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(), // 'China', 'Local', 'Global'
  code: text("code").notNull().unique(), // 'china', 'local', 'global'
  currency: text("currency").notNull().default("USD"),
  shippingZones: text("shipping_zones").notNull().default("[]"), // JSON array
  taxSettings: text("tax_settings").notNull().default("{}"), // JSON object
  isActive: integer("is_active", { mode: "boolean" }).default(true).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const selectMarketSchema = createSelectSchema(market);
export const insertMarketSchema = createSelectSchema(market)
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchMarketSchema = insertMarketSchema.partial();

// Merchants
export const merchant = sqliteTable("merchant", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  marketId: text("market_id")
    .notNull()
    .references(() => market.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  location: text("location"),
  verificationStatus: text("verification_status").notNull().default("unverified"), // unverified, verified, suspended
  rating: real("rating").default(0),
  logoUrl: text("logo_url"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const selectMerchantSchema = createSelectSchema(merchant);
export const insertMerchantSchema = createSelectSchema(merchant)
  .required({
    userId: true,
    marketId: true,
  })
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchMerchantSchema = insertMerchantSchema.partial();

// Categories
export const category = sqliteTable("category", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  marketId: text("market_id")
    .notNull()
    .references(() => market.id, { onDelete: "cascade" }),
  parentId: text("parent_id"),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const selectCategorySchema = createSelectSchema(category);
export const insertCategorySchema = createSelectSchema(category)
  .required({
    marketId: true,
  })
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchCategorySchema = insertCategorySchema.partial();

// Products
export const product = sqliteTable("product", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  marketId: text("market_id")
    .notNull()
    .references(() => market.id, { onDelete: "cascade" }),
  merchantId: text("merchant_id")
    .notNull()
    .references(() => merchant.id, { onDelete: "cascade" }),
  categoryId: text("category_id").references(() => category.id, { onDelete: "set null" }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  basePrice: real("base_price").notNull(),
  currency: text("currency").notNull().default("USD"),
  sku: text("sku").notNull().unique(),
  stock: integer("stock").notNull().default(0),
  status: text("status").notNull().default("draft"), // draft, published, archived
  images: text("images").notNull().default("[]"), // JSON array of image URLs
  tags: text("tags").notNull().default("[]"), // JSON array of tags
  attributes: text("attributes").notNull().default("{}"), // JSON object
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (table) => [
  index("product_market_idx").on(table.marketId),
  index("product_merchant_idx").on(table.merchantId),
  index("product_category_idx").on(table.categoryId),
  index("product_status_idx").on(table.status),
]);

export const selectProductSchema = createSelectSchema(product);
export const insertProductSchema = createSelectSchema(product)
  .required({
    marketId: true,
    merchantId: true,
  })
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchProductSchema = insertProductSchema.partial();

// Product Variants
export const variant = sqliteTable("variant", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  productId: text("product_id")
    .notNull()
    .references(() => product.id, { onDelete: "cascade" }),
  name: text("name").notNull(), // e.g. 'Size', 'Color', 'Voltage'
  price: real("price").notNull(),
  sku: text("sku").notNull().unique(),
  stock: integer("stock").notNull().default(0),
  attributes: text("attributes").notNull().default("{}"), // JSON object { size: 'M', color: 'red' }
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (table) => [
  index("variant_product_idx").on(table.productId),
]);

export const selectVariantSchema = createSelectSchema(variant);
export const insertVariantSchema = createSelectSchema(variant)
  .required({
    productId: true,
  })
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchVariantSchema = insertVariantSchema.partial();

// Collections (curated product groups)
export const collection = sqliteTable("collection", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  marketId: text("market_id")
    .notNull()
    .references(() => market.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  featured: integer("featured", { mode: "boolean" }).default(false).notNull(),
  products: text("products").notNull().default("[]"), // JSON array of product IDs
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
}, (table) => [
  index("collection_market_idx").on(table.marketId),
]);

export const selectCollectionSchema = createSelectSchema(collection);
export const insertCollectionSchema = createSelectSchema(collection)
  .required({
    marketId: true,
  })
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchCollectionSchema = insertCollectionSchema.partial();

// Relations
export const marketRelations = relations(market, ({ many }) => ({
  merchants: many(merchant),
  categories: many(category),
  products: many(product),
  collections: many(collection),
}));

export const merchantRelations = relations(merchant, ({ one, many }) => ({
  user: one(user, {
    fields: [merchant.userId],
    references: [user.id],
  }),
  market: one(market, {
    fields: [merchant.marketId],
    references: [market.id],
  }),
  products: many(product),
}));

export const categoryRelations = relations(category, ({ one, many }) => ({
  market: one(market, {
    fields: [category.marketId],
    references: [market.id],
  }),
  parent: one(category, {
    fields: [category.parentId],
    references: [category.id],
  }),
  children: many(category, {
    relationName: "category_parent",
  }),
  products: many(product),
}));

export const productRelations = relations(product, ({ one, many }) => ({
  market: one(market, {
    fields: [product.marketId],
    references: [market.id],
  }),
  merchant: one(merchant, {
    fields: [product.merchantId],
    references: [merchant.id],
  }),
  category: one(category, {
    fields: [product.categoryId],
    references: [category.id],
  }),
  variants: many(variant),
}));

export const variantRelations = relations(variant, ({ one }) => ({
  product: one(product, {
    fields: [variant.productId],
    references: [product.id],
  }),
}));

export const collectionRelations = relations(collection, ({ one }) => ({
  market: one(market, {
    fields: [collection.marketId],
    references: [market.id],
  }),
}));
