"use client";

import { useRouter } from "next/navigation";

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const BG_LIGHT = "#f8f9fa";

// ============================================================================
// ALL PRODUCT IMAGES - Each image is a separate page
// ============================================================================
const productImages = [
  { id: 1, imageUrl: "/p1.png", alt: "African Agricultural Products", link: "/product/1" },
  { id: 2, imageUrl: "/p2.png", alt: "African Mining Products", link: "/product/2" },
  { id: 3, imageUrl: "/p3.png", alt: "African Packaged Foods", link: "/product/3" },
  { id: 4, imageUrl: "/p4.png", alt: "African Energy Products", link: "/product/4" },
  
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function ProductsPage() {
  const router = useRouter();

  const handleImageClick = (link: string) => {
    router.push(link);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>
      
      {/* All Product Images - Each image is a separate page */}
      {productImages.map((product) => (
        <div
          key={product.id}
          className="w-full cursor-pointer"
          onClick={() => handleImageClick(product.link)}
        >
          <img
            src={product.imageUrl}
            alt={product.alt}
            className="w-full h-auto"
          />
        </div>
      ))}
      
    </div>
  );
}
