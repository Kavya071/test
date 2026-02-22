import { Button } from "@/components/ui/Button";
import { CONFIG } from "@/config";
import { motion, AnimatePresence } from "motion/react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Activity, Users, Zap, X, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function LandingScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showAccountSelector, setShowAccountSelector] = useState(false);
  const [referralName, setReferralName] = useState<string | null>(null);

  useEffect(() => {
    const refCode = searchParams.get("ref");
    if (refCode) {
      // Store referral code silently
      localStorage.setItem("rivo_referral_code", refCode);
      
      // Simulate fetching agent name based on code
      // In a real app, this would be an API call
      if (refCode === "RIVO-HQ1K") {
        setReferralName("Karim R.");
      } else {
        setReferralName("Partner Agent");
      }
    }
  }, [searchParams]);

  const handleWhatsAppClick = () => {
    // Simulate checking for multiple accounts
    // For demo purposes, we'll always show the selector to demonstrate the UI
    setShowAccountSelector(true);
  };

  const handleAccountSelect = (type: "personal" | "business") => {
    setShowAccountSelector(false);
    // Simulate opening WhatsApp with pre-filled message
    window.open("https://wa.me/971501234567?text=Start%20Verification", "_blank");
    // Navigate to listening screen
    navigate("/whatsapp-verify");
  };

  return (
    <div className="flex flex-col min-h-screen bg-black p-6 relative">
      {/* Header */}
      <div className="flex justify-between items-start mt-8 mb-12">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-rivo-green rounded-lg flex items-center justify-center">
            <span className="text-black font-medium text-lg">R</span>
          </div>
          <span className="text-xl font-medium text-white tracking-tight">Rivo Partners</span>
        </div>

        {referralName && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2"
          >
            <div className="w-2 h-2 rounded-full bg-rivo-green mr-3 animate-pulse flex-shrink-0" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">Referred by</span>
              <span className="text-sm font-medium text-white">{referralName}</span>
            </div>
          </motion.div>
        )}
      </div>
      
      <div className="flex-1 flex flex-col justify-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl font-medium tracking-tight text-white mb-6 leading-[1.1]">
            Earn on every <br />
            <span className="text-rivo-green">mortgage.</span>
          </h1>
          
          <div className="mt-12 space-y-8">
            <div className="flex items-start space-x-5">
              <Zap className="w-6 h-6 text-rivo-green mt-1" strokeWidth={2} />
              <div>
                <h3 className="text-lg font-medium text-white">Fast Referrals</h3>
                <p className="text-gray-400 text-base leading-relaxed">Submit a client in 60 seconds.</p>
              </div>
            </div>
            <div className="flex items-start space-x-5">
              <Activity className="w-6 h-6 text-rivo-green mt-1" strokeWidth={2} />
              <div>
                <h3 className="text-lg font-medium text-white">Real-Time Tracking</h3>
                <p className="text-gray-400 text-base leading-relaxed">Live updates on every case.</p>
              </div>
            </div>
            <div className="flex items-start space-x-5">
              <Users className="w-6 h-6 text-rivo-green mt-1" strokeWidth={2} />
              <div>
                <h3 className="text-lg font-medium text-white">Network Bonus</h3>
                <p className="text-gray-400 text-base leading-relaxed">Earn by referring other agents.</p>
              </div>
            </div>
          </div>

          <div className="mt-12 py-6 border-t border-zinc-800 border-b">
            <div className="flex items-center space-x-3 mb-1">
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-medium tracking-tight text-white">AED {CONFIG.COMMISSION.AVG_PAYOUT.toLocaleString()}</span>
                <span className="text-rivo-green text-xl font-medium">^</span>
              </div>
              <div className="px-2 py-0.5 rounded-full border border-rivo-green/50 bg-black flex items-center shadow-[0_0_8px_rgba(0,208,132,0.2)]">
                <span className="text-[10px] font-bold text-rivo-green tracking-wide">0.45% - 0.6%</span>
              </div>
            </div>
            <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Average Payout Per Deal</p>
          </div>
        </motion.div>
      </div>

      <div className="mt-auto pt-8 space-y-4 z-10">
        <Button 
          variant="whatsapp"
          className="w-full h-14 text-lg font-bold rounded-lg" 
          onClick={handleWhatsAppClick}
        >
          <svg className="w-7 h-7 mr-2 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
          Get Started
        </Button>
        
        <div className="text-center">
          <Link to="/login" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
            Already registered? <span className="underline text-white">Sign In</span>
          </Link>
        </div>
      </div>

      {/* Account Selector Bottom Sheet */}
      <AnimatePresence>
        {showAccountSelector && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAccountSelector(false)}
              className="fixed inset-0 bg-black/80 z-40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-zinc-900 rounded-t-3xl p-8 z-50 border-t border-zinc-800"
            >
              <div className="w-12 h-1 bg-zinc-700 rounded-full mx-auto mb-8" />
              
              <div className="text-center mb-8">
                <h3 className="text-xl font-medium text-white mb-2">Continue with WhatsApp</h3>
                <p className="text-gray-400 text-sm">Select your preferred account to verify.</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => handleAccountSelect("personal")}
                  className="flex flex-col items-center justify-center p-6 bg-black border border-zinc-800 rounded-2xl hover:bg-zinc-800 hover:border-zinc-700 transition-all group"
                >
                  <div className="w-16 h-16 rounded-[18px] bg-[#25D366] flex items-center justify-center mb-4 shadow-lg group-hover:scale-105 transition-transform">
                    <svg className="w-9 h-9 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </div>
                  <span className="font-medium text-white text-sm">Personal</span>
                </button>

                <button 
                  onClick={() => handleAccountSelect("business")}
                  className="flex flex-col items-center justify-center p-6 bg-black border border-zinc-800 rounded-2xl hover:bg-zinc-800 hover:border-zinc-700 transition-all group"
                >
                  <div className="w-16 h-16 rounded-[18px] bg-[#25D366] flex items-center justify-center mb-4 shadow-lg group-hover:scale-105 transition-transform relative overflow-hidden">
                     {/* WhatsApp Business 'B' logo approximation */}
                     <div className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-9 h-9 text-white" viewBox="0 0 24 24" fill="currentColor">
                           <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM15.5 14.5C15.5 15.88 14.38 17 13 17H9V7H13C14.38 7 15.5 8.12 15.5 9.5C15.5 10.45 14.96 11.26 14.17 11.66C15.23 11.9 16 12.96 16 14.25V14.5H15.5ZM11 9H13C13.28 9 13.5 9.22 13.5 9.5C13.5 9.78 13.28 10 13 10H11V9ZM13.5 15H11V13.5H13.5C13.78 13.5 14 13.72 14 14C14 14.28 13.78 14.5 13.5 14.5Z" />
                        </svg>
                     </div>
                     <div className="absolute bottom-1 right-1 bg-white rounded-full p-[2px]">
                        <span className="text-[#25D366] font-bold text-[8px] leading-none block">B</span>
                     </div>
                  </div>
                  <span className="font-medium text-white text-sm">Business</span>
                </button>
              </div>
              
              <button 
                onClick={() => setShowAccountSelector(false)}
                className="w-full mt-8 py-3 text-gray-500 font-medium hover:text-white transition-colors text-sm"
              >
                Cancel
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
