import PageHeader from "@/components/PageHeader";

const newsItems = [
  { title: "AGOA Renewal: What Exporters Need to Know for 2026", date: "May 1, 2026", category: "Policy" },
  { title: "New Trade Route Opens Between Lagos and New York", date: "April 25, 2026", category: "Logistics" },
  { title: "Record Growth in African Agricultural Exports to Asia", date: "April 18, 2026", category: "Market Trends" },
];

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="Trade News & Insights" 
        subtitle="Stay updated with the latest trends and policies in African trade."
      />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-12">
            {newsItems.map((item, i) => (
              <article key={i} className="group cursor-pointer">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-full md:w-64 h-48 bg-gray-100 rounded-2xl shrink-0 overflow-hidden">
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400 font-bold uppercase tracking-widest text-xs group-hover:scale-110 transition-transform">Thumbnail</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-4 text-sm font-bold text-red-700 uppercase tracking-widest mb-3">
                      <span>{item.category}</span>
                      <span className="w-1 h-1 bg-gray-300 rounded-full" />
                      <span className="text-gray-400 font-normal">{item.date}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-red-700 transition-colors">{item.title}</h3>
                    <p className="text-gray-600 line-clamp-2">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
