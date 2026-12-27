import type { AuthRepository } from "../repository/index";

export class AuthService {
  constructor(private authRepository: AuthRepository) {}

  async signup(data: {
    name: string;
    email: string;
    password: string;
  }) {
    const existingUser = await this.authRepository.findUserByEmail(data.email);
    if (existingUser) {
      throw new Error("User already exists with this email");
    }

    const userId = crypto.randomUUID();
    await this.authRepository.createUser({
      id: userId,
      name: data.name,
      email: data.email,
      accountType: "attendee",
    });

    await this.authRepository.createAccount({
      id: crypto.randomUUID(),
      accountId: data.email,
      providerId: "credential",
      userId,
      password: data.password,
    });

    return { userId };
  }

  async login(data: { email: string; password: string }) {
    const user = await this.authRepository.findUserByEmail(data.email);
    if (!user) {
      throw new Error("Invalid credentials");
    }

    return { user };
  }

  async signout(_sessionToken: string) {
    return { status: "ok", message: "signed out" };
  }
}
