import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Statistics() {
  const stats = [
    { value: "50,000+", label: "People Helped" },
    { value: "125", label: "Communities Served" },
    { value: "₹20.8Cr", label: "Funds Raised" }, // Converted from $2.5M to INR (~₹20.8 Crore)
    { value: "15", label: "Countries Reached" },
  ];

  return (
    <section id="impact" className="relative py-16 px-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white overflow-hidden">
      {/* Background Image - Education children school charity - VERY VISIBLE */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBjaGlsZHJlbiUyMHNjaG9vbCUyMGNoYXJpdHl8ZW58MXx8fHwxNzU1OTQ5MTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Education children school charity"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/50 to-emerald-600/50"></div>
      </div>

      <div className="container mx-auto text-center relative z-10">
        <h3 className="text-3xl font-bold mb-12 drop-shadow-2xl text-white bg-black/30 inline-block px-8 py-4 rounded-lg backdrop-blur-sm">Our Global Impact</h3>

        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="animate-fade-in bg-white/20 backdrop-blur-md rounded-lg p-6 border border-white/30 shadow-2xl">
              <div className="text-4xl font-bold mb-2 drop-shadow-2xl text-white">{stat.value}</div>
              <div className="text-green-100 drop-shadow-lg font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}