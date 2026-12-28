import { z } from "zod";
import {
  APPLICATION_STATUSES,
  ARTICLE_STATUSES,
  JOURNAL_CATEGORIES,
  SUBMISSION_STATUSES,
  TEAM_DEPARTMENTS,
} from "@/lib/constants";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const articleSubmissionSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters.").max(180),
  subtitle: z.string().trim().max(240).optional().or(z.literal("")),
  authorName: z.string().trim().min(2, "Author name is required.").max(100),
  authorEmail: z.string().trim().email("Please enter a valid email address."),
  authorBio: z.string().trim().max(500).optional().or(z.literal("")),
  category: z.enum(JOURNAL_CATEGORIES),
  summary: z.string().trim().min(20, "Please provide a brief summary (at least 20 characters).").max(600),
  content: z.string().trim().min(100, "Article manuscript must be at least 100 characters."),
  attachmentUrl: z.string().trim().max(500).optional().or(z.literal("")),
  consentAccepted: z.literal(true, {
    message:
      "You must confirm originality and editorial review consent before submitting.",
  }),
  website: z.string().optional(), // honeypot
});

export const articleUpsertSchema = z.object({
  title: z.string().trim().min(4).max(200),
  subtitle: z.string().trim().max(260).optional().nullable(),
  slug: z.string().trim().min(3).max(120).optional(),
  summary: z.string().trim().min(10).max(800),
  content: z.string().trim().min(40),
  category: z.enum(JOURNAL_CATEGORIES),
  authorName: z.string().trim().min(2).max(120),
  authorBio: z.string().trim().max(600).optional().nullable(),
  coverImage: z.string().trim().max(500).optional().nullable(),
  imageCredit: z.string().trim().max(240).optional().nullable(),
  status: z.enum(ARTICLE_STATUSES),
  scheduledAt: z.string().optional().nullable(),
  editorialNote: z.string().trim().max(500).optional().nullable(),
});

export const submissionReviewSchema = z.object({
  status: z.enum(SUBMISSION_STATUSES),
  editorialNotes: z.string().trim().max(2000).optional().nullable(),
  promoteToStatus: z.enum(["DRAFT", "PUBLISHED"]).optional(),
});

export const initiativeUpsertSchema = z.object({
  title: z.string().trim().min(3).max(160),
  slug: z.string().trim().min(3).max(120).optional(),
  summary: z.string().trim().min(15).max(800),
  fullContent: z.string().trim().min(30),
  format: z.string().trim().max(500).optional().nullable(),
  participationDetails: z.string().trim().max(800).optional().nullable(),
  status: z.enum(["ACTIVE", "UPCOMING", "COMPLETED"]),
  registrationOpen: z.boolean().default(false),
  eventDate: z.string().trim().max(120).optional().nullable(),
  venue: z.string().trim().max(200).optional().nullable(),
  coverImage: z.string().trim().max(500).optional().nullable(),
  featured: z.boolean().default(false),
  displayOrder: z.number().int().min(0).max(999).default(0),
});

export const teamMemberSchema = z.object({
  name: z.string().trim().min(2).max(120),
  role: z.string().trim().min(2).max(120),
  department: z.enum(TEAM_DEPARTMENTS),
  bio: z.string().trim().min(10).max(800),
  photoUrl: z.string().trim().max(500).optional().nullable(),
  displayOrder: z.number().int().min(0).max(999).default(0),
});

export const applicationCreateSchema = z.object({
  type: z.enum(["MEMBERSHIP", "VOLUNTEER", "COLLABORATION"]),
  fullName: z.string().trim().min(2, "Full name is required.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  organisation: z.string().trim().max(180).optional().or(z.literal("")),
  message: z.string().trim().min(15, "Please share a brief statement (at least 15 characters).").max(2500),
  website: z.string().optional(),
});

export const applicationUpdateSchema = z.object({
  status: z.enum(APPLICATION_STATUSES),
});

export const eventRegistrationSchema = z.object({
  initiativeId: z.string().trim().min(1, "Please select an initiative or event."),
  fullName: z.string().trim().min(2, "Full name is required.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  institution: z.string().trim().max(180).optional().or(z.literal("")),
  notes: z.string().trim().max(1500).optional().or(z.literal("")),
  website: z.string().optional(),
});

export const contactCreateSchema = z.object({
  name: z.string().trim().min(2, "Name is required.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  enquiryType: z.enum(["GENERAL", "MEDIA", "COLLABORATION"]),
  subject: z.string().trim().min(3, "Subject is required.").max(200),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(3000),
  website: z.string().optional(),
});

export const newsletterSubscribeSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  consented: z.literal(true, {
    message: "Please confirm your consent to receive KYDS updates.",
  }),
  website: z.string().optional(),
});

export const siteContentUpdateSchema = z.object({
  key: z.string().trim().min(1),
  title: z.string().trim().min(1).max(300),
  subtitle: z.string().trim().max(300).optional().nullable(),
  body: z.string().trim().min(1),
  metadataJson: z.string().optional().nullable(),
});
