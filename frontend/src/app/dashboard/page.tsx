"use client";
import CustomerStickerInfo from "../../components/customerStickerInfo";
import { useEffect, useState } from "react";

// props for product details
interface Product {
  id: number;
  name: string;
  seller_name: string;
  price: number;
  image_url: string;
  stock: number;
  seller_id: number;
}

export default function CustomerDashboard() {
  // initialize variables
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // retrieves products from the backend
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        // retrieve corresponding backend for all products in the database
        const url = `http://localhost:5001/api/products`;
        console.log("Fetching from URL:", url);

        // wait for the retrieval of the backend url
        const res = await fetch(url);

        // debug prints for when fetch fails
        if (!res.ok) {
          let errMessage = `HTTP error! status: ${res.status}`;

          try {
            const errData = await res.json();
            errMessage = errData.error || errMessage;
            console.log("Error response data:", errData);
          } catch (parseErr) {
            console.log("Could not parse error response:", parseErr);
          }

          throw new Error(errMessage);
        }

        const data = await res.json();
        console.log("Success! Data received:", data);

        // saves retrieve data from backend in the variable
        setProducts(data.products || []);
      } catch (err) {
        setError("Failed to load products!");
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // loading screen while retrieving data from the backend
  if (loading) {
    return (
      <div className="my-8 flex flex-col gap-10">
        <h1 className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-cherry-blossom bg-clip-text text-center text-4xl font-extrabold text-transparent">
          Browse Stickers
        </h1>
        <p className="animate-pulse text-center text-2xl text-cherry-blossom">
          Loading available stickers ...
        </p>
      </div>
    );
  }

  // error screen to enable users to view errors in the UI
  if (error) {
    return (
      <div className="my-8 flex flex-col gap-10">
        <h1 className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-cherry-blossom bg-clip-text text-center text-4xl font-extrabold text-transparent">
          Browse Stickers
        </h1>
        <p className="text-center text-2xl text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-cherry-blossom bg-clip-text text-center text-4xl font-extrabold text-transparent">
        Browse Stickers
      </h1>

      <div className="mb-20 mt-5 grid grid-cols-3 gap-x-32 gap-y-20">
        {/* Display each product and its details by mapping through available products */}
        {products.map((product) => (
          <CustomerStickerInfo
            key={product.id}
            product_id={product.id}
            product_name={product.name}
            seller={product.seller_name}
            price={product.price}
            image_url={
              product.image_url.startsWith("/uploads/")
                ? `http://localhost:5001${product.image_url}`
                : `http://localhost:5001/uploads/${product.image_url}`
            }
            stock={product.stock}
          />
        ))}
      </div>
    </div>
  );
}
