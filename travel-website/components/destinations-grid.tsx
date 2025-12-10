"use client"

import DestinationCard from "./destination-card"

const destinations = [
  {
    name: "Kerala",
    country: "India",
    image: "/kerala-backwaters-india-tropical.jpg",
    description:
      "Experience the serene backwaters, houseboat cruises, and lush green landscapes of Kerala. Enjoy Ayurvedic treatments and authentic Kerala cuisine.",
  },
  {
    name: "Goa",
    country: "India",
    image: "/goa-beach-sunset-india-coastal.jpg",
    description:
      "Discover stunning beaches, colonial architecture, and vibrant nightlife. Goa blends history, culture, and relaxation perfectly.",
  },
  {
    name: "Paris",
    country: "France",
    image: "/paris-eiffel-tower-france-city.jpg",
    description:
      "The City of Light offers world-class museums, iconic landmarks, and exquisite cuisine. Perfect for romantics and culture enthusiasts.",
  },
  {
    name: "Dubai",
    country: "UAE",
    image: "/dubai-burj-khalifa-desert-uae.jpg",
    description:
      "Experience futuristic architecture, luxury shopping, and desert adventures. Dubai is where modernity meets tradition.",
  },
]

export default function DestinationsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {destinations.map((destination) => (
        <DestinationCard key={destination.name} destination={destination} />
      ))}
    </div>
  )
}
