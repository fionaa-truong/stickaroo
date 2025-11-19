import { useState } from "react";
import SellerStickerInfo from "./sellerStickerInfo";

export default function EditProducts() {
  const [products, setProducts] = useState([
    {
      name: "Capybara",
      price: 4.5,
      stock: 5,
      imageUrl: "/stickers/capybara_stk.png",
    },
    { name: "Shiba", price: 2, stock: 10, imageUrl: "/stickers/shiba_stk.png" },
    {
      name: "Octocat",
      price: 2.35,
      stock: 2,
      imageUrl: "/stickers/octocat_stk.png",
    },
    { name: "Fred", price: 12, stock: 20, imageUrl: "/stickers/fred_stk.png" },
    {
      name: "Samoyed",
      price: 4,
      stock: 15,
      imageUrl: "/stickers/samoyed_stk.png",
    },
  ]);

  const hasProducts = products.length > 0;

  const handleEdit = (
    index: number,
    name: string,
    price: number,
    stock: number
  ) => {
    const updated = [...products];
    updated[index] = { ...updated[index], name, price, stock };
    setProducts(updated);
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
