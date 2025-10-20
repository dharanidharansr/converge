import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    content: 
      "Converge has completely transformed how we collect user feedback. The integration was seamless and the AI-powered insights are incredible!",
    name: "Emily Rodriguez",
    role: "Senior Developer at CloudTech",
    initial: "E",
  },
  {
    content:
      "Best feedback tool I've used! Setup took less than 5 minutes and our team loves the customizable forms and real-time analytics.",
    name: "James Wilson",
    role: "CTO at InnovateLabs",
    initial: "J",
  },
  {
    content:
      "The dark mode support and drag-to-dismiss feature make this SDK stand out. Our users appreciate the clean, modern interface.",
    name: "Priya Sharma",
    role: "Product Designer at DesignHub",
    initial: "P",
  },
  {
    content:
      "Finally, a feedback solution that doesn't require backend work! The Firebase integration works flawlessly and saves us tons of development time.",
    name: "Marcus Chen",
    role: "Lead Engineer at StartupFlow",
    initial: "M",
  },
  {
    content:
      "The AI summaries have helped us identify user pain points 10x faster. Converge is now an essential part of our product development workflow.",
    name: "Sofia Martinez",
    role: "Product Manager at TechVision",
    initial: "S",
  },
  {
    content:
      "Love how lightweight and performant it is! No impact on our app's load time, and the feedback quality has improved significantly.",
    name: "David Kumar",
    role: "Frontend Architect at WebScale",
    initial: "D",
  },
];

const Testimonials = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative mt-32 px-4"
      id="testimonials"
    >

      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 text-[#fafafa]">
        Loved by <span className="text-[#737373]">Developers</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: index * 0.1,
              ease: "easeInOut",
            }}
            viewport={{ once: true }}
            className="p-6 rounded-lg bg-[#191919] border border-[#383838]"
          >
            <p className="text-[#a1a1a1] mb-4">"{testimonial.content}"</p>
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-lg bg-[#262626] flex items-center justify-center text-[#737373] border border-[#383838]">
                {testimonial.initial}
              </div>
              <div className="ml-3">
                <p className="font-medium text-[#fafafa]">{testimonial.name}</p>
                <p className="text-sm text-[#a1a1a1]">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Testimonials;
