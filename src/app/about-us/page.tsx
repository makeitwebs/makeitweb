import React from "react";
import type { StaticImageData } from "next/image";
import { MdRocketLaunch } from "react-icons/md";
import { FaRegEye, FaHeart } from "react-icons/fa";
import mayank from "../../public/images/mayank.png";
import Link from "next/link"; // Import the Link component

interface TeamCardProps {
  imageSrc: StaticImageData | string;
  name: string;
  designation: string;
  description: string;
}

const TeamCard: React.FC<TeamCardProps> = ({
  imageSrc,
  name,
  designation,
  description,
}) => {
  return (
    <div className="group relative p-8 glassmorphism rounded-2xl text-center transition-all duration-500 hover:border-[#256af4]/70 hover:shadow-2xl hover:shadow-[#256af4]/20 hover:-translate-y-2 cursor-pointer overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#256af4]/0 to-[#256af4]/0 group-hover:from-[#256af4]/5 group-hover:to-[#256af4]/10 transition-all duration-500 rounded-2xl"></div>

      <div className="relative z-10 flex flex-col gap-3">
        <h3 className="text-xl font-bold text-white group-hover:text-[#256af4] transition-colors duration-300">
          {name}
        </h3>
        <p className="text-[#256af4] text-sm font-semibold">{designation}</p>
        <p className="text-white/60 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

interface PrincipleCardProps {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
}

const PrincipleCard: React.FC<PrincipleCardProps> = ({
  icon: Icon,
  title,
  description,
}) => {
  return (
    <div className="group relative p-8 glassmorphism rounded-2xl transition-all duration-500 hover:border-[#256af4]/70 hover:shadow-2xl hover:shadow-[#256af4]/20 hover:-translate-y-2 cursor-pointer overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#256af4]/0 to-[#256af4]/0 group-hover:from-[#256af4]/5 group-hover:to-[#256af4]/10 transition-all duration-500 rounded-2xl"></div>

      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-[#256af4]/10 group-hover:bg-[#256af4]/20 transition-all duration-300 group-hover:scale-110">
            <Icon className="w-7 h-7 text-[#256af4]" />
          </div>
          <h3 className="text-xl font-bold text-white group-hover:text-[#256af4] transition-colors duration-300">
            {title}
          </h3>
        </div>
        <p className="text-white/60 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default function AboutPage() {
  // Define the path to your new CareerPage component
  const CAREERS_PATH = "/explore-career";

  return (
    <section className="min-h-screen">
      {/* Hero Section */}
      <div
        className="relative h-[450px] mt-10 flex flex-col rounded-3xl justify-center items-center text-center px-6 overflow-hidden"
        style={{
          backgroundImage:
            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC0jS43R_4ySvfdg0C3bMcAn7VTHlDtopmlCKoRxWJYQS1yfe_1dvb5aNYd7K8sCcz4EHWqMQMtxomMFxDB5-UpbtSZ5xY4Gvq4fYQ55-eRFWJgGhkUi4j1tAF8xauJXvmVqVilWktHyIAv8WfolsA2Xn9rKTEGhYREsVdXcgYqbRNagfcp-TPpPiCiXZmkSwILShzq_4eS1lAWgDUu8Tz6tnm2CLnJh28vsiZu68p4iD9SdLGbX8saCpp-wRPUI7GPLUYwf_HKwR3D')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute bg-black inset-0 rounded-3xl opacity-70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-3xl"></div>

        <div className="relative z-10 flex flex-col gap-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight">
            Engineering the Future
          </h1>
          <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            We are a passionate team dedicated to building the next generation
            of technology.
          </p>
          <div className="mt-4">
            {/* Use the Next.js Link component */}
            <Link
              href={CAREERS_PATH}
              className="inline-block px-10 py-4 bg-[#256af4] hover:bg-[#256af4]/90 text-white text-base font-bold rounded-full transition-all duration-300 shadow-lg shadow-[#256af4]/40 hover:shadow-xl hover:shadow-[#256af4]/50 hover:scale-105"
            >
              Explore Careers
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20 max-w-7xl">
        <div className="mb-28">
          <div className="flex flex-col gap-3 mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
              Our Guiding Principles
            </h2>
            <p className="text-white/50 text-base md:text-lg max-w-2xl">
              The core values that drive everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <PrincipleCard
              icon={MdRocketLaunch}
              title="Our Mission"
              description="To empower businesses with innovative and cutting-edge software solutions that drive growth and efficiency."
            />
            <PrincipleCard
              icon={FaRegEye}
              title="Our Vision"
              description="To be the leading architect of a digitally transformed world, making technology accessible, valuable, and impactful for everyone."
            />
            <PrincipleCard
              icon={FaHeart}
              title="Our Values"
              description="We champion innovation, integrity, collaboration, and a relentless commitment to our customers' success."
            />
          </div>
        </div>

        {/* Team Section */}
        <div>
          <div className="flex flex-col gap-3 mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
              The Minds Behind the Mission
            </h2>
            <p className="text-white/50 text-base md:text-lg max-w-2xl">
              Meet the talented individuals shaping our vision
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TeamCard
              imageSrc={mayank}
              name="Ankit Choudhary"
              designation="Head of Finance"
              description="The visionary leader, steering our ship towards new technological horizons."
            />
            <TeamCard
              imageSrc={mayank}
              name="Mayank Singh Luthyagi"
              designation="Head of Product Management"
              description="The architect of our innovations, turning complex challenges into elegant solutions."
            />
            <TeamCard
              imageSrc={mayank}
              name="Vinay Rajput"
              designation="Head of Technology"
              description="The bridge between user needs and product reality, ensuring we build what matters."
            />
            <TeamCard
              imageSrc={mayank}
              name="Ayush Kumar Mishra"
              designation="Head of Resource Management"
              description="Crafting intuitive and beautiful experiences that delight our users."
            />
            <TeamCard
              imageSrc={mayank}
              name="Vivek Rathore"
              designation="Head of Operations"
              description="Leading our talented engineers to build robust and scalable systems."
            />
            <TeamCard
              imageSrc={mayank}
              name="Ashish Kumar"
              designation="Head of Sales"
              description="Telling our story to the world and connecting with our community."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
