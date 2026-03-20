import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import PortfolioView from "./PortfolioView";

interface PortfolioContent {
  headline?: string;
  bio?: string;
  avatar?: string;
  projects?: Array<{
    id: string;
    title: string;
    description?: string;
    image?: string;
    url?: string;
    tags?: string[];
  }>;
  skills?: string[];
  socialLinks?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
  contactEmail?: string;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const portfolio = await prisma.portfolio.findUnique({
    where: { slug },
    include: { user: { select: { name: true } } },
  });

  if (!portfolio) return { title: "Portfolio Not Found" };

  return {
    title: portfolio.seoTitle || `${portfolio.title} | BuildMe AI`,
    description: portfolio.seoDesc || `Portfolio by ${portfolio.user.name}`,
  };
}

export default async function PublicPortfolioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const portfolio = await prisma.portfolio.findUnique({
    where: { slug },
    include: { user: { select: { name: true, image: true } } },
  });

  if (!portfolio || !portfolio.isPublished) {
    notFound();
  }

  const rawContent = typeof portfolio.content === "string" ? JSON.parse(portfolio.content) : portfolio.content;
  const content = rawContent as PortfolioContent;

  return (
    <PortfolioView
      portfolio={{
        title: portfolio.title,
        theme: portfolio.theme,
        userName: portfolio.user.name || "Anonymous",
        userImage: portfolio.user.image || null,
        content,
      }}
    />
  );
}
