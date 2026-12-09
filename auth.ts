import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { z } from "zod";
import { sql } from "@/lib/db";

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = z
          .object({
            email: z.string().email(),
            password: z.string().min(1),
          })
          .safeParse(credentials);

        if (!parsed.success) {
          return null;
        }

        const users = await sql`
          SELECT id, name, email, password
          FROM users
          WHERE email = ${parsed.data.email}
          LIMIT 1
        `;

        const user = users[0];

        if (!user) {
          return null;
        }

        const passwordMatches = await compare(
          parsed.data.password,
          String(user.password),
        );

        if (!passwordMatches) {
          return null;
        }

        return {
          id: String(user.id),
          name: String(user.name),
          email: String(user.email),
        };
      },
    }),
  ],
});
