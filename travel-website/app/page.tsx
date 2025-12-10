"use client"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import FeaturedDestinations from "@/components/featured-destinations"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <FeaturedDestinations />
      <Footer />
    </main>
  )
}
