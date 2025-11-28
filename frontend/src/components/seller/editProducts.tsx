import { useEffect, useState } from "react";
import SellerStickerInfo from "./sellerStickerInfo";
import { useAuth } from "../AuthContext";

export default function EditProducts() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);

  const sellerId = user?.user_id;

  // refetch when sellerId changes
  useEffect(() => {
    if (sellerId) {
      fetchProducts();
    }
  }, [sellerId]);

  const fetchProducts = async () => {
    if (!sellerId) return;

    try {
      const res = await fetch(
        `http://localhost:5001/products/seller/${sellerId}`
      );
      if (!res.ok) {
        throw new Error("Failed to fetch products");
      }
      const data = await res.json();
      setProducts(data.products);
      console.log("Fetched products:", data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const hasProducts = products.length > 0;

  const handleEdit = async (
    index: number,
    name: string,
    price: number,
    stock: number
  ) => {
    if (!sellerId) return;

    const prod = products[index];

    console.log("BEFORE EDIT - Current product:", prod);
    console.log("Editing product:", {
      id: prod.id,
      name,
      price,
      stock,
      sellerId,
    });

    try {
      const res = await fetch(`http://localhost:5001/products/${prod.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price, stock, sellerId: sellerId }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to update product");
      }

      const updated = await res.json();
      console.log("Product updated successfully:", updated);

      const newList = [...products];
      newList[index] = updated;
      setProducts(newList);
      console.log("AFTER STATE UPDATE - Products list:", newList);
    } catch (error: any) {
      console.error("Error creating product:", error);
    }
  };

  const handleDelete = (productId: number) => {
    setProducts(products.filter((product) => product.id !== productId));
  };

  if (!user) {
    <div className="flex flex-col items-center justify-center">
      <h1 className="mt-5 text-2xl text-red-600">
        Please log in to view your products!
      </h1>
    </div>;
  }

  if (user.user_type !== "SELLER") {
    return (
      <div className="flex flex-col items-center justify-center">
        <h1 className="mt-5 text-2xl text-red-600">
          You must be a seller to access this page...
        </h1>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-5">
      {hasProducts ? (
        <div className="flex flex-col items-center justify-center gap-10">
          <h1 className="mt-5 text-3xl text-magenta">Select Product to Edit</h1>
          <div className="mb-10 grid grid-cols-3 gap-x-32 gap-y-20">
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
