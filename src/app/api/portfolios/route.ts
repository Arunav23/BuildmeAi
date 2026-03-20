import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { slugify } from "@/utils/helpers";

// GET all portfolios
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const portfolios = await prisma.portfolio.findMany({
      where: { userId: session.user.id },
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json({
      portfolios: portfolios.map((p: typeof portfolios[number]) => ({
        ...p,
        content: typeof p.content === "string" ? JSON.parse(p.content) : p.content,
      })),
    });
  } catch (error) {
    console.error("Error fetching portfolios:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

// CREATE portfolio
export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const title = body.title || "My Portfolio";

    // Generate unique slug
    let slug = slugify(title);
    let attempt = 0;
    while (true) {
      const existing = await prisma.portfolio.findUnique({ where: { slug } });
      if (!existing) break;
      attempt++;
      slug = `${slugify(title)}-${attempt}`;
    }

    const portfolio = await prisma.portfolio.create({
      data: {
        userId: session.user.id,
        title,
        slug,
        content: JSON.stringify(body.content || {}),
      },
    });

    return NextResponse.json({
      portfolio: { ...portfolio, content: JSON.parse(portfolio.content) },
    }, { status: 201 });
  } catch (error) {
    console.error("Error creating portfolio:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
