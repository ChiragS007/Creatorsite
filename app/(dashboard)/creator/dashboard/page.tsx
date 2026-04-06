import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { ReliabilityScore } from "@/components/creator/ReliabilityScore";

export const dynamic = "force-dynamic";

export default async function CreatorDashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    include: { creator: true },
  });
  if (!dbUser || dbUser.role !== "CREATOR") {
    redirect("/auth/onboarding");
  }

  const rel = dbUser.creator?.reliabilityScore ?? 0;

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-label">
        Overview
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
          {dbUser.creator?.displayName ?? "Your profile"}
        </h1>
        <ReliabilityScore value={rel} />
      </div>
      <p className="mt-3 text-base leading-relaxed text-muted">
        Connect social accounts, manage offers, and track earnings as features
        ship.
      </p>
      <Card className="mt-8 shadow-lift">
        <p className="text-sm leading-relaxed text-muted">
          Next: connect Instagram (and other platforms), browse public
          campaigns, and respond to brand offers.
        </p>
        <Link
          href="/#work"
          className="mt-6 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          View platform overview →
        </Link>
      </Card>
    </div>
  );
}
