import PageHeader from "@/components/PageHeader";
import { UserCheck, Shield, Zap } from "lucide-react";

export default function ImportersBuyersPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="For Importers & Buyers" 
        subtitle="Source premium African products with confidence and ease."
      />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <h2 className="text-3xl font-bold">Why Source Through EximAfrica?</h2>
              <p className="text-gray-600 text-lg">
                We connect global buyers with a curated network of verified African suppliers, ensuring quality, compliance, and transparent communication throughout the procurement process.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
                {[
                  { icon: UserCheck, title: "Verified Suppliers", desc: "Every exporter on our platform undergoes a rigorous vetting process." },
                  { icon: Shield, title: "Escrow Protection", desc: "Secure your transactions with our integrated payment protection services." },
                  { icon: Zap, title: "Direct Sourcing", desc: "Remove middlemen and source directly from manufacturers and producers." }
                ].map((item, i) => (
                  <div key={i} className="p-6 border border-gray-100 rounded-2xl hover:border-red-100 hover:bg-red-50/30 transition-all">
                    <item.icon className="w-8 h-8 text-red-700 mb-4" />
                    <h3 className="font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-900 text-white p-8 rounded-2xl h-fit sticky top-24">
              <h3 className="text-xl font-bold mb-6">Ready to start sourcing?</h3>
              <form className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500" />
                <input type="email" placeholder="Work Email" className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500" />
                <textarea placeholder="Tell us what you're looking for..." className="w-full bg-white/10 border border-white/20 rounded-lg p-3 h-32 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500" />
                <button className="w-full bg-red-700 hover:bg-red-800 py-3 rounded-lg font-bold transition-colors">
                  Request a Quote
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
