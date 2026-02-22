import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { CONFIG } from "@/config";
import { useAuth } from "@/lib/auth";
import { motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Bell, ChevronRight, Plus, Users, Wallet } from "lucide-react";

export default function HomeScreen() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-black pb-24">
      {/* Header */}
      <div className="bg-black px-6 pt-12 pb-6 sticky top-0 z-10 border-b border-zinc-800">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-white font-medium text-lg">
              {user?.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-xl font-medium text-white leading-tight">
                {user?.name.split(" ")[0]}
              </h1>
              <div className="flex items-center space-x-2 mt-1">
                <span className="w-2 h-2 rounded-full bg-rivo-green" />
                <span className="text-xs text-gray-400 font-medium">Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Earnings Display - Minimal */}
        <div className="mb-2">
          <p className="text-sm text-gray-400 font-medium mb-1">Total Earnings</p>
          <h2 className="text-5xl font-medium tracking-tight text-white">AED 14,500</h2>
        </div>
        
        <div className="flex space-x-8 mt-6">
          <div>
            <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Pending</p>
            <p className="text-lg font-medium text-white">AED 4,500</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Disbursals</p>
            <p className="text-lg font-medium text-white">2</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8 max-w-5xl mx-auto w-full">
        {/* Quick Actions - List Style */}
        <div className="space-y-4">
          <h3 className="font-medium text-lg text-white">Actions</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 space-y-0">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/refer-client")}
              className="w-full bg-zinc-900 p-4 rounded-lg flex items-center justify-between group hover:bg-zinc-800 transition-colors h-full"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0">
                  <ArrowRight className="w-5 h-5 -rotate-45" />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <h3 className="font-medium text-white text-base truncate">Refer Client</h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <p className="text-sm text-gray-400 whitespace-nowrap">Earn ~AED 9,000</p>
                    <div className="px-2 py-0.5 rounded-full border border-rivo-green/50 bg-black flex items-center shadow-[0_0_8px_rgba(0,208,132,0.2)] whitespace-nowrap">
                      <span className="text-[10px] font-bold text-rivo-green tracking-wide">0.45% - 0.6%</span>
                    </div>
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/network")}
              className="w-full bg-zinc-900 p-4 rounded-lg flex items-center justify-between group hover:bg-zinc-800 transition-colors h-full"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-rivo-green text-black flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h3 className="font-medium text-white text-base">Invite Agent</h3>
                  <p className="text-sm text-gray-400">Get AED 2,000 Bonus</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </motion.button>
          </div>
        </div>

        {/* Updates - Clean List */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-medium text-lg text-white">Recent Updates</h3>
            <Link to="#" className="text-sm font-medium text-rivo-green hover:underline">View All</Link>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-4 py-2">
              <div className="w-2 h-2 rounded-full bg-rivo-green mt-2 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-medium text-white text-sm">Commission Paid</p>
                <p className="text-xs text-gray-400 mt-0.5">Deal: Ahmed Al-Mansoor</p>
              </div>
              <span className="text-rivo-green font-medium text-sm">+ AED 9,000</span>
            </div>

            <div className="flex items-start space-x-4 py-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-medium text-white text-sm">New Agent Joined</p>
                <p className="text-xs text-gray-400 mt-0.5">Sarah Smith used your code</p>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Profile Banner - Minimal */}
        <div className="border border-zinc-800 rounded-lg p-4 flex justify-between items-center bg-zinc-900/50">
          <div>
            <h3 className="font-medium text-white text-sm mb-1">Complete your profile</h3>
            <p className="text-xs text-gray-400">Add your RERA number to unlock higher tiers.</p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </div>
      </div>
    </div>
  );
}
