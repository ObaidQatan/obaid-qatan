import { type LucideIcon } from "lucide-react";

export type PortfolioLocale = "en" | "ar" | "id";

export type PortfolioItem = {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  imagesUrls: string[];
  thumbnailsByLocale?: Partial<Record<PortfolioLocale, string>>;
  imagesByLocale?: Partial<Record<PortfolioLocale, string[]>>;
  videoUrl?: string;
  role: string;
  tags: {
    name: string;
    icon?: LucideIcon;
  }[];
  createdAt: string; // ISO
  liveUrl?: string;
  sourceCodeUrl?: string;
};
