"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaTimes, FaCheck, FaPlay } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PRIMARY_COLOR = "black";
const ACCENT_COLOR = "#BD0000";
const BG_LIGHT = "#f8f9fa";

// ============================================================================
// POPUP MODAL COMPONENT (for signup/demo)
// ============================================================================
function SignupModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Signup:", formData);
    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
      setFormData({ name: "", email: "", company: "", phone: "" });
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/60" onClick={onClose}></div>
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full">
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
            <h2 className="text-xl font-bold" style={{ color: PRIMARY_COLOR }}>Sign Up / Request Access</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FaTimes size={24} /></button>
          </div>
          <div className="p-6">
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaCheck size={32} className="text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Success!</h3>
                <p className="text-gray-600">We'll contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="name" placeholder="Full Name *" required onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]" />
                <input type="email" name="email" placeholder="Email *" required onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]" />
                <input type="text" name="company" placeholder="Company" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]" />
                <input type="tel" name="phone" placeholder="Phone" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a5f7a]" />
                <button type="submit" disabled={isSubmitting} className="w-full py-3 rounded-lg font-semibold text-white" style={{ backgroundColor: PRIMARY_COLOR }}>{isSubmitting ? "Submitting..." : "Submit"}</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 1: Hero Image (Click to Signup)
// ============================================================================
const heroImage = { imageUrl: "/1.png", alt: "African Trade Platform" };

// ============================================================================
// PAGE 2: Benefits & Product Cards
// ============================================================================
const benefits = [
  { title: "NEW PRODUCTS ARE UPLOADED DAILY" },
  { title: "LISTINGS FROM BUYERS LOOKING FOR PRODUCTS" },
  { title: "ENGAGE DIRECTLY ON OUR IN APP SOCIAL NETWORK" },
  { title: "GET STARTED / ACCESS ATP" },
];

const products = [
  { img: 'https://africantradeplatform.com/wp-content/uploads/2023/11/Rice-on-African-Trade-Platform.png', name: "Marula Seed Oil", price: "US$31 / 100kg", quantity: "1,200kg", minOrder: "100kg", country: "South Africa", city: "Limpopo" },
  { img: "https://africantradeplatform.com/wp-content/uploads/2023/11/Rice-on-African-Trade-Platform.png", name: "Rice", price: "US$2,735 / tonne", quantity: "20 tonnes", minOrder: "1 tonne", country: "Mozambique", city: "Quelimane" },
  { img: "https://africantradeplatform.com/wp-content/uploads/2023/11/browBulk-brown-sugar.png", name: "Brown Sugar", price: "US$696 / tonne", quantity: "135,460 tonnes", minOrder: "34 tonnes", country: "South Africa", city: "Midrand, Johannesburg" },
  { img:"https://africantradeplatform.com/wp-content/uploads/2023/11/Brown-leather-Bags-on-African-trade-Platform.png" , name: "Bulk Leather Bags", price: "US$20 / bag", quantity: "+150 bags", minOrder: "10 units", country: "Botswana", city: "Maun" },
];

// ============================================================================
// PAGE 3: Platform Features
// ============================================================================
const platformData = {
  heading: "Our industry leading platform just got better!",
  subheading: "Join the ever growing sellers and buyers trading in bulk commodities in Africa and the world.",
  buyersText: "Buy bulk products from verified suppliers from Africa and the U.S. spanning Agriculture, Mining, Textiles and Packaged Goods.",
  sellersText: "List your products for free and get qualified bids from a growing global pool of bulk verified commodity buyers.",
  imageUrl: "https://africantradeplatform.com/wp-content/uploads/2024/05/Mobile-App-Live-1080-x-1080-px-2048x2048.png",
};

// ============================================================================
// PAGE 4: Clickable Image to Products
// ============================================================================
const page4Image = { imageUrl: "/2.png", alt: "View Products", link: "/products" };

