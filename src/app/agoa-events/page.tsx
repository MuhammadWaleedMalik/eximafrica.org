import PageHeader from "@/components/PageHeader";

export default function AgoaEventsPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="AGOA Events" 
        subtitle="Webinars, workshops, and summits focused on the AGOA program."
      />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-8">
            {[
              { title: "AGOA Utilization Strategy Workshop", date: "June 22, 2026", type: "Webinar" },
              { title: "Annual AGOA Forum 2026", date: "November 10-12, 2026", type: "Summit" },
            ].map((event, i) => (
              <div key={i} className="flex flex-col md:flex-row justify-between items-start md:items-center p-8 bg-gray-50 rounded-2xl">
                <div>
                  <div className="text-red-700 font-bold text-xs uppercase tracking-widest mb-1">{event.type}</div>
                  <h3 className="text-xl font-bold">{event.title}</h3>
                  <p className="text-gray-500">{event.date}</p>
                </div>
                <button className="mt-4 md:mt-0 bg-gray-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700 transition-colors">
                  Register
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
