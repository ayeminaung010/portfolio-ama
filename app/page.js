"use client"

import HeroSection from "@/components/Home/HeroSection";
import Image from "next/image";


export default function Home() {
  return (
    <main className="container mx-auto flex my-24 flex-wrap justify-between  items-center">
      <HeroSection/>
      <Image src="/svg/homePeople.svg"
      width={500}
      height={300}
      alt="hero img"/>
    </main>
  );
}
