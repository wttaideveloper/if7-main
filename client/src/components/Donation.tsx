import { useState } from "react";
import { motion } from "framer-motion";
import PayPalDonateButton from "@/components/PayPalDonateButton";

import jImg from "@assets/j.png";
import jaImg from "@assets/ja.png";
import beImg from "@assets/be.png";
import amImg from "@assets/am.png";
import sapphireimage from "@assets/sapphirestone.png";

const donationPlans = [
  {
    id: "topaz",
    name: "Topaz",
    price: 999,
    image: jImg,
    shares: "10 Shares",
    verse: "Job 28:19",
    features: [
      "Entry-level equity in IBLU",
      "Foundational Supporter recognition",
      "Early access to updates",
      "Annual vision briefing",
    ],
  },
  {
    id: "sapphire",
    name: "Sapphire",
    price: 1999,
    image: jaImg,
    shares: "20 Shares + Bonus",
    verse: "Exodus 24:10",
    features: [
      "All Topaz benefits",
      "Bonus shares included",
      "Covenant Partner status",
      "Quarterly strategy updates",
      "Founders Page listing",
    ],
  },
  {
    id: "emerald",
    name: "Emerald",
    price: 2999,
    image: beImg,
    shares: "30 Shares + Bonus",
    verse: "Revelation 4:3",
    features: [
      "All Sapphire benefits",
      "Enhanced bonus allocation",
      "Strategic Growth Partner",
      "Annual investor summit",
    ],
  },
  {
    id: "ruby",
    name: "Ruby",
    price: 3999,
    image: amImg,
    shares: "40 Shares + Bonus",
    verse: "Proverbs 31:10",
    features: [
      "All Emerald benefits",
      "Premium bonus shares",
      "Redeemer-Level Partner",
      "Executive briefings",
    ],
  },
  {
    id: "diamond",
    name: "Diamond",
    price: 4999,
    image: sapphireimage,
    shares: "50 Shares + Bonus",
    verse: "Exodus 28:18",
    features: [
      "All Ruby benefits",
      "Maximum bonus shares",
      "Founding Diamond Partner",
      "Lifetime recognition",
      "Strategic advisory access",
    ],
  },
];

export default function DonationC() {
  const [frequency, setFrequency] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlan, setSelectedPlan] = useState("sapphire");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {donationPlans.map((plan) => {
        const isSelected = selectedPlan === plan.id;
        const price =
          frequency === "yearly"
            ? plan.price * 12 * 0.8
            : plan.price;

        const baseCard =
          "h-full flex flex-col justify-between border-2 rounded-2xl shadow-lg transition-all duration-500 overflow-hidden";

        const selectedStyle =
          "";

        const normalStyle =
          "bg-white hover:border-blue-400 hover:shadow-2xl hover:-translate-y-1";

        return (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: isSelected ? 1.02 : 1,
            }}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            onClick={() => setSelectedPlan(plan.id)}
            className="relative group"
          >
            <div className={`${baseCard} ${isSelected ? selectedStyle : normalStyle}`}>
              
              {/* Spotlight */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300"
                style={{
                  background:
                    "radial-gradient(600px circle at var(--x) var(--y), rgba(255,255,255,0.25), transparent 40%)",
                }}
              />

              {/* Content */}
              <div
                className="relative z-10 p-6"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty(
                    "--x",
                    `${e.clientX - rect.left}px`
                  );
                  e.currentTarget.style.setProperty(
                    "--y",
                    `${e.clientY - rect.top}px`
                  );
                }}
              >
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  <p className="text-xs text-gray-500 italic">{plan.verse}</p>
                </div>

                <div className="flex justify-center mb-6">
                  <img
                    src={plan.image}
                    alt={plan.name}
                    className="w-20 h-20 object-contain transition duration-500 group-hover:scale-125 group-hover:rotate-6"
                  />
                </div>

                <div className="text-center space-y-3">
                  <span className="text-sm font-semibold bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                    {plan.shares}
                  </span>

                  <div>
                    <span className="text-2xl font-bold">
                      ${price.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">
                      /{frequency === "yearly" ? "yr" : "mo"}
                    </span>
                  </div>

                  <ul className="space-y-2 text-left text-sm">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-blue-500">✔</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Button */}
              <div className="p-4 relative z-10">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isSelected) setSelectedPlan(plan.id);
                  }}
                  className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white transition duration-500 hover:from-purple-600 hover:to-blue-600 hover:scale-105 active:scale-95 mb-3"
                >
                  {isSelected ? "Selected" : "Select Plan"}
                </button>
                {isSelected && (
                  <div onClick={(e) => e.stopPropagation()}>
                    <PayPalDonateButton
                      amount={price}
                      description={`${plan.name} Plan - Investment`}
                    />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}