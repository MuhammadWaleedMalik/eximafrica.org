"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaPlus, FaMinus, FaFileAlt, FaCalendarAlt, FaNewspaper, FaLink, FaPhone, FaEnvelope } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";

// ============================================================================
// PAGE 1: Hero Image
// ============================================================================
const heroImage = { imageUrl: "/5.png", alt: "Benefits - African Trade Platform" };

// ============================================================================
// PAGE 2: Sell & Export Section (Image Left, FAQ Right)
// ============================================================================
const sellExportData = {
  imageUrl: "/5.png",
  heading: "Sell & export african goods",
  description: "Sell your products to buyers on the African Trade Platform. Registration is totally free of charge. Simply register, verify and sell.",
  subDescription: "We have buyers from all over Africa, the United States and the world looking to buy goods on our platform today. Our buyers are verified and qualified before they contact you with their offers.",
  ctaText: "START YOUR REGISTRATION",
  ctaLink: "/register",
  additionalText: "We help you with listing your products and optimising the key information that buyers want to see. Every time a product is listed, we notify our buyers already waiting on new listings.\n\nFurthermore, ATP will link you with crucial service providers should your deal require logistics, trade finance or other trade services solutions.",
  signupText: "SIGNUP / LOG IN",
  signupLink: "/login",
};

// ============================================================================
// FAQ DATA - Accordion
// ============================================================================
const faqs = [
  { q: "Who is a supplier", a: "A supplier is defined as any company or individual who owns the goods or products that they are selling." },
  { q: "Does my location affect my ability to sell my goods?", a: "No, you can sell your goods from anywhere in Africa. ATP connects buyers globally with sellers across the continent." },
  { q: "Which products can I sell on ATP?", a: "You can sell Agriculture products, Mining products, Packaged Foods, Energy products, Textiles, and many more bulk commodities." },
  { q: "Is there a minimum volume I can sell?", a: "There is no strict minimum volume, but most buyers prefer bulk quantities. You can list any volume you have available." },
  { q: "Am I guaranteed to find buyers or finance?", a: "While we cannot guarantee specific buyers, we actively promote your listings to our verified buyer network and connect you with trade finance partners." },
  { q: "What happens if my price is too high?", a: "Buyers can make offers below your listed price. You have the option to accept, counter, or decline any offer." },
  { q: "How and when do I get paid for selling my goods on ATP?", a: "Payment terms are negotiated between buyer and seller. We facilitate secure payment through various methods including letters of credit, escrow, and trade finance." },
  { q: "What currency should I use to quote?", a: "You can quote in USD, EUR, GBP, or your local currency. Most international trades use USD." },
  { q: "How do I apply for finance if the trade terms are 30, 60, 90, 120 or 180 days?", a: "Contact our trade finance partners through the platform. They offer various financing solutions based on your trade terms." },
  { q: "What happens if my company is not ready - in terms of compliance?", a: "We provide guidance and connect you with compliance consultants to help you meet international trade standards." },
];

// ============================================================================
// CATEGORY IMAGES (Clickable)
// ============================================================================
const categoryImages = [
  { id: 1, imageUrl: "https://africantradeplatform.com/wp-content/uploads/2022/10/Buy_Agriculture_Exports_from_Africa.jpg", alt: "Agriculture Exports", link: "/products?category=agriculture" },
  { id: 2, imageUrl: "https://africantradeplatform.com/wp-content/uploads/2022/10/Packaged_Food_Stuffs_Africa.jpg", alt: "Mining Products", link: "/products?category=mining" },
  { id: 3, imageUrl: "https://africantradeplatform.com/wp-content/uploads/2022/10/Energy_products_africa_2.jpg", alt: "Packaged Foods", link: "/products?category=foods" },
  { id: 4, imageUrl: "https://africantradeplatform.com/wp-content/uploads/2022/10/African_Mining_Products-1.jpg", alt: "Energy Products", link: "/products?category=energy" },
];

// ============================================================================
// AGOA TOOLS & RESOURCES
// ============================================================================
const agoaTools = [
  { name: "ACCESS RESOURCES", link: "/resources", icon: FaFileAlt },
  { name: "SEE CALENDAR", link: "/events", icon: FaCalendarAlt },
  { name: "AGOA News & Updates", link: "/news", icon: FaNewspaper },
];

