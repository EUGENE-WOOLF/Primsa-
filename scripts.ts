import { PrismaClient, Role } from "@prisma/client";
import { create } from "domain";

const prisma = new PrismaClient();

async function main() {
  // await prisma.user.deleteMany({});
  // const newUser = await prisma.user.create({
  //   data: {
  //     name: "Alice",
  //     isAdmin: true,
  //     age: 30,
  //     email: "alice@example.com",
  //     role: Role.ADMIN,
  //     userPreference: {
  //       create: {
  //         emailUpdates: true,
  //       },
  //     },
  //   },
  // });

  const newUser2 = await prisma.user.findMany({
    where: {
      userPreference: {
        emailUpdates: true,
      },
      // AND: [
      //   {
      //     email: { endsWith: "@test.com" },
      //   },
      //   { age: { equals: 25 } },
      // ],
    },
    orderBy: { age: "desc" },
  });
  console.log("Retrieved user:", newUser2);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

// select: { name: true, role: true, userPreference: true },
//   include: { userPreference: true },
