import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { Role } from "@prisma/client";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const email = user?.email;
  if (!user || !email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { role?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (body.role !== "BRAND" && body.role !== "CREATOR") {
    return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  }

  const role = body.role as Role;

  const existing = await prisma.user.findUnique({ where: { id: user.id } });
  if (existing && existing.role !== "PENDING") {
    return NextResponse.json({ error: "Already onboarded" }, { status: 400 });
  }

  const display =
    (user.user_metadata?.full_name as string | undefined) ??
    email.split("@")[0] ??
    "User";

  await prisma.$transaction(async (tx) => {
    await tx.user.upsert({
      where: { id: user.id },
      create: {
        id: user.id,
        email,
        role,
      },
      update: { role },
    });

    if (role === "BRAND") {
      const hasBrand = await tx.brand.findUnique({
        where: { userId: user.id },
      });
      if (!hasBrand) {
        await tx.brand.create({
          data: {
            userId: user.id,
            name: display,
            category: "saas",
            buyerPersona: {},
          },
        });
      }
    } else {
      const hasCreator = await tx.creator.findUnique({
        where: { userId: user.id },
      });
      if (!hasCreator) {
        await tx.creator.create({
          data: {
            userId: user.id,
            displayName: display,
            contentCategories: [],
            contentStyle: [],
            languages: ["en"],
            countries: ["US"],
          },
        });
      }
    }
  });

  return NextResponse.json({ ok: true, role });
}
