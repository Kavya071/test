import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/lib/auth";
import { motion } from "motion/react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function LoginScreen() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [phone, setPhone] = useState("");
  const [isBusiness, setIsBusiness] = useState(false);
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [otp, setOtp] = useState(["", "", "", ""]);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate OTP sent
    setStep("otp");
  };

  const handleOtpSubmit = () => {
    // Simulate verification
    login(phone);
    navigate("/referral-bonus");
  };

  return (
    <div className="flex flex-col min-h-screen bg-black p-6">
      <div className="mb-8 pt-4">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-zinc-900 transition-colors">
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1"
      >
        {step === "phone" ? (
          <>
            <h1 className="text-3xl font-medium tracking-tight text-white mb-2">Enter your number</h1>
            <p className="text-gray-400 mb-8">We'll send a code to verify your account.</p>

            <form onSubmit={handlePhoneSubmit} className="space-y-6">
              <div className="flex space-x-3">
                <div className="w-24 h-14 bg-zinc-900 rounded-lg flex items-center justify-center border border-zinc-800 text-lg font-medium text-white">
                  🇦🇪 +971
                </div>
                <Input
                  type="tel"
                  placeholder="50 123 4567"
                  className="flex-1 text-lg tracking-wide bg-zinc-900 border-zinc-800 focus:bg-zinc-900 text-white"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoFocus
                />
              </div>

              <div className="flex items-center space-x-3 p-4 bg-zinc-900 rounded-lg border border-zinc-800 cursor-pointer hover:bg-zinc-800 transition-colors" onClick={() => setIsBusiness(!isBusiness)}>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isBusiness ? "border-rivo-green bg-rivo-green" : "border-zinc-600"}`}>
                  {isBusiness && <CheckCircle2 className="w-4 h-4 text-black" />}
                </div>
                <span className="text-sm font-medium text-white">Use WhatsApp Business Account</span>
              </div>

              <Button type="submit" className="w-full mt-8 h-14 text-lg" disabled={phone.length < 7}>
                Continue
              </Button>
            </form>

            <div className="mt-12 text-center space-y-4">
              <p className="text-xs text-gray-500">
                By continuing you agree to our <Link to="/terms" className="underline hover:text-white">Terms</Link> & <Link to="/privacy" className="underline hover:text-white">Privacy Policy</Link>.
              </p>
              <p className="text-xs text-gray-500">
                See our <Link to="/bonus-terms" className="underline hover:text-white">Bonus Terms & Conditions</Link>.
              </p>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-medium tracking-tight text-white mb-2">Verify code</h1>
            <p className="text-gray-400 mb-8">Sent to +971 {phone}</p>

            <div className="flex justify-between gap-3 mb-8">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  type="text"
                  maxLength={1}
                  className="w-16 h-16 rounded-lg bg-zinc-900 border border-zinc-800 text-center text-2xl font-medium text-white focus:outline-none focus:ring-2 focus:ring-rivo-green focus:bg-zinc-900 transition-all"
                  value={digit}
                  onChange={(e) => {
                    const newOtp = [...otp];
                    newOtp[idx] = e.target.value;
                    setOtp(newOtp);
                    if (e.target.value && idx < 3) {
                      const nextInput = document.querySelector(`input:nth-child(${idx + 2})`) as HTMLInputElement;
                      nextInput?.focus();
                    }
                    if (newOtp.every(d => d.length > 0)) {
                      setTimeout(handleOtpSubmit, 300);
                    }
                  }}
                  autoFocus={idx === 0}
                />
              ))}
            </div>

            <p className="text-center text-sm font-medium text-rivo-green cursor-pointer hover:underline">
              Resend Code
            </p>
          </>
        )}
      </motion.div>
    </div>
  );
}
