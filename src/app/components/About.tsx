import { Card, CardContent } from "./ui/card";
import { Heart, Users, Globe, Award } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  const values = [
    {
      icon: <Heart className="w-8 h-8 text-green-600" />,
      title: "Compassion",
      description: "We believe in the power of human kindness to transform lives and communities."
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "Community",
      description: "Working together with local partners to create sustainable, lasting change."
    },
    {
      icon: <Globe className="w-8 h-8 text-green-600" />,
      title: "Global Impact",
      description: "Addressing critical needs across 15 countries with culturally sensitive solutions."
    },
    {
      icon: <Award className="w-8 h-8 text-green-600" />,
      title: "Transparency",
      description: "Every donation is tracked and reported with complete financial transparency."
    }
  ];

  return (
    <section id="about" className="relative py-16 px-4 bg-gradient-to-br from-emerald-50 to-green-100 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2x1bnRlZXJzJTIwY29tbXVuaXR5JTIwc2VydmljZXxlbnwxfHx8fDE3NTU5NDkxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Volunteers community service"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 to-green-100/80"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-6 bg-white/60 inline-block px-8 py-4 rounded-lg backdrop-blur-sm">
            About Hope Foundation
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto bg-white/50 p-6 rounded-lg backdrop-blur-sm">
            Founded in 2010, Hope Foundation has been dedicated to creating positive change in underserved communities 
            worldwide. Through partnerships with local organizations, we provide sustainable solutions for clean water, 
            education, healthcare, and shelter.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {values.map((value, index) => (
            <Card key={index} className="p-6 text-center bg-white/90 backdrop-blur-md shadow-xl border-2 hover:shadow-2xl transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-white/80 p-8 rounded-lg backdrop-blur-md shadow-xl">
            <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground mb-6">
              To empower communities by providing access to basic human needs: clean water, quality education, 
              healthcare services, and safe shelter. We believe that sustainable development happens when communities 
              are equipped with the tools and resources they need to thrive.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-sm text-muted-foreground">100% of donations go directly to programs</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-sm text-muted-foreground">Local partnerships in every community</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-sm text-muted-foreground">Transparent impact reporting</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 p-8 rounded-lg backdrop-blur-md shadow-xl">
            <h3 className="text-2xl font-bold text-foreground mb-4">Leadership Team</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                  SK
                </div>
                <div>
                  <div className="font-semibold text-foreground">Sarah Kumar</div>
                  <div className="text-sm text-muted-foreground">Executive Director</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                  MP
                </div>
                <div>
                  <div className="font-semibold text-foreground">Michael Patel</div>
                  <div className="text-sm text-muted-foreground">Director of Programs</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                  AL
                </div>
                <div>
                  <div className="font-semibold text-foreground">Anjali Lakshmi</div>
                  <div className="text-sm text-muted-foreground">Community Outreach Manager</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}