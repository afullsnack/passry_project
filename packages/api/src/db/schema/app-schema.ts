import { relations } from "drizzle-orm";
import {
  index,
  integer,
  primaryKey,
  real,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core";
import { createSchemaFactory, createSelectSchema } from "drizzle-zod";

import { user } from "./auth-schema";

const { createInsertSchema } = createSchemaFactory({
  coerce: {
    date: true,
  },
});

// Organization
export const organization = sqliteTable("organization", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  ownerId: text("owner_id")
    .notNull()
    .references(() => user.id, { onDelete: "set null" }),
  name: text("name").notNull(),
  description: text("description").notNull(),
  followers: integer("followers"),
  likes: integer("likes"),
  coverImageUrl: text("cover_image"),
  coverImageKey: text("cover_image_key"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(
    () => /* @__PURE__ */ new Date(),
  ),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(
    () => /* @__PURE__ */ new Date(),
  ),
});

export const selectOrgSchema = createSelectSchema(organization);
export const insertOrgSchema = createInsertSchema(organization, {
  name: (schema) => schema.min(6),
})
  .required({
    ownerId: true,
  })
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchOrgSchema = insertOrgSchema.partial();

export const event = sqliteTable("event", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  orgId: text("org_id")
    .notNull()
    .references(() => organization.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  country: text("country").notNull(),
  city: text("city").notNull(),
  dateTime: integer("date_time", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  venueName: text("venue_name").notNull(),
  address: text("full_address").notNull(),
  coverUrlKey: text("cover_url_key"),
  coverUrl: text("cover_url"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(
    () => /* @__PURE__ */ new Date(),
  ),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(
    () => /* @__PURE__ */ new Date(),
  ),
});

export const selectEventSchema = createSelectSchema(event);
export const insertEventSchema = createInsertSchema(event, {
  title: (schema) => schema.min(6),
})
  .required({
    title: true,
    orgId: true,
  })
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchEventSchema = insertEventSchema.partial();

export const ticket = sqliteTable("ticket", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  price: real("price").notNull(),
  quantity: integer("quantity").notNull(),
  saleStart: integer("sale_start", { mode: "timestamp" }),
  saleEnd: integer("sale_end", { mode: "timestamp" }),
  isFree: integer("is_free", { mode: "boolean" }).default(false),
  imageKey: text("image_key"),
  imageUrl: text("image_url"),
  eventId: text("event_id").references(() => event.id, { onDelete: "cascade" }),
  orgId: text("org_id").references(() => organization.id, {
    onDelete: "cascade",
  }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(
    () => /* @__PURE__ */ new Date(),
  ),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(
    () => /* @__PURE__ */ new Date(),
  ),
});

export const selectTicketSchema = createSelectSchema(ticket);
export const insertTicketSchema = createInsertSchema(ticket, {
  name: (schema) => schema.min(1),
})
  .required({
    price: true,
    quantity: true,
    eventId: true,
    orgId: true,
  })
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchTicketSchema = insertEventSchema.partial();

export const community = sqliteTable("community", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  orgId: text("org_id").references(() => organization.id, {
    onDelete: "cascade",
  }),
  eventId: text("event_id").references(() => event.id, { onDelete: "cascade" }),
  socialNetworkId: text("social_network_id").notNull(),
  socialNetworkLabel: text("social_network_label").notNull(),
  url: text("url"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(
    () => /* @__PURE__ */ new Date(),
  ),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(
    () => /* @__PURE__ */ new Date(),
  ),
});

export const selectCommunitySchema = createSelectSchema(community);
export const insertCommunitySchema = createInsertSchema(community, {
  url: (schema) => schema.url(),
})
  .required({
    orgId: true,
    eventId: true,
    socialNetworkId: true,
    socialNetworkLabel: true,
  })
  .omit({
    id: true,
    createdAt: true,
    updatedAt: true,
  });
export const patchCommunitySchema = insertCommunitySchema.partial();

// Event likes
export const eventLikes = sqliteTable(
  "event_likes",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    eventId: text("event_id")
      .notNull()
      .references(() => event.id, { onDelete: "cascade" }),
    likedAt: integer("liked_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
  },
  (table) => [
    primaryKey({ columns: [table.userId, table.eventId] }),
    index("event_likes_user_idx").on(table.userId),
    index("event_likes_event_idx").on(table.eventId),
  ],
);

export const selectEventLikesSchema = createSelectSchema(eventLikes);
export const insertEventLikeSchema = createInsertSchema(eventLikes).required({
  userId: true,
  eventId: true,
  likedAt: true,
});

export const organizationRelations = relations(
  organization,
  ({ one, many }) => ({
    owner: one(user, {
      fields: [organization.ownerId],
      references: [user.id],
    }),
    communities: many(community),
    events: many(event),
  }),
);

export const eventRelations = relations(event, ({ one, many }) => ({
  organization: one(organization, {
    fields: [event.orgId],
    references: [organization.id],
  }),
  tickets: many(ticket),
  communities: many(community),
}));

export const ticketRelations = relations(ticket, ({ one }) => ({
  event: one(event, {
    fields: [ticket.eventId],
    references: [event.id],
  }),
}));

export const communityRelations = relations(community, ({ one }) => ({
  event: one(event, {
    fields: [community.eventId],
    references: [event.id],
  }),
  organization: one(organization, {
    fields: [community.orgId],
    references: [organization.id],
  }),
}));

export const eventLikeRelations = relations(eventLikes, ({ one }) => ({
  event: one(event, {
    fields: [eventLikes.eventId],
    references: [event.id],
  }),
  user: one(user, {
    fields: [eventLikes.userId],
    references: [user.id],
  }),
}));
