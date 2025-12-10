"use client"

interface Destination {
  name: string
  country: string
  image: string
  description: string
}

interface DestinationCardProps {
  destination: Destination
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer">
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={destination.image || "/placeholder.svg"}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-1">{destination.name}</h3>
        <p className="text-sm text-muted-foreground mb-3">{destination.country}</p>
        <p className="text-sm text-muted-foreground mb-4">{destination.description}</p>
        <button className="text-primary font-semibold hover:text-primary/80 transition-colors">Learn More →</button>
      </div>
    </div>
  )
}
