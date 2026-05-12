import PageHeader from "@/components/PageHeader";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader 
        title="Terms & Conditions" 
        subtitle="The legal framework for using the EximAfrica platform."
      />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl text-gray-600 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="leading-relaxed">
              By accessing and using this Service, you accept and agree to be bound by the terms and provision of this agreement.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. User Conduct</h2>
            <p className="leading-relaxed">
              You agree to use the Service only for purposes that are permitted by these Terms and any applicable law, regulation or generally accepted practices or guidelines in the relevant jurisdictions.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Termination</h2>
            <p className="leading-relaxed">
              We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
