import Image from "next/image";
import Link from "next/link";
import {
  Wifi,
  Car,
  Utensils,
  Dumbbell,
  Waves,
  Coffee,
  Star,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Users,
  ChevronRight
} from "lucide-react";

const rooms = [
  {
    id: 1,
    name: "Deluxe Room",
    description: "Spacious room with city view, king-size bed, and modern amenities.",
    price: 199,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    capacity: 2,
    size: "35 sqm",
    features: ["King Bed", "City View", "Free WiFi", "Mini Bar"]
  },
  {
    id: 2,
    name: "Executive Suite",
    description: "Elegant suite with separate living area, premium furnishings, and panoramic views.",
    price: 349,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    capacity: 3,
    size: "55 sqm",
    features: ["King Bed", "Living Room", "Ocean View", "Jacuzzi"]
  },
  {
    id: 3,
    name: "Family Room",
    description: "Perfect for families with two queen beds, play area, and kid-friendly amenities.",
    price: 279,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
    capacity: 4,
    size: "45 sqm",
    features: ["2 Queen Beds", "Play Area", "Free WiFi", "Kids Menu"]
  },
  {
    id: 4,
    name: "Presidential Suite",
    description: "Ultimate luxury with private terrace, butler service, and exclusive amenities.",
    price: 599,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    capacity: 4,
    size: "120 sqm",
    features: ["Master Bedroom", "Private Terrace", "Butler Service", "Dining Room"]
  }
];

const amenities = [
  { icon: Wifi, name: "Free High-Speed WiFi" },
  { icon: Car, name: "Valet Parking" },
  { icon: Utensils, name: "Fine Dining Restaurant" },
  { icon: Dumbbell, name: "Fitness Center" },
  { icon: Waves, name: "Infinity Pool" },
  { icon: Coffee, name: "24/7 Room Service" },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    rating: 5,
    comment: "Absolutely wonderful stay! The AI assistant helped me book the perfect room instantly.",
    location: "New York, USA"
  },
  {
    name: "Michael Chen",
    rating: 5,
    comment: "The voice booking feature is amazing. I booked my entire trip while driving!",
    location: "San Francisco, USA"
  },
  {
    name: "Emma Williams",
    rating: 5,
    comment: "Best hotel experience ever. The staff was incredibly helpful and attentive.",
    location: "London, UK"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">G</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Grand Stay Hotel</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#rooms" className="text-gray-600 hover:text-blue-600 transition">Rooms</Link>
              <Link href="#amenities" className="text-gray-600 hover:text-blue-600 transition">Amenities</Link>
              <Link href="#testimonials" className="text-gray-600 hover:text-blue-600 transition">Reviews</Link>
              <Link href="#contact" className="text-gray-600 hover:text-blue-600 transition">Contact</Link>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition font-medium">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80"
            alt="Grand Stay Hotel"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Experience Luxury Like Never Before
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Welcome to Grand Stay Hotel, where every moment becomes a cherished memory.
          </p>

          {/* Booking Form */}
          <div className="bg-white rounded-2xl p-6 shadow-2xl max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-left">
                <label className="block text-gray-600 text-sm mb-2">Check-in</label>
                <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    className="w-full outline-none text-gray-800"
                    defaultValue={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>
              <div className="text-left">
                <label className="block text-gray-600 text-sm mb-2">Check-out</label>
                <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    className="w-full outline-none text-gray-800"
                  />
                </div>
              </div>
              <div className="text-left">
                <label className="block text-gray-600 text-sm mb-2">Guests</label>
                <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
                  <Users className="w-5 h-5 text-gray-400" />
                  <select className="w-full outline-none text-gray-800 bg-transparent">
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4 Guests</option>
                  </select>
                </div>
              </div>
              <div className="flex items-end">
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center gap-2">
                  Search <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <p className="mt-6 text-gray-300 flex items-center justify-center gap-2">
            <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Or talk to our AI Assistant for instant booking help
          </p>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Luxurious Rooms</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose from our carefully curated selection of rooms and suites, each designed to provide the ultimate comfort and luxury.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {rooms.map((room) => (
              <div key={room.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition group">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{room.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{room.description}</p>

                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" /> {room.capacity}
                    </span>
                    <span>{room.size}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.features.slice(0, 2).map((feature, idx) => (
                      <span key={idx} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div>
                      <span className="text-2xl font-bold text-blue-600">${room.price}</span>
                      <span className="text-gray-500 text-sm">/night</span>
                    </div>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm font-medium">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">World-Class Amenities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Enjoy our premium facilities designed to make your stay unforgettable.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {amenities.map((amenity, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-16 h-16 mx-auto bg-blue-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition">
                  <amenity.icon className="w-8 h-8 text-blue-600 group-hover:text-white transition" />
                </div>
                <h3 className="text-gray-800 font-medium">{amenity.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white">
              <h2 className="text-3xl font-bold mb-2">Need Help Booking?</h2>
              <p className="text-blue-100">
                Our AI Voice Assistant is available 24/7 to help you find the perfect room, answer questions, and complete your booking instantly.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white">AI Assistant Online</span>
              </div>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Talk to Assistant
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Guests Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover why guests love staying at Grand Stay Hotel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">&ldquo;{testimonial.comment}&rdquo;</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-500 text-sm flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {testimonial.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
              <p className="text-gray-600 mb-8">
                Have questions? We&apos;d love to hear from you. Send us a message or use our AI assistant for instant help.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Address</p>
                    <p className="text-gray-600">123 Luxury Avenue, Beverly Hills, CA 90210</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-600">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">reservations@grandstayhotel.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">G</span>
              </div>
              <span className="text-xl font-bold">Grand Stay Hotel</span>
            </div>

            <div className="flex items-center gap-8">
              <Link href="#rooms" className="text-gray-400 hover:text-white transition">Rooms</Link>
              <Link href="#amenities" className="text-gray-400 hover:text-white transition">Amenities</Link>
              <Link href="#testimonials" className="text-gray-400 hover:text-white transition">Reviews</Link>
              <Link href="#contact" className="text-gray-400 hover:text-white transition">Contact</Link>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Grand Stay Hotel. All rights reserved. | Powered by Retell AI Voice Assistant</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
