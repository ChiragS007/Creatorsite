import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { OnboardingForm } from "./onboarding-form";

export const dynamic = "force-dynamic";

export default async function OnboardingPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    redirect("/auth/login");
  }

  await prisma.user.upsert({
    where: { id: user.id },
    create: {
      id: user.id,
      email: user.email,
      role: "PENDING",
    },
    update: {},
  });

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
  if (dbUser?.role === "BRAND") {
    redirect("/brand/dashboard");
  }
  if (dbUser?.role === "CREATOR") {
    redirect("/creator/dashboard");
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <OnboardingForm />
    </div>
  );
}
