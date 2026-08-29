import { TrackView } from "@/components/Pages/Library/LibraryViews";

export default async function TrackPage({ params }: { params: Promise<{ trackId: string }> }) {
  const { trackId } = await params;
  return <TrackView trackId={trackId} />;
}
