import { useEffect, useState } from "react";
import SellerStickerInfo from "./sellerStickerInfo";

export default function EditProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5001/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  const hasProducts = products.length > 0;

  const handleEdit = async (
    index: number,
    name: string,
    price: number,
    stock: number
  ) => {
    const prod = products[index];

    const res = await fetch(`http://localhost:5001/products/${prod.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price, stock }),
    });

    const updated = await res.json();

    const newList = [...products];
    newList[index] = updated;
    setProducts(newList);
  };

  return (
    <div className="flex flex-col items-center gap-5">
      {hasProducts ? (
        <div className="flex flex-col items-center justify-center gap-10">
          <h1 className="mt-5 text-3xl text-magenta">Select Product to Edit</h1>
          <div className="mb-10 grid grid-cols-3 gap-x-32 gap-y-20">
            {products.map((product, i) => (
              <SellerStickerInfo
                key={i}
                productName={product.name}
                price={product.price}
                stock={product.stock}
                imageUrl={`http://localhost:5001${product.image_url}`}
                onEdit={(name, price, stock) =>
                  handleEdit(i, name, price, stock)
                }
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