// ============================================================================
// PAGE 5: YouTube Video Cards
// ============================================================================
const videos = [
  { title: "AGOA Webinar No.6 – Developing AGOA & GSP utilisation strategies for African countries through SMEs participation", date: "16 August 2023", presenter: "Dr. Andres Saldias", videoId: "https://www.youtube.com/watch?v=Uo683wPc9qk" },
  { title: "Roles of SMEs in AGOA & GSP National Utilization Strategy formulation", date: "15 August 2023", presenter: "Expert Panel", videoId: "dQw4w9WgXcQ" },
  { title: "Step by step to reach U.S. buyers and U.S. market access requirements for AGOA textile and apparel exporters", date: "14 August 2023", presenter: "Industry Specialist", videoId: "dQw4w9WgXcQ" },
];

// ============================================================================
// PAGE 6: FAQs
// ============================================================================
const faqs = [
  { q: "What are the challenges of AGOA?", a: "The African Growth and Opportunity Act (AGOA) has successfully supported for the sub-Saharan countries to achieve trade-led economic development on one hand, it has been criticised for the limited method for selecting beneficiaries and its legal instability" },
  { q: "What products does AGOA cover?", a: "Chapter 08 covers 'edible fruit and nuts, peel of citrus/melons. Heading 0804 covers dates, figs, pineapples, avocadoes etc. Sub-Heading 0804.30 covers pineapples. The 8-digit sub-division 0804.30. Section II represents vegetable products (and comprises Chapters 6 – 14)" },
  { q: "Will AGOA be extended?", a: "The US government have a motion an indication that the Biden administration may extend AGOA by 20 years, it is likely that the upcoming AGOA summit in South Africa will host discussion towards that and likely to announce the way forward." },
];

// ============================================================================
// PAGE 7: Clickable Image to Products
// ============================================================================
const page7Image = { imageUrl: "/3.png", alt: "Shop Now", link: "/products" };

// ============================================================================
// PAGE 8: Blog Posts
// ============================================================================
const blogPosts = [
  { title: "Understanding AGOA Benefits for African Exporters", description: "Learn how African countries can leverage AGOA to boost exports to the US market.", imageUrl: "https://africantradeplatform.com/wp-content/uploads/2023/10/agoa-tanzania.jpg", date: "May 15, 2026" },

  { title: "Top 10 Agricultural Commodities Trading in Africa", description: "Discover the most traded agricultural products across African markets.", imageUrl: "https://africantradeplatform.com/wp-content/uploads/2023/10/agoa-engineering-news-539x303.jpg", date: "May 10, 2026" },

  { title: "How to Verify Bulk Commodity Suppliers", description: "Essential tips for ensuring supplier legitimacy in bulk commodity trading.", imageUrl: "https://africantradeplatform.com/wp-content/uploads/2023/10/agoa-forum-johannesburg-539x303.jpg", date: "May 5, 2026" },

  { title: "US-Africa Trade Relations: 2026 Outlook", description: "Analysis of current trade policies and future opportunities.", imageUrl: "/https://africantradeplatform.com/wp-content/uploads/2023/10/agoa-extention-bill-539x303.jpg", date: "April 28, 2026" },

  { title: "Financing Options for Bulk Commodity Traders", description: "Explore funding solutions for small and medium commodity traders.", imageUrl: "https://africantradeplatform.com/wp-content/uploads/2023/10/g20.jpeg", date: "April 22, 2026" },

  { title: "Logistics Challenges in African Cross-Border Trade", description: "Solutions for navigating transportation and customs in Africa.", imageUrl: "https://africantradeplatform.com/wp-content/uploads/2023/10/s.africa-u.s.-forum-in-november-pexels-photo-906982-539x303.jpeg", date: "April 15, 2026" },
];

