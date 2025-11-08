import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="max-w-5xl mx-auto relative mt-32 py-8">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#383838] to-transparent"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="container mx-auto px-14 max-w-5xl"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">
          <div className="flex flex-wrap gap-6 text-[#a1a1a1] text-sm">
            <Link to="/contact" className="hover:text-[#fafafa] transition-colors">
              Contact
            </Link>
            <Link to="/privacy-policy" className="hover:text-[#fafafa] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/refund-policy" className="hover:text-[#fafafa] transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#a1a1a1]">
          <p>© {new Date().getFullYear()} Converge. All rights reserved.</p>
          <p>
            crafted by{" "}
            <a href="https://github.com/dharanidharansr" target="_blank" rel="noopener noreferrer">
              <span className="text-white hover:text-[#a1a1a1] transition-colors">dharanidharansr</span>
            </a>
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
