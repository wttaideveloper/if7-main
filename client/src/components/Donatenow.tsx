import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import PayPalDonateButton from "@/components/PayPalDonateButton";
//import CustomDonation from "@/components/ui/CustomDonation";   
// import CustomDonation from "@/components/ui/CustomDonation";

// ✅ Gemstone images using @assets path 
import jasperImg from "@assets/jasper.png";
import sapphireImg from "@assets/sapphire.png";
import chalcedonyImg from "@assets/chalcedony.png";
import emeraldImg from "@assets/emerald.png";
import sardonyxImg from "@assets/sardonyx.png";
import sardiusImg from "@assets/sardius.png";
import chrysoliteImg from "@assets/chrysolite.png";
import berylImg from "@assets/beryl.png";
import topazImg from "@assets/topaz.png";
import chrysopraseImg from "@assets/chrysoprasus.png";
import jacinthImg from "@assets/jacinth.png";
import amethystImg from "@assets/amethyst.png";



const donationPlans = [
  { name: "Jasper Plan", price: 100, image: jasperImg },
  { name: "Sapphire Plan", price: 200, image: sapphireImg },
  { name: "Chalcedony Plan", price: 300, image: chalcedonyImg },
  { name: "Emerald Plan", price: 400, image: emeraldImg },
  { name: "Sardonyx Plan", price: 500, image: sardonyxImg },
  { name: "Sardius Plan", price: 600, image: sardiusImg },
  { name: "Chrysolite Plan", price: 700, image: chrysoliteImg },
  { name: "Beryl Plan", price: 800, image: berylImg },
  { name: "Topaz Plan", price: 900, image: topazImg },
  { name: "Chrysoprase Plan", price: 1000, image: chrysopraseImg },
  { name: "Jacinth Plan", price: 1100, image: jacinthImg },
  { name: "Amethyst Plan", price: 1200, image: amethystImg },
];

export default function Donatenow() {
  const [frequency, setFrequency] = useState("Monthly");
  const [expanded, setExpanded] = useState(false);
  const [zoomedCard, setZoomedCard] = useState<number | null>(null);

  const shortText = `"The foundations of the city walls were decorated with every kind of precious stone" — Revelation 21:19–20`;
  const fullText =
    "The foundations of the city walls were decorated with every kind of precious stone. The first foundation was jasper, the second sapphire, the third agate, the fourth emerald, the fifth onyx, the sixth ruby, the seventh chrysolite, the eighth beryl, the ninth topaz, the tenth turquoise, the eleventh jacinth, and the twelfth amethyst. The twelve gates were twelve pearls, each gate made of a single pearl. The great street of the city was of gold, as pure as transparent glass.";

  return (
    <div className="relative w-full bg-gradient-to-br from-[#06B6D4] via-[#3B82F6] to-[#8B5CF6] py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-center mb-4 text-white drop-shadow-xl">
          Donation Plans
        </h1>

        {/* Collapsible Bible Verse */}
        <div className="text-center text-yellow-300 italic mb-10 text-lg max-w-2xl mx-auto cursor-pointer">
          <p onClick={() => setExpanded(!expanded)}>
            {expanded ? fullText : shortText}
          </p>
          <AnimatePresence>
            {expanded && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="block mt-2 text-sm"
              >
                – Revelation 21:19–20
              </motion.span>
            )}
          </AnimatePresence>
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-2 text-sm underline text-yellow-200 hover:text-white"
          >
            {expanded ? "Show Less" : "Read More"}
          </button>
        </div>

        {/* Frequency Toggle */}
        <div className="flex justify-center gap-4 mb-12">
          {["Monthly", "Yearly"].map((f) => (
            <Button
              key={f}
              onClick={() => setFrequency(f)}
              className={`px-6 py-2 text-lg font-semibold rounded-full shadow-md transition ${
                frequency === f
                  ? "bg-yellow-400 text-gray-900"
                  : "bg-white text-gray-700 hover:bg-gray-100"

              }`}>
                 
              {f}
            </Button>
          ))}
        </div>

        {/* Donation Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {donationPlans.map((plan, index) => {
            const displayPrice =
              frequency === "Yearly" ? plan.price * 12 : plan.price;
            const isZoomed = zoomedCard === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setZoomedCard(isZoomed ? null : index)}
                className="cursor-pointer"
              >
                <motion.div
                  layout
                  animate={{ scale: isZoomed ? 1.1 : 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                >
                  <Card className="h-full flex flex-col rounded-2xl shadow-lg hover:shadow-2xl transition bg-white border-2 border-yellow-300 hover:border-yellow-400">
                    <CardHeader className="text-center">
                      <CardTitle className="text-2xl font-bold text-gray-800 tracking-wide">
                        {plan.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-grow">
                      <div className="mb-6">
                        <div className="w-full h-48 flex items-center justify-center">
                          <img
                            src={plan.image}
                            alt={`Donate ${plan.name}`}
                            className="object-contain h-full w-full rounded-xl"
                          />
                        </div>

                        <p className="text-center text-2xl font-bold text-gray-800 mb-3">
                          ${displayPrice.toLocaleString()}{" "}
                          <span className="text-sm font-normal text-gray-500">
                            {frequency === "Yearly" ? "/year" : "/month"}
                          </span>
                        </p>
                        <div onClick={(e) => e.stopPropagation()}>
                          <PayPalDonateButton
                            amount={displayPrice}
                            description={plan.name}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

 

        {/* 
        
        <CustomDonation frequency={frequency} index={donationPlans.length} />
        Custom Amount Plan */}
        {/* <CustomDonation frequency={frequency} index={donationPlans.length} /> */}
      </div>
    </div>
  );
}
