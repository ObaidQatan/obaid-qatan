import { JSONLD } from "@/components/layout/JSONLD";
import "@/styles/markdown.css";
import { BrandProvider } from "@/components/brand-provider";

export default async function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-background font-sans">
        <JSONLD />
        <BrandProvider>{children}</BrandProvider>
      </body>
    </html>
  );
}
