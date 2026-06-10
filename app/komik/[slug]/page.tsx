import { SeriesDetail } from "@/components/series-detail"

export default async function KomikPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return (
    <div className="min-h-screen bg-background">
      <SeriesDetail slug={slug} />
    </div>
  )
}
