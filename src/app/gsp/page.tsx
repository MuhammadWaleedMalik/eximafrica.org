"use client";

import { useRouter } from "next/navigation";
import { FaFileAlt, FaCalendarAlt, FaNewspaper } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#D32A2A";
const ACCENT_COLOR = "#D32A2A";
const BG_LIGHT = "#f8f9fa";

// ============================================================================
// PAGE 1 & 2: Hero Images (Clickable)
// ============================================================================
const heroImages = [
  { id: 1, imageUrl: "/gsp-hero-1.jpg", alt: "GSP - Generalized System of Preferences", link: "/" },
  { id: 2, imageUrl: "/gsp-hero-2.jpg", alt: "GSP Trade Benefits", link: "/" },
];

// ============================================================================
// GSP CONTENT DATA
// ============================================================================
const gspData = {
  heading: "Generalised System of Preferences (GSP)",
  description: "GSP is the largest and oldest U.S. trade preference program. Established by the Trade Act of 1974, GSP promotes economic development by eliminating duties on thousands of products when imported from one of 119 designated beneficiary countries and territories. The GSP Guidebook provides basic information on the program.",
  subheading: "GSP and African Trade",
};

// ============================================================================
// GSP CRITERIA LIST
// ============================================================================
const gspCriteria = [
  "A GSP beneficiary may not be a Communist country unless such country receives Normal Trade Relations (NTR) treatment, is a World Trade Organization (WTO) member and a member of the International Monetary Fund (IMF), and is not dominated or controlled by international communism;",
  "A GSP beneficiary may not be a party to an arrangement of countries nor participate in actions the effect of which are (a) to withhold supplies of vital commodity resources from international trade or to raise the price of such commodities to an unreasonable level and (b) to cause serious disruption of the world economy;",
  "A GSP beneficiary may not afford preferential treatment to products of a developed country that has, or is likely to have, a significant adverse effect on U.S. commerce;",
  "A beneficiary may not have nationalized, expropriated or otherwise seized property of U.S. citizens or corporations without providing, or taking steps to provide, prompt, adequate, and effective compensation, or submitting such issues to a mutually agreed forum for arbitration;",
  "A GSP beneficiary may not have failed to recognize or enforce arbitral awards in favour of U.S. citizens or corporations;",
  "A GSP beneficiary may not aid or abet, by granting sanctuary from prosecution, any individual or group that has committed an act of international terrorism;",
  "A GSP beneficiary must have taken or is taking steps to afford internationally recognized worker rights, including: 1) the right of association, 2) the right to organize and bargain collectively, 3) a prohibition on the use of any form of forced or compulsory labor, 4) a minimum age for the employment of children, and a prohibition on the worst forms of child labor, and 5) acceptable conditions of work with respect to minimum wages, hours of work and occupational safety;",
  "A GSP beneficiary must implement any commitments it makes to eliminate the worst forms of child labor.",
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
export default function GSPPage() {
  const router = useRouter();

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

      {/* GSP Introduction Section */}
      <section className="py-16" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{gspData.heading}</h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            {gspData.description}
          </p>
        </div>
      </section>

      {/* GSP and African Trade Section */}
      <section className="py-16" style={{ backgroundColor: BG_LIGHT }}>
        <div className="px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>{gspData.subheading}</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            19 USC 2462(b)(2) of the GSP statute sets forth the criteria that each country must satisfy before being designated a GSP beneficiary. These criteria are summarized below for informational purposes only. Please see the GSP statute for the complete text.
          </p>
          
          {/* GSP Criteria List */}
          <div className="space-y-4 mt-8">
            {gspCriteria.map((criteria, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm">
                <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: ACCENT_COLOR }}>
                  <span className="text-white text-xs font-bold">{idx + 1}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{criteria}</p>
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