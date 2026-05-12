import PageHeader from "@/components/PageHeader";
import { BarChart, Users, Globe } from "lucide-react";

export default function ExportersSuppliersPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="For Exporters & Suppliers" 
        subtitle="Take your African business to the global stage."
      />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Scale Your Exports with EximAfrica</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {[
                { icon: Globe, title: "Global Visibility", desc: "List your products on a platform accessed by thousands of international buyers." },
                { icon: BarChart, title: "Market Analytics", desc: "Understand demand patterns and optimize your pricing strategy." },
                { icon: Users, title: "Direct Connections", desc: "Bypass brokers and build long-term relationships with global partners." }
              ].map((item, i) => (
                <div key={i} className="text-center p-6 bg-gray-50 rounded-2xl">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <item.icon className="w-8 h-8 text-red-700" />
                  </div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="bg-red-700 rounded-3xl p-12 text-white text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to export?</h2>
              <p className="mb-8 opacity-90">Join our network of verified exporters and start receiving inquiries today.</p>
              <button className="bg-white text-red-700 px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-all">
                Register as a Supplier
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
