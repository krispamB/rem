import { notFound } from "next/navigation";
import { getDream } from "@/lib/db";
import { DetailScreen } from "@/components/DetailScreen";

export const dynamic = "force-dynamic";

export default async function DreamPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const dream = await getDream(Number(id));
  if (!dream) notFound();
  return <DetailScreen dream={dream} />;
}
