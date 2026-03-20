import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { resumeId, format = "PDF" } = body;

    if (!resumeId) {
      return NextResponse.json({ error: "Resume ID is required" }, { status: 400 });
    }

    const resume = await prisma.resume.findFirst({
      where: { id: resumeId, userId: session.user.id },
    });

    if (!resume) {
      return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

    // Check download limits for free users
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (user?.plan === "FREE") {
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0);

      const monthlyDownloads = await prisma.download.count({
        where: {
          userId: session.user.id,
          createdAt: { gte: startOfMonth },
        },
      });

      if (monthlyDownloads >= 3) {
        return NextResponse.json(
          { error: "Monthly download limit reached. Upgrade to Pro for unlimited downloads." },
          { status: 403 }
        );
      }
    }

    // Track download
    await prisma.download.create({
      data: {
        userId: session.user.id,
        resumeId,
        format,
      },
    });

    // Parse content
    const content = typeof resume.content === "string" ? JSON.parse(resume.content) : resume.content;

    return NextResponse.json({
      success: true,
      content,
      format,
      message: `Resume exported as ${format}`,
    });
  } catch (error) {
    console.error("Export error:", error);
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
