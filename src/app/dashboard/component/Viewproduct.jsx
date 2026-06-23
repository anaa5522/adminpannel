"use client";

import { useState } from "react";
import {
  FiSearch,
  FiDownload,
  FiPlus,
  FiFilter,
  FiEdit2,
  FiTrash2,
  FiMoreVertical,
} from "react-icons/fi";

export default function Viewproducts() {
  const [selected, setSelected] = useState([]);

  const products = [
    {
      id: "AKM1662266",
      name: "Airpods Pro Max 2024",
      category: "Electronic Product",
      price: "$10,120.00",
      stock: "120,120",
      status: "Published",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200",
    },
    {
      id: "AKM1662211",
      name: "Nike New Model Shoes",
      category: "Shoes Product",
      price: "$10,120.00",
      stock: "10,120",
      status: "Draft",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200",
    },
    {
      id: "AKM1882266",
      name: "Airpods Pro Max 2024",
      category: "Electronic Product",
      price: "$10,120.00",
      stock: "120,120",
      status: "Inactive",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200",
    },
    {
      id: "AKM1882261",
      name: "Nike New Model Shoes",
      category: "Shoes Product",
      price: "$10,120.00",
      stock: "10,120",
      status: "Out Stock",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200",
    },
  ];

  const stats = [
    {
      title: "Total Products",
      value: "1,248",
      growth: "+4.2%",
    },
    {
      title: "Total Revenue",
      value: "$84,320",
      growth: "+12.5%",
    },
    {
      title: "Total Orders",
      value: "142",
      growth: "-1.4%",
    },
    {
      title: "Customers",
      value: "3,240",
      growth: "+2.1%",
    },
  ];

  const handleCheck = (id) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((item) => item !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const badge = (status) => {
    switch (status) {
      case "Published":
        return "bg-green-100 text-green-600";
      case "Inactive":
        return "bg-red-100 text-red-600";
      case "Out Stock":
        return "bg-orange-100 text-orange-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 text-black">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row gap-4 justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Products
          </h1>

          <p className="text-gray-500 mt-1">
            Manage inventory, pricing and
            availability across your store
          </p>
        </div>

        <div className="flex gap-3">
          <button className="px-5 py-3 bg-white rounded-xl shadow flex items-center gap-2">
            <FiDownload />
            Export
          </button>

          <button className="px-5 py-3 bg-purple-600 text-white rounded-xl shadow flex items-center gap-2">
            <FiPlus />
            Add Product
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-5 shadow"
          >
            <div className="flex justify-between">
              <p className="text-gray-500 text-sm uppercase">
                {item.title}
              </p>

              <FiMoreVertical />
            </div>

            <h2 className="text-3xl font-bold mt-4">
              {item.value}
            </h2>

            <p
              className={`mt-3 text-sm ${
                item.growth.includes("-")
                  ? "text-red-500"
                  : "text-green-500"
              }`}
            >
              {item.growth}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-5 shadow mb-6">
        <div className="flex flex-col lg:flex-row gap-4 justify-between">

          <div className="flex items-center border rounded-xl px-4 lg:w-[400px]">
            <FiSearch className="text-gray-400" />

            <input
              type="text"
              placeholder="Search by product name or ID"
              className="w-full p-3 outline-none"
            />
          </div>

          <div className="flex gap-3">
            <button className="px-4 py-3 border rounded-xl flex items-center gap-2">
              <FiFilter />
              Filter
            </button>

            <button className="px-5 py-3 rounded-xl bg-gray-100">
              All
            </button>

            <button className="px-5 py-3 rounded-xl bg-gray-100">
              Active
            </button>

            <button className="px-5 py-3 rounded-xl bg-gray-100">
              Draft
            </button>

            <button className="px-5 py-3 rounded-xl bg-gray-100">
              Archived
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr className="text-gray-500 text-sm">
              <th className="p-5">
                <input type="checkbox" />
              </th>

              <th className="text-left">
                Product Name
              </th>

              <th>ID & Create Date</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {products.map((item) => (
              <tr
                key={item.id}
                className="border-t hover:bg-slate-50"
              >
                <td className="p-5">
                  <input
                    type="checkbox"
                    checked={selected.includes(
                      item.id
                    )}
                    onChange={() =>
                      handleCheck(item.id)
                    }
                  />
                </td>

                <td>
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      className="w-14 h-14 rounded-xl object-cover"
                      alt=""
                    />

                    <div>
                      <h3 className="font-semibold">
                        {item.name}
                      </h3>

                      <p className="text-gray-500 text-sm">
                        {item.category}
                      </p>
                    </div>
                  </div>
                </td>

                <td>
                  <p className="font-semibold">
                    {item.id}
                  </p>

                  <p className="text-gray-500 text-sm">
                    Jan 01, 2024
                  </p>
                </td>

                <td>
                  <p className="font-semibold">
                    {item.price}
                  </p>

                  <p className="text-gray-500 text-sm">
                    Sale Price $10,600
                  </p>
                </td>

                <td>{item.stock}</td>

                <td>
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-medium ${badge(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bulk Action Bar */}
      {selected.length > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-4 rounded-2xl shadow-2xl flex gap-5 items-center z-50">
          <p>
            {selected.length} Selected
          </p>

          <button className="flex items-center gap-2">
            <FiDownload />
            Export
          </button>

          <button className="flex items-center gap-2">
            <FiEdit2 />
            Edit Info
          </button>

          <button className="flex items-center gap-2 text-red-400">
            <FiTrash2 />
            Delete
          </button>
        </div>
      )}
    </div>
  );
}