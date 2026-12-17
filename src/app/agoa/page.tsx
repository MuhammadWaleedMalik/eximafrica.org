"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaPlus, FaMinus, FaFileAlt, FaCalendarAlt, FaNewspaper, FaDownload, FaVideo, FaPlay } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "black";
const ACCENT_COLOR = "#D32A2A";
const BG_LIGHT = "#f8f9fa";

// ============================================================================
// PAGE 1 & 2: Hero Images (Clickable)
// ============================================================================
const heroImages = [
  { id: 1, imageUrl: "/agoa-hero-1.jpg", alt: "AGOA - African Growth & Opportunity Act", link: "/" },
  { id: 2, imageUrl: "/agoa-hero-2.jpg", alt: "AGOA Trade Policy", link: "/" },
];

// ============================================================================
// FAQ DATA - 28 Questions
// ============================================================================
const faqs = [
  { q: "WHAT IS AGOA?", a: "Since its enactment in 2000, the African Growth and Opportunity Act (AGOA) has been at the core of U.S. economic policy and commercial engagement with Africa. To meet AGOA's rigorous eligibility requirements, countries must establish or make continual progress toward establishing a market-based economy, the rule of law, political pluralism, and the right to due process. Additionally, countries must eliminate barriers to U.S. trade and investment, enact policies to reduce poverty, combat corruption and protect human rights. By providing new market opportunities, AGOA has helped bolster economic growth, promoted economic and political reform, and improved U.S. economic relations in the region. 38 countries are eligible for AGOA benefits in 2020. In 2015, Congress passed legislation modernizing and extending the program to 2025." },
  { q: "WHICH COUNTRIES CAN EXPORT UNDER AGOA?", a: "Sub-Saharan African countries that meet the eligibility requirements set by the U.S. government can export under AGOA. Currently, 38 countries are eligible for AGOA benefits." },
  { q: "ARE YOU LOOKING FOR AGOA LEGISLATION DOCUMENTS?", a: "AGOA legislation documents can be found on the official U.S. Trade Representative website and through various trade policy resources." },
  { q: "DOES AN EXPORTER NEED TO REGISTER BEFORE EXPORTING UNDER AGOA?", a: "Yes, exporters need to register and comply with U.S. customs requirements and rules of origin documentation." },
  { q: "WHAT ARE THE LATEST AGOA UPDATES?", a: "The AGOA Extension Act of 2023 was introduced to extend AGOA through September 2045." },
  { q: "HOW CAN A COUNTRY QUALIFY TO BECOME AN AGOA BENEFICIARY COUNTRY?", a: "Countries must meet eligibility requirements including market-based economy, rule of law, political pluralism, right to due process, eliminate trade barriers, reduce poverty, combat corruption, and protect human rights." },
  { q: "HOW LONG DO AGOA BENEFITS LAST?", a: "AGOA benefits currently extend through 2025, with proposed legislation to extend through 2045." },
  { q: "WHAT BENEFITS DOES AGOA PROVIDE FOR TRADE?", a: "Duty-free access to U.S. market for over 1,800 products, plus additional GSP benefits." },
  { q: "WHAT PRODUCTS ARE COVERED BY AGOA?", a: "Over 1,800 products including agricultural goods, textiles, apparel, mining products, and manufactured goods." },
  { q: "HOW DO I ACCESS DUTY-FREE TREATMENTS FOR MY EXPORTS?", a: "Ensure compliance with rules of origin, obtain necessary certifications, and work with customs brokers." },
  { q: "HOW DOES AGOA BENEFIT U.S. FIRMS?", a: "Provides access to African markets, diversification of supply chains, and competitive sourcing opportunities." },
  { q: "WHY THE NEED FOR AN AGOA II BILL?", a: "To extend benefits beyond 2025 and enhance trade relations with sub-Saharan Africa." },
  { q: "WHAT SPECIFIC CHANGES DID THE AGOA II LEGISLATION MAKE TO THE ORIGINAL AGOA LAW?", a: "Extended the program, added new product categories, and strengthened eligibility requirements." },
  { q: "WHAT SPECIFIC CHANGES DID THE AGOA ACCELERATION ACT OF 2004 MAKE?", a: "Enhanced textile and apparel provisions and extended benefits to additional countries." },
  { q: "WHAT SPECIFIC CHANGES DID THE AFRICA INVESTMENT INCENTIVE ACT OF 2006 (AGOA IV) MAKE?", a: "Extended the program to 2015 and added third-country fabric provisions." },
  { q: "WHAT IS THE 'ABUNDANT SUPPLY' PROVISION?", a: "Allows duty-free treatment for apparel using fabric from countries with abundant supply." },
  { q: "WHAT BENEFITS ARE PROVIDED FOR BOTSWANA AND NAMIBIA?", a: "Special provisions for certain products including beef and meat exports." },
  { q: "WHAT CONDITIONS ARE PLACED ON PARTICIPATION BY AFRICAN COUNTRIES?", a: "Must meet eligibility criteria including market economy, rule of law, and anti-corruption measures." },
  { q: "DOES THE UNITED STATES HAVE THE RIGHT TO SET ELIGIBILITY CRITERIA?", a: "Yes, the U.S. Congress establishes beneficiary country eligibility criteria." },
  { q: "WHAT ARE THE PROVISIONS GOVERNING APPAREL IMPORTS?", a: "Special rules for apparel including third-country fabric provisions and knit-to-shape requirements." },
  { q: "WHICH COUNTRIES FALL UNDER THE PER CAPITA GNP CEILING FOR THE SPECIAL RULE?", a: "Lesser developed African countries with per capita GNP below certain thresholds." },
  { q: "WHEN DO THE APPAREL BENEFITS TAKE EFFECT?", a: "Benefits are active throughout the AGOA program period." },
  { q: "WHAT DOES THE TERM 'KNIT-TO-SHAPE' MEAN?", a: "Garments that are formed directly from yarn without cutting and sewing." },
  { q: "WHAT ARE THE ACT'S GSP PROVISIONS?", a: "GSP provides duty-free access for over 5,000 products." },
  { q: "HOW CAN AFRICAN COUNTRIES BECOME MORE FAMILIAR WITH AGOA BENEFITS?", a: "Through training programs, webinars, and technical assistance from USTDA and USAID." },
  { q: "WHAT BENEFITS ARE PROVIDED FOR BOTSWANA AND NAMIBIA UNDER AGOA?", a: "Special provisions for beef and meat products, plus standard AGOA benefits." },
  { q: "WHAT CONDITIONS ARE PLACED ON PARTICIPATION BY AFRICAN COUNTRIES?", a: "Must maintain eligibility standards including human rights and anti-corruption measures." },
  { q: "HOW CAN SMES IN AFRICA DRIVE AGOA UTILIZATION STRATEGIES?", a: "Through SME engagement, participation in webinars, and working with national AGOA utilization committees." },
];

