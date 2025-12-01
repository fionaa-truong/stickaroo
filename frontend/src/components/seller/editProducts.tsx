import { useEffect, useState } from "react";
import SellerStickerInfo from "./sellerStickerInfo";
import { useAuth } from "../AuthContext";

export default function EditProducts() {
  // initialize variables
  const { user } = useAuth();
  const [products, setProducts] = useState([]);

  // dynamically retrieve the seller id
  const sellerId = user?.user_id;

  // refetch products when sellerId changes
  useEffect(() => {
    if (sellerId) {
      fetchProducts();
    }
  }, [sellerId]);

  // fetch products from the backend
  const fetchProducts = async () => {
    if (!sellerId) return; // early exit if not a seller

    try {
      const res = await fetch(
        `http://localhost:5001/api/products/seller/${sellerId}`
      );

      // error messages if failed
      if (!res.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await res.json(); // retrieve data
      setProducts(data.products); // store the data
      console.log("Fetched products:", data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // checks if there are products to display
  const hasProducts = products.length > 0;

  // edits made in the UI are sent to the backend via api endpoint
  const handleEdit = async (
    index: number,
    name: string,
    price: number,
    stock: number
  ) => {
    // must be a seller to continue editting
    if (!sellerId) return;

    const prod = products[index];

    console.log("Editing product:", {
      id: prod.id,
      name,
      price,
      stock,
      sellerId,
    });

    try {
      // edits are sent to the api corresponding to the specific product id
      const res = await fetch(`http://localhost:5001/api/products/${prod.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price, stock, sellerId: sellerId }),
      });

      // error if unable to fetch from backend
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to update product");
      }

      const updated = await res.json();
      console.log("Product updated successfully:", updated);

      // all products are the same, except for the modified one
      const newList = [...products];
      newList[index] = updated;
      setProducts(newList);
    } catch (error: any) {
      console.error("Error creating product:", error);
    }
  };

  const handleDelete = (productId: number) => {
    // removes the product
    setProducts(products.filter((product) => product.id !== productId));
  };

  // user is not logged in
  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center">
        <h1 className="mt-5 text-2xl text-red-600">
          Please log in to view your products!
        </h1>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-5">
      {/* If there are products to display */}
      {hasProducts ? (
        <div className="flex flex-col items-center justify-center gap-10">
          <h1 className="mt-5 text-3xl text-magenta">Select Product to Edit</h1>
          <div className="mb-10 grid grid-cols-3 gap-x-32 gap-y-20">
            {/* Dynamically retrieve the product details */}
            {products.map((product, i) => (
              <SellerStickerInfo
                key={product.id}
                productId={product.id}
                productName={product.name}
                price={product.price}
                stock={product.stock}
                sellerId={sellerId}
                imageUrl={
                  product.image_url.startsWith("/uploads/")
                    ? `http://localhost:5001${product.image_url}`
                    : `http://localhost:5001/uploads/${product.image_url}`
                }
                // handles any edits made
                onEdit={(name, price, stock) =>
                  handleEdit(i, name, price, stock)
                }
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      ) : (
        <h1 className="mt-44 text-2xl text-red-600">
          No products to edit! Add a product first.
        </h1>
      )}
    </div>
  );
}
