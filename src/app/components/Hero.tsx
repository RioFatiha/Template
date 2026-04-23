import { Progress } from "./ui/progress";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const raised = 15600000; // ₹15,60,000
  const goal = 20800000; // ₹20,80,000
  const progress = (raised / goal) * 100;

  const scrollToDonate = () => {
    const donateSection = document.getElementById('donate');
    if (donateSection) {
      donateSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-green-50 to-emerald-100 overflow-hidden">
      {/* Background Image - Helping hands charity donation - MUCH MORE VISIBLE */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1697665387559-253e7a645e96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFyaXR5JTIwaGVscGluZyUyMGhhbmRzJTIwZG9uYXRpb258ZW58MXx8fHwxNzU1OTQ5MTMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Helping hands charity donation"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-green-50/60 to-emerald-100/60"></div>
      </div>
      
      <div className="container mx-auto text-center relative z-10 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 drop-shadow-lg">
          Together We Can Make a{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 drop-shadow-lg">
            Difference
          </span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto drop-shadow-md bg-white/40 p-4 rounded-lg backdrop-blur-sm">
          Your donation helps provide clean water, education, and healthcare to communities in need around the world. Every contribution matters in creating lasting change.
        </p>
        
        <Card className="p-6 max-w-md mx-auto mb-8 bg-white/90 backdrop-blur-md border shadow-2xl">
          <div className="text-sm text-muted-foreground mb-2">Current Campaign Progress</div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-2xl font-bold text-foreground">₹{raised.toLocaleString()}</span>
            <span className="text-muted-foreground">of ₹{goal.toLocaleString()}</span>
          </div>
          <Progress value={progress} className="h-3 mb-2" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>2,341 donors</span>
            <span>25 days left</span>
          </div>
        </Card>

        <Button
          onClick={scrollToDonate}
          className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg transform transition-all hover:scale-105"
        >
          Donate Now
        </Button>
      </div>
    </section>
  );
}