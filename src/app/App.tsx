import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { DonationForm } from "./components/DonationForm";
import { Statistics } from "./components/Statistics";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <DonationForm />
        <Statistics />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}