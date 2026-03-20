import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const templates = [
    {
      name: "Modern",
      description: "Clean and contemporary design with a professional look",
      category: "professional",
      isPremium: false,
      structure: JSON.stringify({
        layout: "single-column",
        sections: ["header", "summary", "experience", "education", "skills"],
        colors: { primary: "#6366f1", text: "#1f2937", bg: "#ffffff" },
      }),
    },
    {
      name: "Minimal",
      description: "Simple, elegant design that lets your content shine",
      category: "clean",
      isPremium: false,
      structure: JSON.stringify({
        layout: "single-column",
        sections: ["header", "summary", "experience", "education", "skills", "languages"],
        colors: { primary: "#18181b", text: "#374151", bg: "#ffffff" },
      }),
    },
    {
      name: "Executive",
      description: "Bold design for senior professionals and leaders",
      category: "leadership",
      isPremium: true,
      structure: JSON.stringify({
        layout: "two-column",
        sections: ["header", "summary", "experience", "education", "skills", "certifications"],
        colors: { primary: "#b45309", text: "#1f2937", bg: "#ffffff" },
      }),
    },
    {
      name: "Creative",
      description: "Standout design for creative professionals",
      category: "design",
      isPremium: true,
      structure: JSON.stringify({
        layout: "two-column",
        sections: ["header", "summary", "experience", "projects", "skills", "languages"],
        colors: { primary: "#a855f7", text: "#1f2937", bg: "#ffffff" },
      }),
    },
    {
      name: "Tech Pro",
      description: "Optimized for software engineers and tech workers",
      category: "engineering",
      isPremium: true,
      structure: JSON.stringify({
        layout: "single-column",
        sections: ["header", "summary", "experience", "projects", "skills", "certifications"],
        colors: { primary: "#10b981", text: "#1f2937", bg: "#ffffff" },
      }),
    },
    {
      name: "Classic",
      description: "Traditional resume format trusted by recruiters",
      category: "traditional",
      isPremium: false,
      structure: JSON.stringify({
        layout: "single-column",
        sections: ["header", "summary", "experience", "education", "skills"],
        colors: { primary: "#1e40af", text: "#1f2937", bg: "#ffffff" },
      }),
    },
  ];

  for (const template of templates) {
    await prisma.template.upsert({
      where: { id: template.name.toLowerCase().replace(/\s+/g, "-") },
      update: template,
      create: {
        id: template.name.toLowerCase().replace(/\s+/g, "-"),
        ...template,
      },
    });
  }

  console.log("✅ Seed completed: Templates created");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