// ============================================================================
// KEY BENEFITS (Clickable Cards)
// ============================================================================
const benefits = [
  { title: "Export Duty-Free to the United States", link: "/export-guide", icon: "📦" },
  { title: "Grow your market for African products", link: "/market-access", icon: "🌍" },
  { title: "Access funding & investment opportunities", link: "/funding", icon: "💰" },
  { title: "Grow your business through competitiveness", link: "/competitiveness", icon: "📈" },
];

// ============================================================================
// OPINION & ANALYSIS DOWNLOADS
// ============================================================================
const downloads = [
  { title: "Hope for Africa-US trade ties as bill seeks to extend AGOA by 20 years", date: "OCT '23", link: "/downloads/agoa-extension.pdf" },
  { title: "The emergence of SME in sub-Saharan Africa", date: "OCT '23", link: "/downloads/sme-africa.pdf" },
];

// ============================================================================
// WEBINAR Q&A VIDEOS
// ============================================================================
const webinars = [
  { title: "Developing AGOA & GSP utilisation strategies for African countries via SMEs participation", link: "/webinar-6", buttonText: "Watch Webinar 6 Q&A" },
  { title: "Pathways to the U.S Market for African Exports", link: "/webinar-2", buttonText: "Watch Webinar 2 Q&A" },
  { title: "Understanding the economic transformational potential AGOA & GSP for Africa", link: "/webinar-3", buttonText: "Watch Webinar 3 Q&A" },
];

// ============================================================================
// RESOURCES
// ============================================================================
const resources = [
  { title: "U.S. Strategy toward Sub-Saharan Africa", link: "/resources/us-strategy-africa", date: "August 2022" },
  { title: "FACTSHEET – U.S. STRATEGY TOWARD SUB-SAHARAN AFRICA", link: "/resources/us-strategy-factsheet", date: "August 2022" },
];

