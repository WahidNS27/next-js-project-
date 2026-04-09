import { db } from "../db";   // kalau db memang di lib
import { users } from "../db/schema"; // ← FIX di sini
import bcrypt from "bcryptjs";

async function main() {
  console.log("🌱 Seeding database...");

  const hashedPassword = await bcrypt.hash("123456", 10);

  await db.insert(users).values([
    {
      name: "Admin",
      email: "admin@mail.com",
      password: hashedPassword,
      role: "admin",
    },
  ]);

  console.log("✅ Seed selesai!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});