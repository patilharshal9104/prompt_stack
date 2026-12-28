"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db";

export async function onBoardUser() {
  console.log("Onboarding function called");

  const { userId } = await auth();

  console.log("Authenticated:", !!userId);

  if (!userId) return;

  const clerkUser = await currentUser();

  console.log("Clerk user found:", !!clerkUser);

  if (!clerkUser) return;

  // Keep your remaining existing code here

  const email =
    clerkUser.primaryEmailAddress?.emailAddress ??
    clerkUser.emailAddresses[0]?.emailAddress ??
    null;

  const name =
    clerkUser.fullName ??
    ([clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") ||
      null);

  await prisma.user.upsert({
    where: {
      clerkId: userId,
    },
    create: {
      clerkId: userId,
      email,
      firstName: clerkUser.firstName,
      lastName: clerkUser.lastName,
      name,
      imageUrl: clerkUser.imageUrl,
    },
    update: {
      email,
      firstName: clerkUser.firstName,
      lastName: clerkUser.lastName,
      name,
      imageUrl: clerkUser.imageUrl,
    },
  });
}
console.log("User successfully stored in database");
export const getCurrentUser = async () => {
  try {
    const user = await currentUser();

    if (!user) {
      return null;
    }

    const dbUser = await prisma.user.findUnique({
      where: {
        clerkId: user.id,
      },
      select: {
        id: true,
        email: true,
        name: true,
        imageUrl: true,
        clerkId: true,
      },
    });

    return dbUser;
  } catch (error) {
    console.error("❌ Error fetching current user:", error);
    return null;
  }
};
