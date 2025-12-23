"use client";

import Link from "next/link";

export default function Properties() {
  // Fake properties (later replace with SC data)
  const properties = [
    {
      id: 1,
      name: "Luxury Apartment, London",
      value: "300,000 USD",
      tokens: 3000,
      pricePerToken: "100 USD",
    },
    {
      id: 2,
      name: "Villa in Dubai",
      value: "1,200,000 USD",
      tokens: 12000,
      pricePerToken: "100 USD",
    },
  ];

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">Available Properties</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {properties.map((property) => (
          <div key={property.id} className="p-6 border rounded-lg shadow bg-white">
            <h3 className="text-xl font-bold">{property.name}</h3>
            <p className="mt-2 text-gray-600">Value: {property.value}</p>
            <p className="text-gray-600">Tokens: {property.tokens}</p>
            <p className="text-gray-600">Token Price: {property.pricePerToken}</p>

            <Link href={`/property/${property.id}`}>
              <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
