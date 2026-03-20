import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

// GET single portfolio
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const portfolio = await prisma.portfolio.findFirst({
      where: { id, userId: session.user.id },
    });

    if (!portfolio) {
      return NextResponse.json({ error: "Portfolio not found" }, { status: 404 });
    }

    return NextResponse.json({
      portfolio: {
        ...portfolio,
        content: typeof portfolio.content === "string" ? JSON.parse(portfolio.content) : portfolio.content,
      },
    });
  } catch (error) {
    console.error("Error fetching portfolio:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

// UPDATE portfolio
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();

    const existing = await prisma.portfolio.findFirst({
      where: { id, userId: session.user.id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Portfolio not found" }, { status: 404 });
    }

    const portfolio = await prisma.portfolio.update({
      where: { id },
      data: {
        title: body.title ?? existing.title,
        theme: body.theme ?? existing.theme,
        content: body.content ? JSON.stringify(body.content) : existing.content,
        isPublished: body.isPublished ?? existing.isPublished,
        seoTitle: body.seoTitle ?? existing.seoTitle,
        seoDesc: body.seoDesc ?? existing.seoDesc,
      },
    });

    return NextResponse.json({
      portfolio: { ...portfolio, content: typeof portfolio.content === "string" ? JSON.parse(portfolio.content) : portfolio.content },
    });
  } catch (error) {
    console.error("Error updating portfolio:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

// DELETE portfolio
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const existing = await prisma.portfolio.findFirst({
      where: { id, userId: session.user.id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Portfolio not found" }, { status: 404 });
    }

    await prisma.portfolio.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting portfolio:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
