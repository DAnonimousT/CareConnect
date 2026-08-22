import type { NextAuthOptions } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { db } from "@/lib/db"

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [Credentials({
    credentials: { email: {}, password: {} },
    async authorize(credentials) {
      const email = typeof credentials?.email === "string" ? credentials.email.toLowerCase().trim() : ""
      const password = typeof credentials?.password === "string" ? credentials.password : ""
      const [rows] = await db.query<import("mysql2").RowDataPacket[] & Array<{ id: string; name: string; email: string; password_hash: string; role: string; profile_image: string | null }>>(
        "SELECT id, name, email, password_hash, role, profile_image FROM users WHERE email = ?", [email],
      )
      const user = rows[0]
      if (!user || !(await bcrypt.compare(password, user.password_hash))) return null
      return { id: user.id, name: user.name, email: user.email, image: user.profile_image, role: user.role }
    },
  })],
  callbacks: {
    jwt({ token, user, trigger, session }) {
      if (user) token.role = user.role
      if (trigger === "update") {
        if (typeof session?.image === "string") token.picture = session.image
        if (typeof session?.name === "string") token.name = session.name
      }
      return token
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub!
        session.user.role = token.role as string
        session.user.image = typeof token.picture === "string" ? token.picture : null
      }
      return session
    },
  },
}
