import PageHeader from "@/components/PageHeader";

const events = [
  { title: "African Trade Summit 2026", location: "Midrand, South Africa", date: "June 15-17, 2026" },
  { title: "Export Excellence Workshop", location: "Virtual Event", date: "July 05, 2026" },
  { title: "US-Africa Business Forum", location: "Washington D.C., USA", date: "August 20, 2026" },
];

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="Upcoming Events" 
        subtitle="Join us for summits, webinars, and networking events across the globe."
      />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, i) => (
              <div key={i} className="border border-gray-100 rounded-3xl p-8 hover:bg-gray-50 transition-colors group">
                <div className="text-sm font-bold text-red-700 uppercase tracking-widest mb-4">{event.date}</div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-red-700 transition-colors">{event.title}</h3>
                <p className="text-gray-500 mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-red-700 rounded-full" /> {event.location}
                </p>
                <button className="text-sm font-bold border-b-2 border-red-700 pb-1 hover:text-red-700 transition-colors">
                  View Event Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
