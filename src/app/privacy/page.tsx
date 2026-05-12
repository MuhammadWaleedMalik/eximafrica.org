import PageHeader from "@/components/PageHeader";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="Privacy Policy" 
        subtitle="How we handle your data and protect your privacy."
      />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl text-gray-600 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Data Collection</h2>
            <p className="leading-relaxed">
              EximAfrica collects various types of information for several purposes to provide and improve our Service to you. This includes Personal Data (email, name, phone number) and Usage Data.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Use of Data</h2>
            <p className="leading-relaxed">
              We use the collected data for various purposes, including providing and maintaining our Service, notifying you about changes, and providing customer support.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Data Security</h2>
            <p className="leading-relaxed">
              The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
