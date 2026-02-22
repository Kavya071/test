import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion } from "motion/react";
import { useState } from "react";
import { Filter, Plus, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LEADS = [
  { id: 1, name: "Ahmed Al-Mansoor", amount: "1,800,000", commission: "9,000", status: "DISBURSED", date: "2025-02-10" },
  { id: 2, name: "Sarah Smith", amount: "2,500,000", commission: "12,500", status: "APPROVED", date: "2025-02-18" },
  { id: 3, name: "John Doe", amount: "1,200,000", commission: "6,000", status: "SUBMITTED", date: "2025-02-21" },
];

const STATUS_COLORS = {
  DISBURSED: "text-rivo-green",
  APPROVED: "text-blue-500",
  SUBMITTED: "text-gray-400",
};

export default function ActivityScreen() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredLeads = LEADS.filter(lead => 
    lead.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen bg-black pb-24">
      <div className="bg-black px-6 pt-12 pb-4 sticky top-0 z-10 border-b border-zinc-800">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-medium tracking-tight text-white">Your Leads</h1>
          <button 
            onClick={() => navigate("/refer-client")}
            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="flex space-x-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search leads..." 
              className="w-full h-12 pl-10 pr-4 rounded-lg bg-zinc-900 border-none text-white focus:ring-2 focus:ring-rivo-green focus:bg-zinc-900 transition-all placeholder:text-zinc-600"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="w-12 h-12 rounded-lg bg-zinc-900 flex items-center justify-center text-white hover:bg-zinc-800 transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {filteredLeads.map((lead, idx) => (
          <motion.div
            key={lead.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-black border-b border-zinc-800 pb-4 last:border-0"
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-medium text-lg text-white">{lead.name}</h3>
                <p className="text-xs text-gray-500 mt-1">ID: #{String(lead.id).padStart(4, '0')}</p>
              </div>
              <span className={`text-xs font-medium tracking-wide ${STATUS_COLORS[lead.status]}`}>
                {lead.status}
              </span>
            </div>

            <div className="flex justify-between items-end mt-2">
              <div>
                <p className="text-xs text-gray-500 mb-1">Loan Amount</p>
                <p className="font-medium text-gray-300">AED {lead.amount}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 mb-1">Est. Commission</p>
                <p className="font-medium text-white text-lg">AED {lead.commission}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
