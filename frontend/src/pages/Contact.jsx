import React from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Phone } from "lucide-react";
import Seo from "../components/Seo";

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#fafafa] py-20 px-4">
      <Seo
        title="Contact Converge | Feedback Platform Support"
        description="Contact the Converge team for product questions, integration help, and support for the feedback platform."
        path="/contact"
      />
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-[#a1a1a1] text-lg mb-12">
            Have questions? We'd love to hear from you. Send us a message and
            we'll respond as soon as possible.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-[#1a1a1a] border border-[#383838] rounded-lg p-6"
            >
              <Mail className="w-8 h-8 text-[#737373] mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-[#a1a1a1]">support@converge.com</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-[#1a1a1a] border border-[#383838] rounded-lg p-6"
            >
              <MessageSquare className="w-8 h-8 text-[#737373] mb-4" />
              <h3 className="text-xl font-semibold mb-2">Support</h3>
              <p className="text-[#a1a1a1]">
                Available Monday to Friday, 9AM - 5PM IST
              </p>
            </motion.div>
          </div>

          <div className="bg-[#1a1a1a] border border-[#383838] rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  className="w-full bg-[#0a0a0a] border border-[#383838] rounded-lg px-4 py-3 focus:outline-none focus:border-[#737373] transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full bg-[#0a0a0a] border border-[#383838] rounded-lg px-4 py-3 focus:outline-none focus:border-[#737373] transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  rows="5"
                  className="w-full bg-[#0a0a0a] border border-[#383838] rounded-lg px-4 py-3 focus:outline-none focus:border-[#737373] transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#737373] hover:bg-[#525252] text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Send Message
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
