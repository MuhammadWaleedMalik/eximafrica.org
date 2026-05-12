import PageHeader from "@/components/PageHeader";

export default function AgoaNewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="AGOA News & Updates" 
        subtitle="The latest legislative changes and trade updates regarding AGOA."
      />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-12">
            {[
              { title: "New Product Categories Added to AGOA List", date: "May 03, 2026" },
              { title: "US Congress Debates AGOA Extension to 2045", date: "April 28, 2026" },
              { title: "Success Story: Ethiopian Textile Firm Expands in US Market", date: "April 15, 2026" },
            ].map((news, i) => (
              <div key={i} className="border-b border-gray-100 pb-8 last:border-0">
                <p className="text-gray-400 text-sm mb-2">{news.date}</p>
                <h3 className="text-2xl font-bold hover:text-red-700 cursor-pointer transition-colors mb-4">{news.title}</h3>
                <p className="text-gray-600">
                  Detailed analysis and reporting on how these changes affect African exporters and US-Africa trade relations.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