// ============================================================================
// IMPORTANT LINKS
// ============================================================================
const importantLinks = [
  "ATP Homepage", "Exporters and Suppliers", "Importers & Buyers", "Trade Finance Providers",
  "Logistics Solutions Providers", "ATP Product Categories", "Help & Contact Information",
  "Privacy Policy", "Terms & Conditions",
];

const agoaResources = [
  { name: "AGOA Tools", link: "/resources" },
  { name: "AGOA Events", link: "/events" },
  { name: "AGOA News & Updates", link: "/news" },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function AGOAPage() {
  const router = useRouter();
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqId(openFaqId === index ? null : index);
  };

  const handleClick = (link: string) => {
    router.push(link);
  };

  const handleLinkClick = (link: string) => {
    if (link === "ATP Homepage") router.push("/");
    else if (link === "Exporters and Suppliers") router.push("/suppliers");
    else if (link === "Importers & Buyers") router.push("/buyers");
    else if (link === "Trade Finance Providers") router.push("/finance");
    else if (link === "Logistics Solutions Providers") router.push("/logistics");
    else if (link === "ATP Product Categories") router.push("/products");
    else if (link === "Help & Contact Information") router.push("/contact");
    else if (link === "Privacy Policy") router.push("/privacy");
    else if (link === "Terms & Conditions") router.push("/terms");
    else router.push(link);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>
      
      {/* PAGES 1 & 2: Hero Images (Clickable) */}
      {heroImages.map((image) => (
        <div key={image.id} className="w-full cursor-pointer" onClick={() => handleClick(image.link)}>
          <img src={image.imageUrl} alt={image.alt} className="w-full h-auto" />
        </div>
      ))}

      {/* AGOA Introduction Section */}
      <section className="py-16" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>African Growth & Opportunity Act</h1>
          <p className="text-xl text-gray-600 mb-4">The trade policy that allows for African Exports into the U.S</p>
          <p className="text-gray-700 mb-6 leading-relaxed">
            The African Growth and Opportunity Act (AGOA) is an active policy that provides eligible sub-Saharan African countries with duty-free access to the United States' market for over 1,800 products, in addition to the more than 5,000 products that are eligible for duty-free access under the Generalized System of Preferences (GSP) program.
          </p>
          
          {/* Extension Act Box */}
          <div className="bg-gray-100 p-6 rounded-xl mt-6" style={{ borderLeft: `4px solid ${ACCENT_COLOR}` }}>
            <h2 className="text-2xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>African Growth & Opportunity Act (AGOA) Extension act of 2023.</h2>
            <p className="text-gray-700">WASHINGTON – Sen. John Kennedy (R-La.) today (27 Sept 2023) introduced the AGOA Extension Act of 2023, a bill that would extend the African Growth and Opportunity Act (AGOA) through September 2045. The AGOA has been key in helping the United States work with sub-Saharan Africa to facilitate trade, reduce poverty, promote democracy and counter China's growing influence in the region.</p>
          </div>
        </div>
      </section>

      {/* Benefits Cards Section (Row of 4) */}
      <section className="py-12" style={{ backgroundColor: BG_LIGHT }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <div key={idx} onClick={() => handleClick(benefit.link)} className="bg-white p-6 rounded-xl shadow-md text-center cursor-pointer hover:shadow-lg transition">
                <span className="text-4xl mb-3 block">{benefit.icon}</span>
                <p className="font-semibold" style={{ color: PRIMARY_COLOR }}>{benefit.title}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 mt-8 text-center">
            To meet AGOA's rigorous eligibility requirements, countries must establish or make continual progress toward establishing a market-based economy, the rule of law, political pluralism, and the right to due process. Additionally, countries must eliminate barriers to U.S. trade and investment, enact policies to reduce poverty, combat corruption and protect human rights.
          </p>
          <p className="text-gray-600 mt-4 text-center">
            By providing new market opportunities, AGOA has helped bolster economic growth, promoted economic and political reform, and improved U.S. economic relations in the region.
          </p>
          <p className="text-gray-600 mt-4 text-center font-semibold">38 countries are eligible for AGOA benefits in 2020. In 2015, Congress passed legislation modernizing and extending the program to 2025.</p>
        </div>
      </section>

      {/* FAQs Section - Accordion */}
      <section className="py-16" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>Frequently Asked Questions</h2>
          <p className="text-center text-gray-600 mb-10">Get a quick start from the Q&A's below</p>
          
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex justify-between items-center p-4 text-left font-semibold hover:bg-gray-100 transition"
                  style={{ color: PRIMARY_COLOR }}
                >
                  <span>{faq.q}</span>
                  {openFaqId === idx ? <FaMinus /> : <FaPlus />}
                </button>
                {openFaqId === idx && (
                  <div className="p-4 pt-0 text-gray-600 border-t border-gray-200 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opinion & Analysis Section */}
      <section className="py-16" style={{ backgroundColor: BG_LIGHT }}>
        <div className="px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8" style={{ color: PRIMARY_COLOR }}>Opinion & Analysis</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {downloads.map((download, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md">
                <p className="text-sm text-gray-500 mb-2">{download.date}</p>
                <h3 className="font-bold text-lg mb-3" style={{ color: PRIMARY_COLOR }}>{download.title}</h3>
                <button onClick={() => handleClick(download.link)} className="flex items-center gap-2" style={{ color: ACCENT_COLOR }}>
                  <FaDownload size={14} /> Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Webinar Q&A Section */}
      <section className="py-16" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8" style={{ color: PRIMARY_COLOR }}>Webinar Q&A</h2>
          <p className="text-gray-600 mb-6">Watch past AGOA Q&A sessions</p>
          
          <div className="space-y-4">
            {webinars.map((webinar, idx) => (
              <button key={idx} onClick={() => handleClick(webinar.link)} className="w-full text-left bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition flex justify-between items-center">
                <span className="font-medium" style={{ color: PRIMARY_COLOR }}>{webinar.title}</span>
                <FaPlay style={{ color: ACCENT_COLOR }} />
              </button>
            ))}
            <p className="text-sm text-gray-500 mt-2">NEW: AGOA Webinar 6 Q&A - For Q&A go to timestamp: 59:45</p>
          </div>
        </div>
      </section>

      {/* Strategy Documents Section */}
      <section className="py-16" style={{ backgroundColor: BG_LIGHT }}>
        <div className="px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>United States Strategy toward Sub-Saharan Africa</h2>
          <p className="text-gray-500 mb-6">AUGUST 2022</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resources.map((resource, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md">
                <p className="text-sm text-gray-500 mb-2">{resource.date}</p>
                <h3 className="font-bold text-lg mb-3" style={{ color: PRIMARY_COLOR }}>{resource.title}</h3>
                <button onClick={() => handleClick(resource.link)} className="flex items-center gap-2" style={{ color: ACCENT_COLOR }}>
                  <FaFileAlt size={14} /> Read More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Links & AGOA Resources Section */}
      <section className="py-16" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Important Links */}
            <div>
              <h2 className="text-2xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>Important Links</h2>
              <div className="grid grid-cols-1 gap-3">
                {importantLinks.map((link, idx) => (
                  <button key={idx} onClick={() => handleLinkClick(link)} className="text-gray-700 hover:underline text-left">
                    {link}
                  </button>
                ))}
              </div>
            </div>
            
            {/* AGOA Resources */}
            <div>
              <h2 className="text-2xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>AGOA Resources</h2>
              <div className="space-y-3 mb-6">
                {agoaResources.map((resource, idx) => (
                  <button key={idx} onClick={() => handleClick(resource.link)} className="block text-gray-700 hover:underline">
                    {resource.name}
                  </button>
                ))}
              </div>
              <p className="text-gray-600 mt-6">AGOA legislation assists the economies of sub-Saharan Africa and improves economic relations between the U.S and the region.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="px-8 max-w-7xl mx-auto text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Talk To Us</h2>
              <p className="font-semibold">African Trade Platform</p>
              <p>Johannesburg Offices<br />5 Kelpie St, Glen Austin AH, Midrand, 1685<br />South Africa</p>
              <p className="mt-4">Phone: 12345678</p>
            </div>
            <div className="text-right md:text-left">
              <p>&nbsp;</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center" style={{ backgroundColor: "#0d3b4f", color: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <p>© Copyright 2025 African Trade Platform – The HUB for African Trade. All Rights Reserved.</p>
          <p className="text-sm mt-2 opacity-75">Website Designed and Maintained by Digital Briefcase</p>
        </div>
      </footer>
      
    </div>
  );
}
