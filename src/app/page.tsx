import React from 'react';
import { MdMonitor,MdSmartToy,MdOutlinePhoneIphone  } from "react-icons/md";
import { FaPalette,FaCloud } from "react-icons/fa";
import { BsFileBarGraphFill } from "react-icons/bs";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-5 sm:gap-18 md:gap-26">
      <section className="mt-5 sm:mt-28 md:mt-32">
        <div
          className="flex min-h-[480px] flex-col gap-8 items-center justify-center p-4 text-center"
        >
          <div className="flex flex-col gap-4">
            <h1
              className="text-white text-5xl md:text-7xl font-black leading-tight tracking-tighter"
            >
              Engineering the Digital Future
            </h1>
            <h2
              className="text-white/70 text-base md:text-lg font-normal leading-normal max-w-2xl mx-auto"
            >
              We build scalable, high-performance digital solutions that
              drive growth and redefine industries. Partner with us to
              innovate and lead.
            </h2>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="relative">
        <div className="flex flex-col items-center max-w-7xl mx-auto px-4">
          <div className="flex flex-col gap-3 items-center mb-16">
            <h2
              className="text-white text-4xl md:text-5xl font-black leading-tight tracking-tighter text-center"
            >
              Our Core Services
            </h2>
            <p className="text-white/50 text-base md:text-lg text-center max-w-2xl">
              Comprehensive digital solutions tailored to elevate your business
            </p>
          </div>
          
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full"
          >
            {/* Service Card 1: Web Development */}
            <div
              className="group relative flex flex-col gap-4 rounded-2xl p-8 glassmorphism transition-all duration-500 hover:border-[#256af4]/70 hover:shadow-2xl hover:shadow-[#256af4]/20 hover:-translate-y-2 cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#256af4]/0 to-[#256af4]/0 group-hover:from-[#256af4]/5 group-hover:to-[#256af4]/10 transition-all duration-500 rounded-2xl"></div>
              <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-xl bg-[#256af4]/10 group-hover:bg-[#256af4]/20 transition-all duration-300 group-hover:scale-110">
                <MdMonitor className="text-[#256af4] text-4xl"/>
              </div>
              <div className="relative z-10 flex flex-col gap-2">
                <h3 className="text-white text-xl font-bold leading-tight group-hover:text-[#256af4] transition-colors duration-300">
                  Web Development
                </h3>
                <p
                  className="text-white/60 text-sm font-normal leading-relaxed"
                >
                  Crafting responsive and high-performance websites for
                  the modern web.
                </p>
              </div>
            </div>
            
            {/* Service Card 2: Bot Development */}
            <div
              className="group relative flex flex-col gap-4 rounded-2xl p-8 glassmorphism transition-all duration-500 hover:border-[#256af4]/70 hover:shadow-2xl hover:shadow-[#256af4]/20 hover:-translate-y-2 cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#256af4]/0 to-[#256af4]/0 group-hover:from-[#256af4]/5 group-hover:to-[#256af4]/10 transition-all duration-500 rounded-2xl"></div>
              <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-xl bg-[#256af4]/10 group-hover:bg-[#256af4]/20 transition-all duration-300 group-hover:scale-110">
                <MdSmartToy className="text-[#256af4] text-4xl"/>
              </div>
              <div className="relative z-10 flex flex-col gap-2">
                <h3 className="text-white text-xl font-bold leading-tight group-hover:text-[#256af4] transition-colors duration-300">
                  Bot Development
                </h3>
                <p
                  className="text-white/60 text-sm font-normal leading-relaxed"
                >
                  Automating workflows and enhancing user engagement
                  with intelligent bots.
                </p>
              </div>
            </div>
            
            {/* Service Card 3: UI/UX & Branding */}
            <div
              className="group relative flex flex-col gap-4 rounded-2xl p-8 glassmorphism transition-all duration-500 hover:border-[#256af4]/70 hover:shadow-2xl hover:shadow-[#256af4]/20 hover:-translate-y-2 cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#256af4]/0 to-[#256af4]/0 group-hover:from-[#256af4]/5 group-hover:to-[#256af4]/10 transition-all duration-500 rounded-2xl"></div>
              <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-xl bg-[#256af4]/10 group-hover:bg-[#256af4]/20 transition-all duration-300 group-hover:scale-110">
                <FaPalette className="text-[#256af4] text-4xl"/>
              </div>
              <div className="relative z-10 flex flex-col gap-2">
                <h3 className="text-white text-xl font-bold leading-tight group-hover:text-[#256af4] transition-colors duration-300">
                  UI/UX &amp; Branding
                </h3>
                <p
                  className="text-white/60 text-sm font-normal leading-relaxed"
                >
                  Creating intuitive interfaces and memorable brand
                  identities that resonate.
                </p>
              </div>
            </div>
            
            {/* Service Card 4: Digital Marketing */}
            <div
              className="group relative flex flex-col gap-4 rounded-2xl p-8 glassmorphism transition-all duration-500 hover:border-[#256af4]/70 hover:shadow-2xl hover:shadow-[#256af4]/20 hover:-translate-y-2 cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#256af4]/0 to-[#256af4]/0 group-hover:from-[#256af4]/5 group-hover:to-[#256af4]/10 transition-all duration-500 rounded-2xl"></div>
              <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-xl bg-[#256af4]/10 group-hover:bg-[#256af4]/20 transition-all duration-300 group-hover:scale-110">
                <BsFileBarGraphFill className="text-[#256af4] text-4xl"/>
              </div>
              <div className="relative z-10 flex flex-col gap-2">
                <h3 className="text-white text-xl font-bold leading-tight group-hover:text-[#256af4] transition-colors duration-300">
                  Digital Marketing
                </h3>
                <p
                  className="text-white/60 text-sm font-normal leading-relaxed"
                >
                  Driving growth and visibility through strategic online
                  marketing campaigns.
                </p>
              </div>
            </div>
            
            {/* Service Card 5: App Development */}
            <div
              className="group relative flex flex-col gap-4 rounded-2xl p-8 glassmorphism transition-all duration-500 hover:border-[#256af4]/70 hover:shadow-2xl hover:shadow-[#256af4]/20 hover:-translate-y-2 cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#256af4]/0 to-[#256af4]/0 group-hover:from-[#256af4]/5 group-hover:to-[#256af4]/10 transition-all duration-500 rounded-2xl"></div>
              <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-xl bg-[#256af4]/10 group-hover:bg-[#256af4]/20 transition-all duration-300 group-hover:scale-110">
                <MdOutlinePhoneIphone className="text-[#256af4] text-4xl"/>
              </div>
              <div className="relative z-10 flex flex-col gap-2">
                <h3 className="text-white text-xl font-bold leading-tight group-hover:text-[#256af4] transition-colors duration-300">
                  App Development
                </h3>
                <p
                  className="text-white/60 text-sm font-normal leading-relaxed"
                >
                  Building innovative mobile applications for both iOS
                  and Android platforms.
                </p>
              </div>
            </div>
            
            {/* Service Card 6: Cloud Solutions */}
            <div
              className="group relative flex flex-col gap-4 rounded-2xl p-8 glassmorphism transition-all duration-500 hover:border-[#256af4]/70 hover:shadow-2xl hover:shadow-[#256af4]/20 hover:-translate-y-2 cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#256af4]/0 to-[#256af4]/0 group-hover:from-[#256af4]/5 group-hover:to-[#256af4]/10 transition-all duration-500 rounded-2xl"></div>
              <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-xl bg-[#256af4]/10 group-hover:bg-[#256af4]/20 transition-all duration-300 group-hover:scale-110">
                <FaCloud className="text-[#256af4] text-4xl"/>
              </div>
              <div className="relative z-10 flex flex-col gap-2">
                <h3 className="text-white text-xl font-bold leading-tight group-hover:text-[#256af4] transition-colors duration-300">
                  Cloud Solutions
                </h3>
                <p
                  className="text-white/60 text-sm font-normal leading-relaxed"
                >
                  Deploying scalable and secure cloud infrastructure to
                  power your business.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}