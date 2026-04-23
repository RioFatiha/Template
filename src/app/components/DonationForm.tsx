import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import { Alert, AlertDescription } from "./ui/alert";
import { Droplets, BookOpen, Heart, Home, AlertTriangle, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ImpactItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export function DonationForm() {
  const [selectedAmount, setSelectedAmount] = useState<number>(8300); // Default ₹8,300
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donationType, setDonationType] = useState<string>("one-time");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    newsletter: false
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const presetAmounts = [2100, 4150, 8300, 20750]; // ₹2,100, ₹4,150, ₹8,300, ₹20,750

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    const numValue = parseFloat(value);
    if (numValue && numValue > 0) {
      setSelectedAmount(numValue);
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (selectedAmount < 100) {
      newErrors.amount = "Minimum donation amount is ₹100";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getImpacts = (amount: number): ImpactItem[] => {
    const impacts: ImpactItem[] = [];

    if (amount >= 2100) {
      impacts.push({
        icon: <Droplets className="w-5 h-5 text-green-600" />,
        title: "Clean Water",
        description: `Provides ${Math.floor(amount / 1050)} months of clean water for families`,
      });
    }

    if (amount >= 4150) {
      impacts.push({
        icon: <BookOpen className="w-5 h-5 text-green-600" />,
        title: "Education",
        description: `School supplies for ${Math.floor(amount / 830)} children`,
      });
    }

    if (amount >= 6225) {
      impacts.push({
        icon: <Heart className="w-5 h-5 text-red-600" />,
        title: "Healthcare",
        description: `Medical care for ${Math.floor(amount / 2075)} families`,
      });
    }

    if (amount >= 8300) {
      impacts.push({
        icon: <Home className="w-5 h-5 text-purple-600" />,
        title: "Shelter",
        description: `Housing support for ${Math.floor(amount / 4150)} families`,
      });
    }

    return impacts;
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ firstName: "", lastName: "", email: "", newsletter: false });
      setSelectedAmount(8300);
      setCustomAmount("");
    }, 5000);
  };

  if (isSubmitted) {
    return (
      <section id="donate" className="relative py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1548013146-72479768bada?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHdhdGVyJTIwYWZyaWNhJTIwY2hhcml0eXxlbnwxfHx8fDE3NTU5NDkxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Clean water charity"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-white/70"></div>
        </div>

        <div className="container mx-auto max-w-2xl relative z-10 text-center">
          <Card className="p-8 bg-white/95 backdrop-blur-md shadow-2xl border-2">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-foreground mb-4">Thank You!</h3>
            <p className="text-lg text-muted-foreground mb-6">
              Your generous donation of ₹{selectedAmount.toLocaleString()} has been received. 
              You will receive a confirmation email shortly.
            </p>
            <div className="text-sm text-muted-foreground">
              This is a demonstration. No actual payment was processed.
            </div>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="donate" className="relative py-16 px-4 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1548013146-72479768bada?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHdhdGVyJTIwYWZyaWNhJTIwY2hhcml0eXxlbnwxfHx8fDE3NTU5NDkxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Clean water charity"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-white/70"></div>
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <h2 className="text-3xl font-bold text-center text-foreground mb-12 drop-shadow-lg bg-white/60 inline-block px-8 py-4 rounded-lg mx-auto block">
          Make Your Donation
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Amount Selection */}
          <Card className="h-fit bg-white/90 backdrop-blur-md shadow-2xl border-2">
            <CardHeader>
              <CardTitle>Choose Amount</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-3">
                {presetAmounts.map((amount) => (
                  <Button
                    key={amount}
                    variant={selectedAmount === amount && !customAmount ? "default" : "outline"}
                    className={`h-12 ${
                      selectedAmount === amount && !customAmount
                        ? "bg-gradient-to-r from-green-600 to-emerald-600"
                        : ""
                    }`}
                    onClick={() => handleAmountSelect(amount)}
                  >
                    ₹{amount.toLocaleString()}
                  </Button>
                ))}
              </div>

              <div>
                <Label htmlFor="customAmount">Custom Amount</Label>
                <div className="relative mt-2">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                    ₹
                  </span>
                  <Input
                    id="customAmount"
                    type="number"
                    placeholder="Enter amount"
                    value={customAmount}
                    onChange={(e) => handleCustomAmountChange(e.target.value)}
                    className="pl-8"
                    min="100"
                  />
                </div>
                {errors.amount && (
                  <p className="text-destructive text-sm mt-1">{errors.amount}</p>
                )}
              </div>

              <div>
                <Label>Donation Type</Label>
                <RadioGroup value={donationType} onValueChange={setDonationType} className="mt-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="one-time" id="one-time" />
                    <Label htmlFor="one-time">One-time donation</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="monthly" id="monthly" />
                    <Label htmlFor="monthly">Monthly recurring</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>

          {/* Impact Display */}
          <Card className="bg-gradient-to-br from-green-50/90 to-emerald-50/90 h-fit backdrop-blur-md shadow-2xl border-2">
            <CardHeader>
              <CardTitle>Your Impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {getImpacts(selectedAmount).map((impact, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-white/95 rounded-lg shadow-lg border">
                    <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                      {impact.icon}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{impact.title}</div>
                      <div className="text-sm text-muted-foreground">{impact.description}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-white/95 rounded-lg border-l-4 border-green-500 shadow-lg">
                <div className="text-sm text-muted-foreground">Selected Amount:</div>
                <div className="text-2xl font-bold text-green-600">₹{selectedAmount.toLocaleString()}</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Donation Form */}
        <Card className="mt-8 bg-white/90 backdrop-blur-md shadow-2xl border-2">
          <CardHeader>
            <CardTitle>Complete Your Donation</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    className="mt-1"
                  />
                  {errors.firstName && (
                    <p className="text-destructive text-sm mt-1">{errors.firstName}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    className="mt-1"
                  />
                  {errors.lastName && (
                    <p className="text-destructive text-sm mt-1">{errors.lastName}</p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="mt-1"
                />
                {errors.email && (
                  <p className="text-destructive text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Demo Payment Form</strong> - This is a demonstration. No actual payment will be
                  processed. In a real implementation, this would integrate with secure payment processors
                  like Stripe or PayPal.
                </AlertDescription>
              </Alert>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="newsletter"
                  checked={formData.newsletter}
                  onCheckedChange={(checked) => handleInputChange("newsletter", checked as boolean)}
                />
                <Label htmlFor="newsletter">Send me updates about our impact</Label>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Processing..." : `Donate Now - ₹${selectedAmount.toLocaleString()}`}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}