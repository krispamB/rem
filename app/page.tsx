import { listDreams } from "@/lib/db";
import { FeedScreen } from "@/components/FeedScreen";

export const dynamic = "force-dynamic";

export default async function FeedPage() {
  const dreams = await listDreams();
  return <FeedScreen dreams={dreams} />;
}
