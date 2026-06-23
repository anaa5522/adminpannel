"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FiEye, FiEyeOff } from "react-icons/fi";

import {
  FiSearch,
  FiFilter,
  FiDownload,
  FiChevronDown,
  FiPlus,
  FiRefreshCw,
} from "react-icons/fi";

export default function Order() {

  const [openOrder, setOpenOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [filterDate, setFilterDate] = useState("");

  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        "http://localhost:7000/api/orders"
      );

      if (res.data.success) {
        setOrders(res.data.orders);
      }
    } catch (err) {
      console.log("Orders Error:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const res = await axios.put(
        `http://localhost:7000/api/orders/${id}`,
        {
          status,
        }
      );

      if (res.data.success) {
        setOrders((prev) =>
          prev.map((order) =>
            order._id === id
              ? { ...order, status }
              : order
          )
        );
      }
    } catch (err) {
      console.log("Status Update Error:", err);
    }
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        o.customerName
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        o.email
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        o.phone
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const orderDate = new Date(o.createdAt)
        .toISOString()
        .split("T")[0];

      const matchDate =
        !filterDate || orderDate === filterDate;

      return matchSearch && matchDate;
    });
  }, [orders, search, filterDate]);

  const totalOrders = orders.length;

  const completedOrders = orders.filter(
    (o) => o.status === "Delivered"
  ).length;

  const pendingOrders = orders.filter(
    (o) => o.status === "Pending"
  ).length;

  const processingOrders = orders.filter(
    (o) => o.status === "Processing"
  ).length;

  const statusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-600";

      case "Processing":
        return "bg-blue-100 text-blue-600";

      case "Pending":
        return "bg-orange-100 text-orange-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const [openProducts, setOpenProducts] = useState(null);



  return (
    <div className="w-full min-h-screen bg-[#F6F2EA] p-3 sm:p-5 pt-20 lg:p-6 text-black">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#FCB13B]">
            Orders
          </h1>

          <p className="text-gray-500 mt-2">
            Keep track of orders and manage deliveries.
          </p>
        </div>

      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8 ">
        <div className="bg-black/80 text-white rounded-3xl p-6 shadow-sm">
          <p className="text-white ">
            Total Orders
          </p>

          <h2 className=" text-white text-4xl font-bold mt-4">
            {totalOrders}
          </h2>
        </div>

        <div className="bg-black/80 text-white rounded-3xl p-6 shadow-sm">
          <p className="text-white">
            Pending Orders
          </p>

          <h2 className="text-4xl font-bold mt-4">
            {pendingOrders}
          </h2>
        </div>

        <div className="bg-black/80 text-white rounded-3xl p-6 shadow-sm">
          <p className="text-white">
            Processing Orders
          </p>

          <h2 className="text-4xl font-bold mt-4">
            {processingOrders}
          </h2>
        </div>

        <div className="bg-black/80 text-white rounded-3xl p-6 shadow-sm">
          <p className="text-white">
            Delivered Orders
          </p>

          <h2 className="text-4xl font-bold mt-4">
            {completedOrders}
          </h2>
        </div>
      </div>

      {/* Order List */}
      <div className="bg-white w-full rounded-3xl shadow-sm p-6">
        <div className="flex flex-col lg:flex-row justify-between gap-5 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-[#FCB13B]">
              Orders List
            </h2>

            <p className="text-gray-500 mt-2">
              Keep track of orders and other information.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">

            {/* Search */}
            <div className="flex items-center border rounded-xl px-4 bg-white w-full sm:w-[300px]">
              <FiSearch className="text-gray-400 flex-shrink-0" />

              <input
                type="text"
                placeholder="Search customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="outline-none p-3 w-full bg-transparent"
              />
            </div>

            {/* Date Filter */}
            <div className="flex items-center gap-2 border rounded-xl px-4 py-3 bg-white w-full sm:w-auto">
              <FiFilter className="flex-shrink-0" />

              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="outline-none w-full bg-transparent"
              />
            </div>

          </div>
        </div>

        <div className="overflow-x-auto rounded-xl">
          <table className="w-full min-w-[1000px] ">
            <thead className="bg-black text-white ">
              <tr>
                <th className="text-left p-5">Customer</th>
                <th className="text-left">Email</th>
                <th className="text-center">Phone</th>
                <th className="text-center">Products</th>
                <th className="text-right">Total</th>
                <th className="text-right">Order Date</th>
                <th className="text-center">Status</th>
                <th className="text-left">Payment</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <>
                  <tr
                    key={order._id}
                    className="border-b hover:bg-slate-50"
                  >
                    <td className="p-5 font-semibold">
                      {order.customerName}
                    </td>

                    <td className="text-left">{order.email}</td>

                    <td className="text-center">{order.phone}</td>

                    <td className="text-center">
                      <button
                        onClick={() =>
                          setOpenOrder(
                            openOrder === order._id
                              ? null
                              : order._id
                          )
                        }
                        className="p-2 rounded-lg hover:bg-gray-100"
                      >
                        {openOrder === order._id ? (
                          <FiEyeOff />
                        ) : (
                          <FiEye />
                        )}
                      </button>
                    </td>

                    <td className="text-right">₹{order.totalAmount}</td>

                    <td className="text-right">
                      {new Date(
                        order.createdAt
                      ).toLocaleDateString()}
                    </td>

                    <td className="text-center">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateStatus(
                            order._id,
                            e.target.value
                          )
                        }
                        className="border rounded-lg px-3 py-2"
                      >
                        <option value="Pending">
                          Pending
                        </option>

                        <option value="Processing">
                          Processing
                        </option>

                        <option value="Delivered">
                          Delivered
                        </option>
                      </select>
                    </td>

                    <td>
                      <span
                        className={`px-3 py-2 rounded-full text-sm ${order.paymentMethod === "COD"
                          ? "bg-orange-100 text-orange-600"
                          : order.paymentMethod === "UPI"
                            ? "bg-green-100 text-green-600"
                            : "bg-blue-100 text-blue-600"
                          }`}
                      >
                        {order.paymentMethod}
                      </span>
                    </td>

                    {/* Eye Button */}

                  </tr>

                  {/* Dropdown Row */}
                  {openOrder === order._id && (
                    <tr>
                      <td
                        colSpan={9}
                        className="bg-slate-50 p-5"
                      >
                        <div className="space-y-4">
                          {order.products.map((p, i) => (
                            <div
                              key={i}
                              className="bg-white border rounded-2xl p-4 flex items-center gap-5"
                            >
                              {/* Product Image */}
                              <img
                                src={
                                  p.image
                                    ? `http://localhost:7000${p.image}`
                                    : "/no-image.png"
                                }
                                alt={p.name}
                                className="w-20 h-20 rounded-lg object-cover border"
                                onError={(e) => {
                                  console.log("Image Error:", p.image);
                                  e.target.src = "/no-image.png";
                                }}
                              />

                              {/* Product Name */}
                              <div className="flex-1">
                                <h3 className="font-bold text-lg">
                                  {p.name}
                                </h3>

                                <p className="text-gray-500">
                                  Qty : {p.qty}
                                </p>

                                <p className="font-semibold text-blue-600">
                                  ₹{p.price}
                                </p>
                              </div>

                              {/* Address */}
                              <div>
                                <p className="font-semibold">
                                  Delivery Address
                                </p>

                                <p className="text-gray-500 max-w-xs">
                                  {order.address}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>

          {filteredOrders.length === 0 && (
            <div className="text-center py-10 text-gray-500">
              No Orders Found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}