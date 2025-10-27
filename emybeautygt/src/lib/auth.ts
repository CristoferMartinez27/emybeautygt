import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function verifyAdmin(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.passwordHash) return false;
  return bcrypt.compare(password, user.passwordHash);
}
