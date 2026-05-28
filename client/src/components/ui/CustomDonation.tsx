import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { motion } from "framer-motion";
import PayPalDonateButton from "@/components/PayPalDonateButton";

interface CustomDonationProps {
  index: number;
}

export default function CustomDonation({ index }: CustomDonationProps) {
  const [customAmount, setCustomAmount] = useState("50");

  const amount = parseFloat(customAmount);

  return (
    <div className="flex justify-center w-full mt-8 col-span-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="w-full max-w-2xl"
      >
        <Card className="flex flex-col rounded-2xl shadow-xl border border-gray-200 bg-gradient-to-br from-white via-gray-50 to-gray-100">
          <CardHeader className="text-center pb-2"></CardHeader>

          <CardContent className="flex flex-col items-center px-6 pb-6">
            
            {/* Custom amount input */}
            <div className="w-full text-center mb-6">
              <p className="text-lg font-semibold mb-3">
                Enter your donation amount
              </p>

              <div className="relative max-w-md mx-auto">
                <span className="absolute left-3 top-3 text-2xl font-bold text-gray-600">
                  $
                </span>

                <input
                  type="number"
                  min="1"
                  step="1"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="Type your Amount"
                  className="w-full pl-8 pr-4 py-3 text-2xl font-bold text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 shadow-sm"
                />
              </div>

              <p className="mt-2 text-sm text-gray-600">
                Minimum donation amount is $1
              </p>
            </div>

            <div className="w-full max-w-md mx-auto">
              <PayPalDonateButton
                amount={amount}
                description="Custom Donation - IFS"
              />
            </div>

            {/* Bible Quote */}
            <div className="mt-6 text-center max-w-md">
              <p className="italic text-yellow-500 text-sm font-semibold leading-relaxed">
                “God loves a cheerful giver.” <br />
                <span>– 2 Corinthians 9:7</span>
              </p>
            </div>

          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}