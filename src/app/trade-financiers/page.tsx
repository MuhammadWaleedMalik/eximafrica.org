import PageHeader from "@/components/PageHeader";
import { DollarSign, ShieldCheck, Briefcase } from "lucide-react";

export default function TradeFinanciersPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="Trade Financiers" 
        subtitle="Funding the future of African trade."
      />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Empower Businesses with Trade Finance</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                EximAfrica provides a secure platform for banks, fintechs, and private lenders to connect with verified businesses seeking trade finance. Minimize risk through our comprehensive data insights and verification protocols.
              </p>
              <div className="space-y-4">
                {[
                  { icon: ShieldCheck, title: "Risk Mitigation", desc: "Access verified transaction data and business histories." },
                  { icon: Briefcase, title: "Streamlined Workflow", desc: "Digital documentation and automated compliance checks." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-red-700" />
                    </div>
                    <div>
                      <h4 className="font-bold">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center border-b-8 border-red-700">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-800">$2B+</div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Total Financed</div>
                </div>
              </div>
              <div className="aspect-square bg-gray-800 rounded-2xl flex items-center justify-center translate-y-8">
                <div className="text-center text-white">
                  <div className="text-3xl font-bold">50+</div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Partner Banks</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
