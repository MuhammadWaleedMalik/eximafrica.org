import PageHeader from "@/components/PageHeader";
import { Settings, Toolbox as Tool, FileText } from "lucide-react";

export default function AgoaToolsPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="AGOA Tools" 
        subtitle="Practical resources to help you utilize AGOA benefits effectively."
      />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: FileText, title: "Eligibility Checker", desc: "Check if your products qualify for duty-free entry under AGOA." },
              { icon: Tool, title: "Compliance Guide", desc: "Step-by-step documentation requirements for US customs." },
              { icon: Settings, title: "Market Finder", desc: "Identify specific US states with high demand for your products." }
            ].map((item, i) => (
              <div key={i} className="p-8 bg-gray-50 rounded-2xl border border-transparent hover:border-red-200 transition-all">
                <item.icon className="w-10 h-10 text-red-700 mb-4" />
                <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
