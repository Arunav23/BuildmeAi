import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const resumeSchema = z.object({
  title: z.string().min(1, "Title is required"),
  personalInfo: z.object({
    fullName: z.string().min(1, "Full name is required"),
    email: z.string().email("Invalid email"),
    phone: z.string().optional(),
    location: z.string().optional(),
    linkedin: z.string().optional(),
    website: z.string().optional(),
    summary: z.string().optional(),
  }),
  experience: z.array(
    z.object({
      id: z.string(),
      company: z.string(),
      position: z.string(),
      startDate: z.string(),
      endDate: z.string().optional(),
      current: z.boolean().default(false),
      description: z.string().optional(),
      bullets: z.array(z.string()).default([]),
    })
  ).default([]),
  education: z.array(
    z.object({
      id: z.string(),
      institution: z.string(),
      degree: z.string(),
      field: z.string().optional(),
      startDate: z.string(),
      endDate: z.string().optional(),
      gpa: z.string().optional(),
    })
  ).default([]),
  skills: z.array(z.string()).default([]),
  certifications: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      issuer: z.string().optional(),
      date: z.string().optional(),
    })
  ).default([]),
  projects: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      description: z.string().optional(),
      url: z.string().optional(),
      technologies: z.array(z.string()).default([]),
    })
  ).default([]),
  languages: z.array(
    z.object({
      name: z.string(),
      proficiency: z.string(),
    })
  ).default([]),
});

export const portfolioSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(3, "Slug must be at least 3 characters"),
  theme: z.string().default("modern"),
  content: z.object({
    headline: z.string().optional(),
    bio: z.string().optional(),
    avatar: z.string().optional(),
    projects: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        description: z.string().optional(),
        image: z.string().optional(),
        url: z.string().optional(),
        tags: z.array(z.string()).default([]),
      })
    ).default([]),
    skills: z.array(z.string()).default([]),
    socialLinks: z.object({
      github: z.string().optional(),
      linkedin: z.string().optional(),
      twitter: z.string().optional(),
      website: z.string().optional(),
    }).default({}),
    contactEmail: z.string().email().optional(),
  }),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type ResumeInput = z.infer<typeof resumeSchema>;
export type PortfolioInput = z.infer<typeof portfolioSchema>;
