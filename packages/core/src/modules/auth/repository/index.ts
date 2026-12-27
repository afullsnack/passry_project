import type { CoreDb } from "../../../lib/db";
import { user, session, account } from "@passry/db/schema/auth-schema";
import { eq } from "drizzle-orm";

export class AuthRepository {
  constructor(private db: CoreDb) {}

  async findUserById(id: string) {
    return this.db.query.user.findFirst({
      where: eq(user.id, id),
    });
  }

  async findUserByEmail(email: string) {
    return this.db.query.user.findFirst({
      where: eq(user.email, email),
    });
  }

  async findSessionByToken(token: string) {
    return this.db.query.session.findFirst({
      where: eq(session.token, token),
    });
  }

  async createUser(data: {
    id: string;
    name: string;
    email: string;
    image?: string;
    accountType?: "attendee" | "organizer" | "merchant";
  }) {
    return this.db
      .insert(user)
      .values({
        id: data.id,
        name: data.name,
        email: data.email,
        image: data.image,
        accountType: (data.accountType || "attendee") as "attendee" | "organizer" | "merchant",
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();
  }

  async createSession(data: {
    id: string;
    token: string;
    expiresAt: Date;
    ipAddress?: string;
    userAgent?: string;
    userId: string;
  }) {
    return this.db
      .insert(session)
      .values({
        id: data.id,
        token: data.token,
        expiresAt: data.expiresAt,
        ipAddress: data.ipAddress,
        userAgent: data.userAgent,
        userId: data.userId,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();
  }

  async createAccount(data: {
    id: string;
    accountId: string;
    providerId: string;
    userId: string;
    accessToken?: string;
    refreshToken?: string;
    idToken?: string;
    password?: string;
  }) {
    return this.db
      .insert(account)
      .values({
        id: data.id,
        accountId: data.accountId,
        providerId: data.providerId,
        userId: data.userId,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        idToken: data.idToken,
        password: data.password,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();
  }

  async updateUser(
    id: string,
    data: Partial<{
      name: string;
      email: string;
      image: string;
      accountType: "attendee" | "organizer" | "merchant";
    }>,
  ) {
    return this.db
      .update(user)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(user.id, id))
      .returning();
  }
}
