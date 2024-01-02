"use client"

import Contact from "@/components/Home/Contact";
import HeroSection from "@/components/Home/HeroSection";
import Image from "next/image";



export default function Home() {
  return (
    <main className="container mx-auto my-24">
      <div className=" flex  flex-wrap justify-between  items-center">
        <HeroSection/>
        <Image src="/svg/homePeople.svg"
        width={500}
        height={300}
        priority="low"
        alt="hero img"/>
      </div>
      <Contact/>
    </main>
  );
}
