
"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FiRefreshCw,
  FiEye,
  FiTrash2,
  FiMail,
  FiPhone,
  FiUser,
  FiPackage,
} from "react-icons/fi";

export default function Enquiry() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openMsgId, setOpenMsgId] = useState(null);

  // ================= FETCH =================
  const fetchEnquiries = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:7000/admin/queries"
      );

      setEnquiries(res.data.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  // ================= DELETE =================
  const deleteEnquiry = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:7000/admin/queries/${id}`
      );

      setEnquiries((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  };

  // ================= STATUS =================
  const toggleStatus = async (id) => {
    try {
      const res = await axios.patch(
        `http://localhost:7000/admin/queries/${id}/toggle-status`
      );

      const updated = res.data.data;

      setEnquiries((prev) =>
        prev.map((item) =>
          item._id === id
            ? {
                ...item,
                status: updated.status,
              }
            : item
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  // ================= MESSAGE =================
  const toggleMessage = (id) => {
    setOpenMsgId((prev) =>
      prev === id ? null : id
    );
  };

  return (
    <div className="min-h-screen bg-[#F6F2EA] lg:px-6 md:pt-16 pt-20 lg:pt-2">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-8">

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#FCB13B]">
            Enquiries
          </h1>

          <p className="text-black mt-1">
            Dashboard / Enquiries
          </p>
        </div>

        <button
          onClick={fetchEnquiries}
          className="bg-[#FCB13B] text-white px-5 py-3 rounded-xl shadow flex items-center gap-2 hover:scale-105 transition"
        >
          <FiRefreshCw />
          Refresh
        </button>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden lg:block bg-white rounded-3xl shadow overflow-x-auto">

        {loading ? (
          <div className="p-8 text-center text-black">
            Loading enquiries...
          </div>
        ) : (
          <table className="w-full">

            <thead className="bg-black text-white">
              <tr>
                <th className="p-4">#</th>
                <th>Name</th>
                <th  className="text-center">Email</th>
                <th>Phone</th>
                <th>Product</th>
                <th>Message</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {enquiries.map((item, index) => (
                <React.Fragment key={item._id}>

                  <tr className="border-t hover:bg-gray-50 text-black">

                    <td className="p-4 text-center">
                      {index + 1}
                    </td>

                    <td  className="text-center">{item.name}</td>

                    <td className="text-center">{item.email}</td>

                    <td  className="text-center">{item.phone}</td>

                    <td  className="text-center">{item.product}</td>

                    <td className="text-center">
                      <button
                        onClick={() =>
                          toggleMessage(item._id)
                        }
                        className="text-blue-600"
                      >
                        {openMsgId === item._id
                          ? "Hide"
                          : "View"}
                      </button>
                    </td>

                    <td className="text-center">
                      <span
                        onClick={() =>
                          toggleStatus(item._id)
                        }
                        className={`cursor-pointer px-4 py-1 rounded-full text-xs font-medium ${
                          item.status ===
                          "Replied"
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {item.status || "New"}
                      </span>
                    </td>

                    <td>
                      <div className="flex justify-center gap-3">

                        <button
                          onClick={() =>
                            toggleMessage(item._id)
                          }
                          className="w-9 h-9 rounded-lg border flex items-center justify-center text-blue-600"
                        >
                          <FiEye />
                        </button>

                        <button
                          onClick={() =>
                            deleteEnquiry(item._id)
                          }
                          className="w-9 h-9 rounded-lg border flex items-center justify-center text-red-500"
                        >
                          <FiTrash2 />
                        </button>

                      </div>
                    </td>

                  </tr>

                  {openMsgId === item._id && (
                    <tr>
                      <td
                        colSpan={8}
                        className="bg-gray-50 text-black p-5"
                      >
                        {item.message}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>

          </table>
        )}
      </div>

      {/* MOBILE + TABLET CARDS */}
      <div className="lg:hidden space-y-5 ">

        {loading ? (
          <div className="bg-white rounded-3xl p-8 text-center">
            Loading enquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center">
            No Enquiries Found
          </div>
        ) : (
          enquiries.map((item, index) => (
            <div
              key={item._id}
              className="bg-white rounded-3xl p-5 shadow"
            >
              {/* Top */}
              <div className="flex justify-between items-start mb-4">

                <h3 className="font-bold text-lg text-[#FCB13B]">
                  Enquiry #{index + 1}
                </h3>

                <span
                  onClick={() =>
                    toggleStatus(item._id)
                  }
                  className={`cursor-pointer px-3 py-1 rounded-full text-xs ${
                    item.status === "Replied"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {item.status || "New"}
                </span>

              </div>

              {/* Details */}
              <div className="space-y-3 text-gray-700">

                <div className="flex gap-3">
                  <FiUser className="mt-1 text-[#FCB13B]" />
                  <span>{item.name}</span>
                </div>

                <div className="flex gap-3 break-all">
                  <FiMail className="mt-1 text-[#FCB13B]" />
                  <span>{item.email}</span>
                </div>

                <div className="flex gap-3">
                  <FiPhone className="mt-1 text-[#FCB13B]" />
                  <span>{item.phone}</span>
                </div>

                <div className="flex gap-3">
                  <FiPackage className="mt-1 text-[#FCB13B]" />
                  <span>{item.product}</span>
                </div>

              </div>

              {/* Message */}
              {openMsgId === item._id && (
                <div className="mt-5 p-4 rounded-xl bg-gray-100 text-gray-700 break-words">
                  {item.message}
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-3 mt-5">

                <button
                  onClick={() =>
                    toggleMessage(item._id)
                  }
                  className="flex-1 bg-[#FCB13B] text-white py-3 rounded-xl flex justify-center items-center gap-2"
                >
                  <FiEye />

                  {openMsgId === item._id
                    ? "Hide Message"
                    : "View Message"}
                </button>

                <button
                  onClick={() =>
                    deleteEnquiry(item._id)
                  }
                  className="w-14 bg-red-500 text-white rounded-xl flex justify-center items-center"
                >
                  <FiTrash2 />
                </button>

              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

