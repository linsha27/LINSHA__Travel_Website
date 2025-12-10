"use client"

export default function Hero() {
  return (
    <div className="relative h-screen bg-gradient-to-b from-secondary/30 to-background pt-16">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(/placeholder.svg?height=1200&width=1920&query=beautiful+mountain+landscape+travel)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-foreground/40" />
      </div>

      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center px-4 max-w-3xl">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-card mb-6 text-balance">
            Discover Your Next Adventure
          </h1>
          <p className="text-xl sm:text-2xl text-card/90 mb-8 text-balance">
            Explore breathtaking destinations and create unforgettable memories around the world
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/destinations"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Explore Destinations
            </a>
            <a
              href="/contact"
              className="px-8 py-3 bg-card/20 text-card border-2 border-card rounded-lg font-semibold hover:bg-card/30 transition-colors"
            >
              Plan Your Trip
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