// ============================================================================
// PAGE 9: Last Clickable Image
// ============================================================================
const lastImage = { imageUrl: "/4.png", alt: "Join ATP Today", link: "/register" };

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();

  const handleImageClick = (link: string) => {
    if (link === "signup") {
      setIsModalOpen(true);
    } else {
      router.push(link);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>

      {/* PAGE 1: Hero Image (Click to Signup) */}
      <div className="w-full cursor-pointer" onClick={() => handleImageClick("signup")}>
        <img src={heroImage.imageUrl} alt={heroImage.alt} className="w-full h-auto" />
      </div>

      {/* PAGE 2: Benefits Heading + Product Cards */}
      
      <section className="py-16" style={{ backgroundColor: "#303030" }}>
  <div className="px-8 max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row gap-12">

      {/* Left Side - Benefits */}
      <div className="md:w-1/3">
        <div className="space-y-6">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="p-4 rounded-lg">
              <p
                className="font-semibold border-b-4 w-2/3 text-lg"
                style={{ color: "white", borderColor: "#e5e7eb" }}
              >
                {benefit.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side - Product Cards */}
      <div className="md:w-2/3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {products.map((product, idx) => (
            <div key={idx} className="bg-white rounded-xl p-4 shadow-md flex flex-col justify-between">

              {/* Image */}
              <div className="w-full h-40 flex items-center justify-center mb-3">
                <img
                  src={product.img}
                  alt={product.name}
                  className="max-h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src = "/images/fallback.png"; // make sure this exists in public folder
                  }}
                />
              </div>

              {/* Content */}
              <div>
                <h3
                  className="font-bold text-md mb-2"
                  style={{ color: PRIMARY_COLOR }}
                >
                  {product.name}
                </h3>

                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Price:</span> {product.price}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Quantity:</span> {product.quantity}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Min Order:</span> {product.minOrder}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Country:</span> {product.country}
                </p>
                <p className="text-sm text-gray-700 mb-3">
                  <span className="font-semibold">City:</span> {product.city}
                </p>
              </div>

              {/* Button */}
              <button
                className="w-full py-2 rounded-lg text-white text-sm font-semibold mt-auto"
                style={{ backgroundColor: ACCENT_COLOR }}
              >
                SEE / BUY PRODUCT
              </button>

            </div>
          ))}

        </div>
      </div>

    </div>
  </div>
</section>

      {/* PAGE 3: Platform Features (Image Left, Text Right) */}
      <section className="py-16" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <img src={platformData.imageUrl} alt="Platform Features" className="w-full rounded-2xl shadow-lg" />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{platformData.heading}</h2>
            <p className="text-gray-600 mb-6">{platformData.subheading}</p>
            <div className="space-y-4">
              <div className="p-4 rounded-lg" style={{ backgroundColor: BG_LIGHT }}>
                <p className="font-semibold text-lg" style={{ color: PRIMARY_COLOR }}>FOR BUYERS</p>
                <p className="text-gray-600">{platformData.buyersText}</p>
              </div>
              <div className="p-4 rounded-lg" style={{ backgroundColor: BG_LIGHT }}>
                <p className="font-semibold text-lg" style={{ color: PRIMARY_COLOR }}>FOR SELLERS</p>
                <p className="text-gray-600">{platformData.sellersText}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAGE 4: Clickable Image to Products */}
      <div className="w-full cursor-pointer" onClick={() => handleImageClick("/products")}>
        <img src={page4Image.imageUrl} alt={page4Image.alt} className="w-full h-auto" />
      </div>



      {/* PAGE 6: FAQs Section */}
      <section className="py-16" style={{ backgroundColor: "white" }}>
        <div className="px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ color: PRIMARY_COLOR }}>Some quick FAQ's about AGOA, The U.S.-Africa Trade Policy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-6  " style={{ backgroundColor: BG_LIGHT }}>
                <h3 className="text-xl font-bold mb-3" style={{ color: ACCENT_COLOR }}>{faq.q}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE 7: Clickable Image to Products */}
      <div className="w-full cursor-pointer" onClick={() => handleImageClick("/products")}>
        <img src={page7Image.imageUrl} alt={page7Image.alt} className="w-full h-auto" />
      </div>

      {/* PAGE 8: Blog Section */}
      <section className="py-16" style={{ backgroundColor: '#9B0002' }}>
        <div className="px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ color: PRIMARY_COLOR }}>Latest News & Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-md cursor-pointer" onClick={() => handleImageClick("/blog")}>
                <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
                <div className="p-5">
                  <p className="text-sm text-gray-400 mb-2">{post.date}</p>
                  <h3 className="font-bold text-lg mb-2 line-clamp-2" style={{ color: PRIMARY_COLOR }}>{post.title}</h3>
                  <p className="text-gray-600 line-clamp-3">{post.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE 9: Last Clickable Image */}
      <div className="w-full cursor-pointer" onClick={() => handleImageClick("/register")}>
        <img src={lastImage.imageUrl} alt={lastImage.alt} className="w-full h-auto" />
      </div>

      {/* Signup Modal */}
      <SignupModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <style jsx>{`
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </div>
  );
}