const importantLinks = [
  "ATP Homepage", "Exporters and Suppliers", "Importers & Buyers", "Trade Finance Providers",
  "Logistics Solutions Providers", "ATP Product Categories", "Help & Contact Information",
  "Privacy Policy", "Terms & Conditions",
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function BenefitsPage() {
  const router = useRouter();
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqId(openFaqId === index ? null : index);
  };

  const handleImageClick = (link: string) => {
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

      {/* PAGE 1: Hero Image (Clickable) */}
      <div className="w-full cursor-pointer" onClick={() => handleImageClick("/")}>
        <img src={heroImage.imageUrl} alt={heroImage.alt} className="w-full h-auto" />
      </div>

      {/* PAGE 2: Sell & Export Section (Image Left, FAQ Right) */}
      <section className="py-16" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Left Side - Image and Text */}
            <div>
              <img src={sellExportData.imageUrl} alt="Sell & Export" className="w-full rounded-2xl shadow-lg mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{sellExportData.heading}</h2>
              <p className="text-gray-700 mb-4">{sellExportData.description}</p>
              <p className="text-gray-600 mb-4">{sellExportData.subDescription}</p>
              <button onClick={() => handleImageClick(sellExportData.ctaLink)} className="px-6 py-3 rounded-lg font-semibold text-white mb-6" style={{ backgroundColor: ACCENT_COLOR }}>
                {sellExportData.ctaText} →
              </button>
              <p className="text-gray-600 whitespace-pre-line mb-4">{sellExportData.additionalText}</p>
              <button onClick={() => handleImageClick(sellExportData.signupLink)} className="font-semibold text-lg" style={{ color: PRIMARY_COLOR }}>
                {sellExportData.signupText} →
              </button>
            </div>

            {/* Right Side - FAQ Accordions */}
            <div>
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
                      <div className="p-4 pt-0 text-gray-600 border-t border-gray-200">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Images - 4 Clickable Images */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        {categoryImages.map((image) => (
          <div key={image.id} className="w-full cursor-pointer" onClick={() => handleImageClick(image.link)}>
            <img src={image.imageUrl} alt={image.alt} className="w-full h-auto" />
          </div>
        ))}
      </div>

      {/* AGOA Tools & Resources Section */}
      <section className="py-16" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* AGOA Tools */}
            <div className="text-white">
              <h2 className="text-2xl font-bold mb-4">AGOA Tools</h2>
              {agoaTools.slice(0, 2).map((tool, idx) => {
                const Icon = tool.icon;
                return (
                  <button key={idx} onClick={() => handleImageClick(tool.link)} className="flex items-center gap-3 mb-3 hover:opacity-80 transition">
                    <Icon size={20} /> {tool.name}
                  </button>
                );
              })}
            </div>
            {/* AGOA Events */}
            <div className="text-white">
              <h2 className="text-2xl font-bold mb-4">AGOA Events</h2>
              <button onClick={() => handleImageClick("/events")} className="flex items-center gap-3 hover:opacity-80 transition">
                <FaCalendarAlt size={20} /> SEE CALENDAR
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Important Links Section */}
      <section className="py-16" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: PRIMARY_COLOR }}>Important Links</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {importantLinks.map((link, idx) => (
              <button key={idx} onClick={() => handleLinkClick(link)} className="text-gray-700 hover:underline text-left">
                {link}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* AGOA Resources & Contact Section */}
      <section className="py-16" style={{ backgroundColor: BG_LIGHT }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left Side - AGOA Resources */}
            <div>
              <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>AGOA Resources</h2>
              <button onClick={() => handleImageClick("/resources")} className="flex items-center gap-3 mb-3 text-gray-700 hover:text-[#1a5f7a]">📄 AGOA Tools</button>
              <button onClick={() => handleImageClick("/events")} className="flex items-center gap-3 mb-3 text-gray-700 hover:text-[#1a5f7a]">📅 AGOA Events</button>
              <button onClick={() => handleImageClick("/news")} className="flex items-center gap-3 mb-3 text-gray-700 hover:text-[#1a5f7a]">📰 AGOA News & Updates</button>
              <p className="text-gray-600 mt-6">AGOA legislation assists the economies of sub-Saharan Africa and improves economic relations between the U.S and the region.</p>
            </div>

            {/* Right Side - Contact Information */}
            <div>
              <h2 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>Talk To Us</h2>
              <p className="font-semibold text-gray-800">African Trade Platform</p>
              <p className="text-gray-600">Johannesburg Offices<br />5 Kelpie St, Glen Austin AH, Midrand, 1685<br />South Africa</p>
              <p className="text-gray-600 mt-4">📞 Phone: 12345678</p>
              <p className="text-gray-600">✉️ Email: contact@eximafrica.invalid</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="py-8 text-center" style={{ backgroundColor: PRIMARY_COLOR, color: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <p>© Copyright 2025 African Trade Platform – The HUB for African Trade. All Rights Reserved.</p>
          <p className="text-sm mt-2 opacity-75">Website Designed and Maintained by Digital Briefcase</p>
        </div>
      </footer>

    </div>
  );
}