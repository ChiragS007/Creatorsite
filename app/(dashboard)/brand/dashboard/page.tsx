import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export const dynamic = "force-dynamic";

export default async function BrandDashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    include: { brand: true },
  });
  if (!dbUser || dbUser.role !== "BRAND") {
    redirect("/auth/onboarding");
  }

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-label">
        Overview
      </p>
      <h1 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
        {dbUser.brand?.name ?? "Your brand"}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-muted">
        Campaigns, buyer persona, and creator discovery will live here as you
        build out the product.
      </p>
      <Card className="mt-8 shadow-lift">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="brand">Buyer persona</Badge>
          <Badge tone="neutral">Campaigns</Badge>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Next: refine your buyer persona, browse creators by match score, and
          publish your first campaign.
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
