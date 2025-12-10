"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-8 text-balance">About Wanderlust</h1>

        <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
          <p>
            Welcome to Wanderlust, your gateway to extraordinary travel experiences. Founded with a passion for
            exploration and discovery, we believe that travel has the power to transform lives, broaden perspectives,
            and create lasting memories.
          </p>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
            <p>
              We're dedicated to inspiring and enabling travelers to explore the world responsibly. Our mission is to
              provide carefully curated destination guides, authentic travel experiences, and practical advice to make
              your journeys unforgettable.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Why Choose Us</h2>
            <ul className="space-y-3 list-disc list-inside">
              <li>Handpicked destinations with stunning photography and detailed guides</li>
              <li>Expert travel tips and insider recommendations</li>
              <li>Authentic experiences and cultural insights</li>
              <li>Sustainable and responsible travel practices</li>
              <li>24/7 customer support for all your travel queries</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Values</h2>
            <p>
              We believe in sustainable tourism that benefits local communities. We're committed to environmental
              conservation, cultural respect, and creating positive impacts in every destination we showcase. Every
              journey with us contributes to a better world.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
