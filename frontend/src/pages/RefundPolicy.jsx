import React from "react";
import { motion } from "framer-motion";
import Seo from "../components/Seo";

const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#fafafa] py-20 px-4">
      <Seo
        title="Converge Refund Policy"
        description="Review the Converge cancellation and refund policy for optional contributions and support requests."
        path="/refund-policy"
      />
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Cancellations and Refunds Policy
          </h1>
          <p className="text-[#a1a1a1] mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <p className="text-[#a1a1a1] leading-relaxed">
                This Cancellation and Refund Policy outlines the terms and
                conditions for any purchases or payments made through Converge.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Nature of Donations
              </h2>
              <p className="text-[#a1a1a1] leading-relaxed">
                Any payments processed through Converge are considered optional
                contributions to support the product and are not payments for
                goods or services unless explicitly stated otherwise.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Refund Policy</h2>
              <p className="text-[#a1a1a1] leading-relaxed mb-4">
                As contributions are voluntary:
              </p>
              <ul className="list-disc list-inside text-[#a1a1a1] space-y-2 ml-4">
                <li>
                  Donations are generally non-refundable once the transaction is
                  completed
                </li>
                <li>
                  Refunds may be considered in exceptional circumstances such as
                  technical errors or duplicate charges
                </li>
                <li>
                  All refund requests must be made within 7 days of the
                  transaction
                </li>
                <li>
                  Refunds, if approved, will be processed within 5-7 business
                  days
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                How to Request a Refund
              </h2>
              <p className="text-[#a1a1a1] leading-relaxed mb-4">
                If you believe you are entitled to a refund, please contact us
                at:
              </p>
              <div className="bg-[#1a1a1a] border border-[#383838] rounded-lg p-6">
                <p className="text-[#fafafa] mb-2">Email: support@converge.com</p>
                <p className="text-[#a1a1a1] text-sm">
                  Please include your transaction ID and reason for the refund
                  request
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Payment Failures
              </h2>
              <p className="text-[#a1a1a1] leading-relaxed">
                If a payment fails or is declined by your payment provider, no
                charges will be applied. If you were charged but did not receive
                confirmation, please contact us immediately with your transaction
                details.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Cancellation</h2>
              <p className="text-[#a1a1a1] leading-relaxed">
                Since payments are one-time transactions, there are no
                recurring charges to cancel. Each transaction is handled
                separately.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Dispute Resolution
              </h2>
              <p className="text-[#a1a1a1] leading-relaxed">
                If you have any disputes regarding your donation, please contact
                us first at dharanidharan.sr@outlook.com. We are committed to resolving
                any issues fairly and promptly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
              <p className="text-[#a1a1a1] leading-relaxed">
                For any questions regarding this Cancellation and Refund Policy,
                please contact us at dharanidharan.sr@outlook.com
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RefundPolicy;
