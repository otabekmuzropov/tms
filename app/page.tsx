"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Features from "@/components/Features";
import About from "@/components/About";
import Factory from "@/components/Factory";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Showcase from "@/components/Showcase";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import Loader from "@/components/Loader";
export default function Home() {

const [loading, setLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 2500);

  return () => clearTimeout(timer);
}, []);

if (loading) {
  return <Loader />;
}
  return (

    
    

    
    <main className="bg-black text-white min-h-screen">
      


<Loader />


      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-32 left-20 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[170px]" />
        <div className="absolute bottom-0 right-10 w-[400px] h-[400px] bg-yellow-400/10 rounded-full blur-[150px]" />
      </div>

      <Header />
      <Hero />
      <Products />
      <Features />
      <About />
      <Factory />
      <Testimonials />
      <Gallery />
      <Showcase />
      <Contact />
      <Footer />
      

    </main>
  );
}