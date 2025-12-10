"use client"

import DestinationCard from "./destination-card"

const featuredDestinations = [
  {
    name: "Kerala",
    country: "India",
    image: "/kerala-backwaters-india-tropical.jpg",
    description: "Experience the backwaters and tropical beauty of South India",
  },
  {
    name: "Goa",
    country: "India",
    image: "/goa-beach-sunset-india-coastal.jpg",
    description: "Relax on golden beaches with vibrant culture and cuisine",
  },
  {
    name: "Paris",
    country: "France",
    image: "/paris-eiffel-tower-france-city.jpg",
    description: "The City of Light awaits with romance and iconic landmarks",
  },
  {
    name: "Dubai",
    country: "UAE",
    image: "/dubai-burj-khalifa-desert-uae.jpg",
    description: "Experience luxury and modern architecture in the desert",
  },
]

export default function FeaturedDestinations() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">Featured Destinations</h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
          Discover some of our most popular and breathtaking destinations that await your exploration.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDestinations.map((destination) => (
            <DestinationCard key={destination.name} destination={destination} />
          ))}
        </div>
      </div>
    </section>
  )
}
