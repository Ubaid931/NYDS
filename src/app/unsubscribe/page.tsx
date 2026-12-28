import type { Metadata } from "next";
import { UnsubscribeClient } from "@/components/UnsubscribeClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Unsubscribe",
  description: "Manage your KYDS Dispatch newsletter subscription.",
};

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token = "" } = await searchParams;
  return (
    <div className="mx-auto max-w-2xl px-5 sm:px-8 py-16">
      <UnsubscribeClient token={token} />
    </div>
  );
}
