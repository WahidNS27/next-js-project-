import { db } from "./index";
import { users } from "./schema";

async function main() {
  console.log("Seeding database...");

  try {
    await db.insert(users).values([
      {
        name: "Admin User",
        email: "admin@example.com",
        password: "$2b$10$vpSTWCsGgRWodGIM6tcLw.Yx.5I7Rwri/cxeQBCrxlXjU2HLX4H7G",
        role: "admin",
      },
      {
        name: "John Doe",
        email: "user@example.com",
        password: "$2b$10$DfSAXPGixX64hmMPD25LkuJKbMSc9krsNlqCz4WbkQMrk7JP812TW",
        role: "user",
      },
    ]).onConflictDoNothing({ target: users.email });

    console.log("Seeding completed successfully.");
  } catch (error) {
    console.error("Error during seeding:", error);
  } finally {
    process.exit(0);
  }
}

main();
