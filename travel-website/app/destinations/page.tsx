"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import DestinationsGrid from "@/components/destinations-grid"

export default function DestinationsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">Explore Our Destinations</h1>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
          Discover breathtaking locations across the globe. Each destination offers unique experiences and unforgettable
          memories.
        </p>
        <DestinationsGrid />
      </div>
      <Footer />
    </main>
  )
}
