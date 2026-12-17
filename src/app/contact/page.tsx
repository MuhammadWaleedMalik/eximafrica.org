"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";

// ============================================================================
// PAGE 1 & 2: Hero Images (Clickable)
// ============================================================================
const heroImages = [
  { id: 1, imageUrl: "/contact-hero-1.jpg", alt: "Contact - African Trade Platform", link: "/" },
  { id: 2, imageUrl: "/contact-hero-2.jpg", alt: "Get in Touch", link: "/" },
];

// ============================================================================
// COUNTRY LIST
// ============================================================================
const countries = [
  "Afghanistan", "Albania", "Algeria", "Angola", "Argentina", "Armenia", "Australia", "Austria",
  "Bahrain", "Bangladesh", "Belarus", "Belgium", "Benin", "Bhutan", "Bolivia", "Botswana",
  "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Canada",
  "Cape Verde", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros",
  "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti",
  "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea",
  "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia",
  "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau",
  "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq",
  "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan",
  "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia",
  "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia",
  "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico",
  "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique",
  "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger",
  "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Panama",
  "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar",
  "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines",
  "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles",
  "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa",
  "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland",
  "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga",
  "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates",
  "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela",
  "Vietnam", "Yemen", "Zambia", "Zimbabwe"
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
export default function ContactPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    telephone: "",
    email: "",
    country: "",
    subject: "",
    userType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Contact form submitted:", formData);
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({
      firstName: "", lastName: "", telephone: "", email: "", country: "",
      subject: "", userType: "", message: "",
    });
    setTimeout(() => setIsSuccess(false), 3000);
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

  const handleHeroClick = (link: string) => {
    router.push(link);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>
      
      {/* PAGES 1 & 2: Hero Images (Clickable) */}
      {heroImages.map((image) => (
        <div key={image.id} className="w-full cursor-pointer" onClick={() => handleHeroClick(image.link)}>
          <img src={image.imageUrl} alt={image.alt} className="w-full h-auto" />
        </div>
      ))}

      {/* Main Contact Section */}
      <section className="py-16" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4" style={{ color: PRIMARY_COLOR }}>Stay in touch</h1>
          <div className="w-20 h-1 mx-auto mb-12 rounded-full" style={{ backgroundColor: ACCENT_COLOR }}></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Side - Contact Form */}
            <div>
              {isSuccess && (
                <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg text-center">
                  Thank you! Your message has been sent. We'll get back to you soon.
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name Fields - First and Last */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]"
                    />
                  </div>
                  <div className="flex items-end">
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]"
                    />
                  </div>
                </div>

                {/* Telephone Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Telephone Number</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]"
                  />
                </div>

                {/* Country Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Which country do you operate in? *</label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]"
                  >
                    <option value="">Select your country</option>
                    {countries.map((country, idx) => (
                      <option key={idx} value={country}>{country}</option>
                    ))}
                  </select>
                </div>

                {/* Subject / ATP Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your subject or ATP status - Choose 1</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]"
                  >
                    <option value="">Select an option</option>
                    <option value="I want to join ATP">I want to join ATP</option>
                  </select>
                </div>

                {/* User Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">I am a (select appropriate)</label>
                  <select
                    name="userType"
                    value={formData.userType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]"
                  >
                    <option value="">Select your role</option>
                    <option value="Seller / Supplier / Exporter">Seller / Supplier / Exporter</option>
                    <option value="Buyer / Importer / Aggregator">Buyer / Importer / Aggregator</option>
                    <option value="General Trader of Bulk Goods">General Trader of Bulk Goods</option>
                    <option value="Financier / Investor">Financier / Investor</option>
                    <option value="Logistics Supplier / Freight Forwarder">Logistics Supplier / Freight Forwarder</option>
                  </select>
                </div>

                {/* Comment or Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Comment or Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a] resize-none"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                  style={{ backgroundColor: ACCENT_COLOR }}
                >
                  {isSubmitting ? "Submitting..." : "Submit My Form"}
                </button>
              </form>
            </div>

            {/* Right Side - Contact Information */}
            <div>
              {/* Address Card */}
              <div className="bg-gray-50 p-6 rounded-xl mb-6">
                <h2 className="text-xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>Address</h2>
                <p className="text-gray-700">5 Kelpie, Glen Austin AH</p>
                <p className="text-gray-700">Midrand, Johannesburg 1685</p>
                <p className="text-gray-700">Republic of South Africa</p>
              </div>

              {/* Phone Card */}
              <div className="bg-gray-50 p-6 rounded-xl mb-6">
                <h2 className="text-xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>Phone</h2>
                <p className="text-gray-700">12345678</p>
              </div>

              {/* Email Card */}
              <div className="bg-gray-50 p-6 rounded-xl mb-6">
                <h2 className="text-xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>Email</h2>
                <p className="text-gray-700">info [at] africantradeplatform.com</p>
              </div>

              {/* Important Links */}
              <div className="bg-gray-50 p-6 rounded-xl">
                <h2 className="text-xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>Important Links</h2>
                <div className="space-y-2">
                  {importantLinks.map((link, idx) => (
                    <button key={idx} onClick={() => handleLinkClick(link)} className="block text-gray-700 hover:underline text-sm">
                      &gt; {link}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AGOA Resources & Contact Section */}
      <section className="py-16" style={{ backgroundColor: BG_LIGHT }}>
        <div className="px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* AGOA Resources */}
            <div>
              <h2 className="text-2xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>AGOA Resources</h2>
              <div className="space-y-2 mb-6">
                {agoaResources.map((resource, idx) => (
                  <button key={idx} onClick={() => router.push(resource.link)} className="block text-gray-700 hover:underline">
                    &gt; {resource.name}
                  </button>
                ))}
              </div>
              <p className="text-gray-600">AGOA legislation assists the economies of sub-Saharan Africa and improves economic relations between the U.S and the region.</p>
            </div>
            
            {/* Talk To Us */}
            <div>
              <h2 className="text-2xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>Talk To Us</h2>
              <p className="font-semibold text-gray-800">African Trade Platform</p>
              <p className="text-gray-600">Johannesburg Offices<br />5 Kelpie St, Glen Austin AH, Midrand, 1685<br />South Africa</p>
              <p className="text-gray-600 mt-4">Phone: 12345678</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center" style={{ backgroundColor: PRIMARY_COLOR, color: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <p>© Copyright 2025 African Trade Platform – The HUB for African Trade. All Rights Reserved.</p>
          <p className="text-sm mt-2 opacity-75">Website Designed and Maintained by Digital Briefcase</p>
        </div>
      </footer>
      
    </div>
  );
}