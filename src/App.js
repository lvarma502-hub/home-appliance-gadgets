import React from "react";

export default function HomeApplianceGadget() {
  const products = [
    { id: 1, name: "Smart Kitchen Chopper", price: "₹499", link: "#", image: "https://via.placeholder.com/300x200.png?text=Smart+Kitchen+Chopper" },
    { id: 2, name: "Electric Milk Frother", price: "₹799", link: "#", image: "https://via.placeholder.com/300x200.png?text=Electric+Milk+Frother" },
    { id: 3, name: "Portable Blender", price: "₹1,299", link: "#", image: "https://via.placeholder.com/300x200.png?text=Portable+Blender" },
    { id: 4, name: "Mini Vacuum Cleaner", price: "₹999", link: "#", image: "https://via.placeholder.com/300x200.png?text=Mini+Vacuum+Cleaner" },
    { id: 5, name: "LED Desk Lamp", price: "₹599", link: "#", image: "https://via.placeholder.com/300x200.png?text=LED+Desk+Lamp" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Home Appliance Gadget</h1>
        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"
          className="text-sm bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700">
          Follow on Instagram
        </a>
      </header>

      <section className="text-center py-12 px-4">
        <h2 className="text-3xl font-bold mb-4">Smart Home & Kitchen Gadgets 🏠✨</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover the best Amazon must-haves for your home. Affordable, useful and smart gadgets curated for you.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition">
            <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-600">{product.price}</p>
              <a href={product.link} target="_blank" rel="noopener noreferrer"
                className="mt-2 inline-block bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700">
                Buy Now
              </a>
            </div>
          </div>
        ))}
      </section>

      <footer className="bg-gray-100 text-center p-6 text-sm text-gray-600">
        <p>Disclaimer: As an Amazon Associate, we may earn from qualifying purchases made through our links.</p>
      </footer>
    </div>
  );
}