import Image from 'next/image'

const venueMap: Record<string, { name: string; imgSrc: string }> = {
  '001': { name: 'The Bloom Pavilion', imgSrc: '/img/1.webp' },
  '002': { name: 'Spark Space', imgSrc: '/img/2.jpg' },
  '003': { name: 'The Grand Table', imgSrc: '/img/3.jpg' },
}

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ vid: string }>
}) {
  const { vid } = await params
  const venue = venueMap[vid]

  if (!venue) return <div>Venue not found</div>

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-16 px-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">{venue.name}</h1>
      <div className="relative w-full max-w-2xl h-96">
        <Image
          src={venue.imgSrc}
          alt={venue.name}
          fill
          className="object-cover rounded-lg"
        />
      </div>
    </div>
  )
}
