import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

// GET all resumes for current user
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const resumes = await prisma.resume.findMany({
      where: { userId: session.user.id },
      orderBy: { updatedAt: "desc" },
      include: { template: true, _count: { select: { downloads: true, versions: true } } },
    });

    // Parse JSON content strings
    const parsed = resumes.map((r: typeof resumes[number]) => ({
      ...r,
      content: typeof r.content === "string" ? JSON.parse(r.content) : r.content,
    }));

    return NextResponse.json({ resumes: parsed });
  } catch (error) {
    console.error("Error fetching resumes:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

// CREATE a new resume
export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    const resume = await prisma.resume.create({
      data: {
        userId: session.user.id,
        title: body.title || "Untitled Resume",
        content: JSON.stringify(body.content || {}),
        templateId: body.templateId || null,
      },
    });

    return NextResponse.json({ resume: { ...resume, content: JSON.parse(resume.content) } }, { status: 201 });
  } catch (error) {
    console.error("Error creating resume:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
