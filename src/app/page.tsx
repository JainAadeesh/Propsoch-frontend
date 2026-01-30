import Navbar from "@/components/Navbar";
import MissionHero from "@/components/MissionHero";
import Hero from "@/components/Hero";
import Analysis from "@/components/Analysis";
import ValueProposition from "@/components/ValueProposition";
import PlatformTools from "@/components/PlatformTools";
import GuidedJourney from "@/components/GuidedJourney";
import POMReports from "@/components/POMReports";
import Features from "@/components/Features";
import Comparison from "@/components/Comparison";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";
import ScrollAnimator from "@/components/ScrollAnimator";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
        <Hero />
        <ScrollAnimator />
        <div className="bg-white relative z-10">
          <section className="animate-on-scroll"><Testimonials /></section>
          <section className="animate-on-scroll"><ValueProposition /></section>
          <section className="animate-on-scroll"><PlatformTools /></section>
          <section className="animate-on-scroll"><GuidedJourney /></section>
          <section className="animate-on-scroll"><FAQ /></section>
          <section className="animate-on-scroll"><POMReports /></section>
          <section className="animate-on-scroll"><MissionHero /></section>
          <section className="animate-on-scroll"><Features /></section>
          <section className="animate-on-scroll"><Comparison /></section>
          <section className="animate-on-scroll"><Stats /></section>
          <section className="animate-on-scroll"><Analysis /></section>
        </div>
      <Footer />
    </main>
  );
}
