import { useState } from "react";
import CustomDonation from "./ui/CustomDonation";
import Donation from "./Donation";
import { Heart } from "lucide-react";

const Partnerwithus = () => {
  const [activeTab, setActiveTab] = useState<"donate" | "invest">("donate");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Toggle Tabs */}
      <div className="flex justify-center mb-12">
        <div className="inline-flex p-3 bg-gray-100 rounded-3xl shadow-inner gap-6">

          {/* Donate Button */}
          <button
            onClick={() => setActiveTab("donate")}
            className={`
              h-48
              p-6
              bg-white
              min-w-[320px] md:min-w-[400px]
              rounded-2xl
              shadow-lg
              flex items-center justify-center
              transition-all duration-300 ease-in-out
              transform active:scale-95
              ${
                activeTab === "donate"
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                  : ""
              }
            `}
          >
            <div className="flex items-center justify-center gap-4 text-2xl md:text-3xl font-bold">
              <Heart
                className={`w-16 h-16 ${
                  activeTab === "donate" ? "text-white" : "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                }`}
              />
              <span className={`${activeTab === "donate" ? "text-white" : "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"}`}>Donate to the Cause</span>
            </div>
          </button>

          {/* Invest Button */}
          <button
            onClick={() => setActiveTab("invest")}
            className={`
              h-48
              p-6
              bg-white
              min-w-[320px] md:min-w-[400px]
              rounded-2xl
              shadow-lg
              flex items-center justify-center
              transition-all duration-300 ease-in-out
              transform active:scale-95
              ${
                activeTab === "invest"
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                  : ""
              }
            `}
          >
            <div className="flex items-center justify-center gap-4 text-2xl md:text-3xl font-bold">
              <Heart
                className={`w-16 h-16 ${
                  activeTab === "invest" ? "text-white" : "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                }`}
              />
              <span className={`${activeTab === "invest" ? "text-white" : "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"}`}>Invest in the Cause</span>
            </div>
          </button>

        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {activeTab === "donate" && (
          <div className="p-8">
            <CustomDonation index={0} />
          </div>
        )}

        {activeTab === "invest" && (
          <div className="p-8">
            <Donation />
          </div>
        )}

      </div>
    </div>
  );
};

export default Partnerwithus;
