import React from "react";
import ServiceBlock from "../../components/services/ServiceBlock";

const services = [
  {
    title: "Web Development",
    desc: "Crafting responsive and high-performance websites.",
  },
  {
    title: "Bot Development",
    desc: "Automating workflows with intelligent bots.",
  },
  {
    title: "Digital Marketing",
    desc: "Driving growth through strategic campaigns.",
  },
  { title: "App Development", desc: "Mobile apps for iOS and Android." },
];

export default function ServicesPage() {
  return (
    <section className="container mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold mb-6">Our Core Services</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <ServiceBlock key={s.title} title={s.title} description={s.desc} />
        ))}
      </div>
    </section>
  );
}
