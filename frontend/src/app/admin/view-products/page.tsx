"use client";

import { useState, useMemo, useEffect } from "react";
import DataTable from "../../../components/dataTable";

export default function ViewProducts() {
  const columns = ["id", "name", "seller_name", "price", "stock", "image_url"];

  // users = list of each user data entry
  const [products, setProducts] = useState([]);

  // fetch data from backend product endpoint
  useEffect(() => {
    async function fetchProducts() {
      try {
        // fetch from backend
        const res = await fetch("http://localhost:5001/api/products");
        const data = await res.json();
        // get list of products from backend, then store it to display on forntend
        setProducts(data.products);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    }

    // fetch products from backend everytime we render the page
    fetchProducts();
  }, []);

  // set default states for product, seller, and sorting mechanism
  const [selectedProduct, setSelectedProduct] = useState("allProducts");
  const [selectedSeller, setSelectedSeller] = useState("allSellers");
  const [selectedSort, setSelectedSort] = useState("ascProdID");

  // filter and/or sort based on selections
  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (selectedSeller !== "allSellers") {
      filtered = filtered.filter(
        (product) =>
          product.seller_name.toLowerCase() === selectedSeller.toLowerCase()
      );
    }

    if (selectedProduct !== "allProducts") {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase() === selectedProduct.toLowerCase()
      );
    }

    filtered = [...filtered].sort((a, b) => {
      switch (selectedSort) {
        case "ascProdID":
          return a.id - b.id;
        case "descProdID":
          return b.id - a.id;
        case "ascProdName":
          return a.name.localeCompare(b.name);
        case "descProdName":
          return b.name.localeCompare(a.name);
        case "ascPrice":
          return (
            parseFloat(a.price.replace("$", "")) -
            parseFloat(b.price.replace("$", ""))
          );
        case "descPrice":
          return (
            parseFloat(b.price.replace("$", "")) -
            parseFloat(a.price.replace("$", ""))
          );
        case "ascStock":
          return Number(a.stock) - Number(b.stock);
        case "descStock":
          return Number(b.stock) - Number(a.stock);
        default:
          return 0;
      }
    });

    return filtered;
  }, [products, selectedSeller, selectedSort]);

  const sellers = useMemo(() => {
    const sellerNames = products.map((product) => product.seller_name);
    return [...new Set(sellerNames)]; // remove duplicates
  }, [products]);

  const productNames = useMemo(() => {
    const names = products.map((product) => product.name);
    return [...new Set(names)]; // remove duplicates
  }, [products]);

  return (
    <div className="my-8 flex flex-col gap-10">
      <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
        View Products
      </h1>
      {/* Drop downs for filtering */}
      <div className="flex flex-row justify-center gap-28">
        {/* Filter by product */}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">Product</p>

          {/* Drop down menu to select products from */}
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
          >
            <option value="allProducts">All Products</option>
            {/* Dynamically retrieve products */}
            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.id} - {product.name}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by seller*/}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">Seller</p>

          {/* Drop down menu to select sellers from */}
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedSeller}
            onChange={(e) => setSelectedSeller(e.target.value)}
          >
            <option value="allSellers">All Sellers</option>
            {/* Dynamically retrieve sellers */}
            {sellers.map((seller) => (
              <option key={seller} value={seller}>
                {seller}
              </option>
            ))}
          </select>
        </div>

        {/* Sorting patterns */}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">Sort By</p>

          {/* Drop down menu to select sorting pattern */}
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
          >
            <option value="ascProdID">Ascending Product ID</option>
            <option value="descProdID">Descending Product ID</option>
            <option value="ascProdName">Ascending Product Name</option>
            <option value="descProdName">Descending Product Name</option>
            <option value="ascPrice">Ascending Price</option>
            <option value="descPrice">Descending Price</option>
            <option value="ascStock">Ascending Stock</option>
            <option value="descStock">Descending Stock</option>
          </select>
        </div>
      </div>

      {/* If there are valid products after filter, display the table, passing in the respective columns and data to the DataTable component.
          Otherwise, display an error message to inidcate that no valid products were found */}
      {filteredProducts.length > 0 ? (
        <DataTable columns={columns} data={filteredProducts} />
      ) : (
        <div className="mt-40 text-center text-2xl text-red-600">
          No products found matching the selected filters!
        </div>
      )}
    </div>
  );
}
