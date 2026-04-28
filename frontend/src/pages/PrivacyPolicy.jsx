import React from "react";
import { motion } from "framer-motion";
import Seo from "../components/Seo";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#fafafa] py-20 px-4">
      <Seo
        title="Converge Privacy Policy"
        description="Read how Converge collects, uses, and protects user data across the feedback platform and dashboard."
        path="/privacy-policy"
      />
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Privacy Policy
          </h1>
          <p className="text-[#a1a1a1] mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
              <p className="text-[#a1a1a1] leading-relaxed">
                Welcome to Converge. We respect your privacy and are committed
                to protecting your personal data. This privacy policy will
                inform you about how we handle your personal data when you visit
                our website and use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Information We Collect
              </h2>
              <p className="text-[#a1a1a1] leading-relaxed mb-4">
                We may collect, use, store and transfer different kinds of
                personal data about you:
              </p>
              <ul className="list-disc list-inside text-[#a1a1a1] space-y-2 ml-4">
                <li>Identity Data (name, username)</li>
                <li>Contact Data (email address, phone number)</li>
                <li>Technical Data (IP address, browser type, device information)</li>
                <li>Usage Data (how you use our website and services)</li>
                <li>Marketing and Communications Data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                How We Use Your Information
              </h2>
              <p className="text-[#a1a1a1] leading-relaxed mb-4">
                We use your personal data for the following purposes:
              </p>
              <ul className="list-disc list-inside text-[#a1a1a1] space-y-2 ml-4">
                <li>To provide and maintain our service</li>
                <li>To notify you about changes to our service</li>
                <li>To provide customer support</li>
                <li>To gather analysis or valuable information to improve our service</li>
                <li>To detect, prevent and address technical issues</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
              <p className="text-[#a1a1a1] leading-relaxed">
                We have implemented appropriate security measures to prevent
                your personal data from being accidentally lost, used, or
                accessed in an unauthorized way. We limit access to your
                personal data to those employees and partners who have a
                business need to know.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
              <p className="text-[#a1a1a1] leading-relaxed mb-4">
                Under data protection laws, you have rights including:
              </p>
              <ul className="list-disc list-inside text-[#a1a1a1] space-y-2 ml-4">
                <li>Right to access your personal data</li>
                <li>Right to rectification of inaccurate data</li>
                <li>Right to erasure of your data</li>
                <li>Right to restrict processing</li>
                <li>Right to data portability</li>
                <li>Right to object to processing</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Cookies</h2>
              <p className="text-[#a1a1a1] leading-relaxed">
                We use cookies and similar tracking technologies to track
                activity on our service and hold certain information. You can
                instruct your browser to refuse all cookies or to indicate when
                a cookie is being sent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
              <p className="text-[#a1a1a1] leading-relaxed">
                If you have any questions about this Privacy Policy, please
                contact us at dharanidharan.sr@outlook.com
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
