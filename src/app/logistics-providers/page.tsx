import PageHeader from "@/components/PageHeader";
import { Truck, Ship, Package } from "lucide-react";

export default function LogisticsProvidersPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="Logistics Providers" 
        subtitle="Optimizing the flow of goods across African borders."
      />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <h2 className="text-3xl font-bold mb-12">Seamless Integration for Logistics Partners</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Truck, title: "Road Freight", desc: "Connect with shippers looking for cross-border land transport solutions." },
              { icon: Ship, title: "Sea & Air", desc: "List your international shipping routes and air freight services." },
              { icon: Package, title: "Warehousing", desc: "Offer storage and fulfillment services to a growing network of traders." }
            ].map((item, i) => (
              <div key={i} className="p-8 border border-gray-100 rounded-3xl hover:shadow-xl transition-all group">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-red-700 transition-colors">
                  <item.icon className="w-8 h-8 text-red-700 group-hover:text-white" />
                </div>
                <h3 className="font-bold text-xl mb-4">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-20 p-12 bg-gray-50 rounded-3xl inline-block w-full">
            <h3 className="text-2xl font-bold mb-4">Partner with EximAfrica</h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">Are you a logistics provider looking to expand your digital footprint and reach more customers in the African trade space?</p>
            <button className="bg-red-700 text-white px-12 py-4 rounded-lg font-bold hover:bg-red-800 transition-colors shadow-lg shadow-red-200">
              Become a Partner
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
