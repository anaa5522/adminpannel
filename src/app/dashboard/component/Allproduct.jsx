"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import {
  FiSearch,
  FiFilter,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

export default function Allproduct() {
  const [activeTab, setActiveTab] = useState("All");
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:7000/api/admin/products"
      );

      console.log("API Response:", res.data);

      if (res.data.success) {
        setProducts(res.data.products);
      }
    } catch (error) {
      console.log("Products Error:", error);
    }
  };

  const handleStatus = async (
    id,
    currentStatus
  ) => {
    try {
      const newStatus =
        currentStatus === "Active"
          ? "Inactive"
          : "Active";

      await axios.put(
        `http://localhost:7000/api/admin/products/${id}`,
        {
          status: newStatus,
        }
      );

      setProducts((prev) =>
        prev.map((item) =>
          item._id === id
            ? {
              ...item,
              status: newStatus,
            }
            : item
        )
      );
    } catch (error) {
      console.log(
        "Status Update Error:",
        error
      );
    }
  };

  // ✅ Delete Product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const res = await axios.delete(
        `http://localhost:7000/api/admin/products/${id}`
      );

      if (res.data.success) {
        setProducts((prev) =>
          prev.filter((item) => item._id !== id)
        );

        alert("Product Deleted Successfully");
      }
    } catch (error) {
      console.log("Delete Error:", error);
      alert("Delete Failed");
    }
  };

  // Search + Status Filter
  const filteredProducts = products.filter((item) => {
  const status = item.status?.toLowerCase();

  const statusMatch =
    activeTab === "All"
      ? true
      : status === activeTab.toLowerCase();

  const searchMatch =
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.category?.toLowerCase().includes(search.toLowerCase());

  return statusMatch && searchMatch;
});

  return (
    <div className="min-h-screen bg-[#F6F2EA] text-white lg:px-6 md:pt-16 pt-20 lg:pt-2">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-10 text-[#FCB13B]">
            Products List
          </h1>

          <div className="flex gap-3 mt-5">
            {["All", "Active", "Inactive"].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() =>
                    setActiveTab(tab)
                  }
                  className={`px-5 py-2 rounded-full text-sm font-medium transition ${activeTab === tab
                    ? "bg-[#FCB13B] text-white"
                    : "bg-black text-white"
                    }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </div>

        {/* Search */}
        <div className="flex gap-3 items-start">
          <div className="flex items-center bg-white border border-black rounded-xl px-4 w-[280px]">
            <FiSearch className="text-black" />

            <input
              type="text"
              placeholder="Search by name/category..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="bg-transparent w-full p-3 outline-none text-black"
            />
          </div>

          
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl   overflow-hidden border border-slate-800">
        <div className="overflow-x-auto ">
          <table className="w-full min-w-[900px]  ">
            <thead className="bg-black text-sm ">
              <tr >
                <th className="p-5 text-left">#</th>

                <th className="text-left">
                  Product
                </th>

                <th className="text-left">
                  Price
                </th>

                <th className="text-left">
                  Qty
                </th>

                <th className="text-center">
                  Category
                </th>

                <th className="text-center">
                  Status
                </th>

                <th className="text-center">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, index) => (
                  <tr
                    key={product._id}
                    className="border-b text-black border-slate-800 hover:bg-[#172554]/30"
                  >
                    {/* Serial Number */}
                    <td className="p-5 font-medium text-black">
                      {index + 1}
                    </td>

                    {/* Product */}
                    <td>
                      <div className="flex items-center gap-2">
                        <img
                          src={
                            product.image
                              ? `http://localhost:7000${product.image}`
                              : "https://via.placeholder.com/60"
                          }
                          alt={product.name}
                          className="w-14 h-14 rounded-xl mr-6 object-cover"
                        />

                        <div>
                          <h3 className="font-semibold">
                            {product.name}
                          </h3>

                          
                        </div>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="font-medium">
                      ₹{product.price}
                    </td>

                    {/* Stock */}
                    <td>
                      {product.stock ?? 0}
                    </td>

                    {/* Category */}
                    <td className="text-center">
                      {product.category || "N/A"}
                    </td>

                    {/* Status */}
                    <td className="text-center">
                      <button
                        onClick={() =>
                          handleStatus(
                            product._id,
                            product.status || "Active"
                          )
                        }
                        className={`px-4 py-2 rounded-full text-sm font-medium border transition ${(product.status || "Active") ===
                          "Inactive"
                          ? "text-black border-red-500 bg-red-500/10 hover:bg-red-500/20"
                          : "text-black border-green-600 bg-green-500/30 hover:bg-green-500/20"
                          }`}
                      >
                        {product.status || "Active"}
                      </button>
                    </td>

                    {/* Actions */}
                    <td>
                      <div className="flex justify-center gap-4">
                        <button
                          onClick={() =>
                            handleDelete(product._id)
                          }
                          className="text-black hover:text-red-400"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center py-10 text-gray-400"
                  >
                    No Products Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}