import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

// GET single resume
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

    const resume = await prisma.resume.findFirst({
      where: { id, userId: session.user.id },
      include: { template: true, versions: { orderBy: { createdAt: "desc" }, take: 10 } },
    });

    if (!resume) {
      return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

    return NextResponse.json({
      resume: {
        ...resume,
        content: typeof resume.content === "string" ? JSON.parse(resume.content) : resume.content,
        versions: resume.versions.map((v: typeof resume.versions[number]) => ({
          ...v,
          content: typeof v.content === "string" ? JSON.parse(v.content) : v.content,
        })),
      },
    });
  } catch (error) {
    console.error("Error fetching resume:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

// UPDATE resume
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

    const existing = await prisma.resume.findFirst({
      where: { id, userId: session.user.id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

    // Save version before updating
    if (body.saveVersion) {
      await prisma.version.create({
        data: {
          resumeId: id,
          content: existing.content,
          label: body.versionLabel || `Version ${new Date().toLocaleString()}`,
        },
      });
    }

    const resume = await prisma.resume.update({
      where: { id },
      data: {
        title: body.title ?? existing.title,
        content: body.content ? JSON.stringify(body.content) : existing.content,
        templateId: body.templateId !== undefined ? body.templateId : existing.templateId,
        atsScore: body.atsScore ?? existing.atsScore,
        isPublic: body.isPublic ?? existing.isPublic,
      },
    });

    return NextResponse.json({
      resume: { ...resume, content: typeof resume.content === "string" ? JSON.parse(resume.content) : resume.content },
    });
  } catch (error) {
    console.error("Error updating resume:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

// DELETE resume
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

    const existing = await prisma.resume.findFirst({
      where: { id, userId: session.user.id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

    await prisma.resume.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting resume:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
