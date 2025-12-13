import "../styles/globals.css";
import React from "react";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";

export const metadata = {
  title: "Make It Web",
  description:
    "Web development, bot development, UI/UX, digital marketing, app development.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body className="bg-[#101622] font-sans dark:text-white antialiased">
        <div className="relative w-full overflow-x-hidden">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
            <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-[#256af4]/20 rounded-full filter blur-3xl opacity-50"></div>
            <div className="absolute bottom-[5%] right-[10%] w-96 h-96 bg-fuchsia-500/20 rounded-full filter blur-3xl opacity-40"></div>
            <div className="absolute top-[30%] right-[20%] w-64 h-64 bg-cyan-500/10 rounded-full filter blur-2xl opacity-30"></div>
          </div>
          <div className="layout-container flex h-full grow flex-col">
            <Header />
            <main className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-1 justify-center py-5">
              <div className="layout-content-container flex flex-col max-w-[1100px] flex-1">
                {children}
              </div>
            </main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
