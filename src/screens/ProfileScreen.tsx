import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/lib/auth";
import { useNavigate } from "react-router-dom";
import { LogOut, Trash2, User, ChevronDown } from "lucide-react";

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex flex-col min-h-screen bg-black pb-24">
      <div className="bg-black px-6 pt-12 pb-6 mb-6 border-b border-zinc-800">
        <h1 className="text-3xl font-medium text-white mb-6 tracking-tight">Profile</h1>
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 rounded-full bg-zinc-900 flex items-center justify-center text-gray-400">
            <User className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-white">{user?.name}</h2>
            <p className="text-gray-400">+971 {user?.phone}</p>
            <span className="inline-block mt-2 px-3 py-1 bg-rivo-green/10 text-rivo-green text-xs font-medium rounded-full">
              Verified Partner
            </span>
          </div>
        </div>
      </div>

      <div className="px-6 space-y-8">
        <div className="space-y-6">
          <h3 className="font-medium text-white text-lg">Personal Details</h3>
          
          <div className="space-y-4">
            <Input label="Full Name" defaultValue={user?.name} className="bg-zinc-900 border-zinc-800 text-white" />
            
            <div>
              <label className="text-sm font-medium text-gray-400 ml-1 mb-2 block">Agent Type</label>
              <div className="relative">
                <select className="w-full h-14 px-4 rounded-lg border border-zinc-800 bg-zinc-900 text-white focus:ring-2 focus:ring-rivo-green outline-none transition-all appearance-none">
                  <option>Real Estate Broker</option>
                  <option>Mortgage Broker</option>
                  <option>Other</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
              </div>
            </div>

            <Input label="RERA Number" placeholder="BRN-XXXXX" className="bg-zinc-900 border-zinc-800 text-white" />
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-medium text-white text-lg">Connect Accounts</h3>
          <p className="text-sm text-gray-400">Connect your email to receive marketing updates.</p>
          
          <div className="space-y-4">
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <Input 
                  label="Email Address"
                  type="email" 
                  placeholder="name@example.com" 
                  className="bg-zinc-900 border-zinc-800 text-white h-12" 
                />
              </div>
              <Button className="h-12 px-6 bg-white text-black hover:bg-zinc-200 font-medium whitespace-nowrap">
                Save
              </Button>
            </div>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-zinc-800"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-black text-gray-500">Or connect with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="secondary" 
                className="w-full h-12 font-medium bg-white text-black hover:bg-zinc-200 border-none"
                onClick={() => alert("Google Connected")}
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Google
              </Button>

              <Button 
                variant="secondary" 
                className="w-full h-12 font-medium bg-[#0072C6] text-white hover:bg-[#005a9e] border-none"
                onClick={() => alert("Outlook Connected")}
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.5 17.25L9.75 19.5V4.5L1.5 6.75V17.25Z" fill="white"/>
                  <path d="M9.75 19.5L22.5 21V3L9.75 4.5V19.5Z" fill="white"/>
                  <path d="M9.75 8.25L15.75 10.5V13.5L9.75 15.75V8.25Z" fill="#0072C6"/>
                </svg>
                Outlook
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-3 pt-6 border-t border-zinc-800">
          <Button 
            variant="secondary" 
            className="w-full bg-zinc-900 border border-zinc-800 text-red-500 hover:bg-red-500/10 hover:border-red-500/20 rounded-lg"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5 mr-2" />
            Sign Out
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full text-gray-500 hover:text-red-500 text-sm"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete Account
          </Button>
        </div>
      </div>
    </div>
  );
}
