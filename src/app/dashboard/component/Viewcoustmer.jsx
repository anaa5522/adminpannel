"use client";

import { useEffect, useMemo, useState, Fragment } from "react";
import axios from "axios";
import {
  FiSearch,
  FiTrash2,
  FiRefreshCw,
  FiEye,
} from "react-icons/fi";

export default function ViewCustomer() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null);

  // ================= FETCH =================
  const fetchCustomers = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:7000/api/customers"
      );

      if (res.data.success) {
        setCustomers(res.data.customers || []);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // ================= DELETE =================
  const deleteCustomer = async (id) => {
    const confirmDelete =
      window.confirm("Delete Customer?");

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:7000/api/customers/${id}`
      );

      setCustomers((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  // ================= TOGGLE =================
  const toggleDropdown = (id) => {
    setOpenId((prev) =>
      prev === id ? null : id
    );
  };

  // ================= SEARCH =================
  const filteredCustomers = useMemo(() => {
    return customers.filter(
      (item) =>
        item.customerName
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        item.email
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        item.phone
          ?.toLowerCase()
          .includes(search.toLowerCase())
    );
  }, [customers, search]);

  return (
    <div className="min-h-screen bg-[#F6F2EA] p-3 sm:p-5 pt-20 lg:pt-2 lg:px-6 text-gray-800 md:pt-16">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">

        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-[#FCB13B]">
            Customers
          </h1>

          <p className="text-gray-500">
            Dashboard / Customers
          </p>
        </div>

        <button
          onClick={fetchCustomers}
          className="w-full sm:w-auto px-5 py-3 bg-[#FCB13B] text-white rounded-xl shadow flex justify-center items-center gap-2"
        >
          <FiRefreshCw />
          Refresh
        </button>
      </div>

      {/* SEARCH */}
      <div className="bg-white p-4 rounded-2xl shadow mb-6">

        <div className="flex items-center border rounded-xl px-3 w-full md:w-[350px]">
          <FiSearch className="text-gray-400 shrink-0" />

          <input
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full p-3 outline-none"
          />
        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[950px] text-black">

            <thead className="bg-black text-white">
              <tr>
                <th className="p-4 text-left">
                  Customer
                </th>

                <th className="p-4 text-left">
                  Email
                </th>

                <th className="p-4 text-left">
                  Phone
                </th>

                <th className="p-4 text-center">
                  Products
                </th>

                <th className="p-4 text-left">
                  Total
                </th>

                <th className="p-4 text-left">
                  Date
                </th>

                <th className="p-4 text-center">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center p-10"
                  >
                    Loading...
                  </td>
                </tr>
              ) : filteredCustomers.length ===
                0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center p-10"
                  >
                    No Customers Found
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((item) => (
                  <Fragment key={item._id}>

                    {/* MAIN ROW */}
                    <tr className="border-t hover:bg-gray-50">

                      <td className="p-4 font-semibold">
                        {item.customerName}
                      </td>

                      <td>{item.email}</td>

                      <td>{item.phone}</td>

                      <td className="text-center">

                        <button
                          onClick={() =>
                            toggleDropdown(
                              item._id
                            )
                          }
                          className="p-2 border rounded-lg text-blue-600 hover:bg-blue-100 transition"
                        >
                          <FiEye />
                        </button>

                      </td>

                      <td>
                        ₹
                        {item.totalAmount ||
                          0}
                      </td>

                      <td>
                        {new Date(
                          item.createdAt
                        ).toLocaleDateString()}
                      </td>

                      <td className="text-center">

                        <button
                          onClick={() =>
                            deleteCustomer(
                              item._id
                            )
                          }
                          className="p-2 border rounded-lg text-red-600 hover:bg-red-100 transition"
                        >
                          <FiTrash2 />
                        </button>

                      </td>

                    </tr>

                    {/* DROPDOWN */}
                    {openId === item._id && (
                      <tr>
                        <td
                          colSpan="7"
                          className="bg-gray-50 p-4"
                        >
                          <div className="bg-white p-5 rounded-2xl shadow">

                            <h2 className="font-bold mb-4">
                              Product Details
                            </h2>

                            <div className="bg-gray-100 p-3 rounded-xl mb-5 text-sm break-words">
                              <b>
                                Address:
                              </b>{" "}
                              {item.address}
                            </div>

                            {/* PRODUCTS */}
                            <div className="space-y-3">

                              {item.products?.map(
                                (p) => (
                                  <div
                                    key={
                                      p._id
                                    }
                                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border rounded-xl p-4"
                                  >

                                    <div className="flex items-center gap-3">

                                      <img
                                        src={
                                          p.image
                                            ? `http://localhost:7000${p.image}`
                                            : "/no-image.png"
                                        }
                                        alt={
                                          p.name
                                        }
                                        className="w-14 h-14 rounded-lg object-cover"
                                      />

                                      <div>

                                        <p className="font-semibold">
                                          {
                                            p.name
                                          }
                                        </p>

                                        <p className="text-sm text-gray-500">
                                          Qty:
                                          {" "}
                                          {
                                            p.qty
                                          }
                                        </p>

                                      </div>

                                    </div>

                                    <div className="font-bold text-blue-600">
                                      ₹
                                      {
                                        p.price
                                      }
                                    </div>

                                  </div>
                                )
                              )}

                            </div>

                          </div>
                        </td>
                      </tr>
                    )}

                  </Fragment>
                ))
              )}

            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
}