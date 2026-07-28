import { notFound } from "next/navigation";
import { getClient } from "@/lib/content";

export default async function ClientLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ client: string }>;
}) {
  const { client: clientSlug } = await params;
  const client = getClient(clientSlug);
  if (!client) return notFound();

  const themeVars = {
    ["--ell-bg" as string]: client.backgroundColor,
    ["--ell-ink" as string]: client.inkColor,
    ["--ell-rule" as string]: client.ruleColor,
    ["--ell-brand" as string]: client.primaryColor,
    ["--ell-brand-quiet" as string]: client.primaryColorQuiet,
    ["--ell-font-display" as string]: client.fontDisplay,
    ["--ell-font-sans" as string]: client.fontSans
  };

  return (
    <div style={themeVars} className="min-h-screen bg-paper text-ink">
      {children}
    </div>
  );
}
