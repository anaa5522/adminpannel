"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line, Doughnut } from "react-chartjs-2";
import axios from "axios";
import { useEffect, useState, useMemo } from "react";

import {
  FiSearch,
  FiPackage,
  FiTruck,
  FiUsers,
} from "react-icons/fi";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const [orders, setOrders] = useState([]);

  // FETCH ORDERS
  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:7000/api/orders");
      if (res.data.success) setOrders(res.data.orders || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // STATS
  const totalOrders = orders.length;
  const delivered = orders.filter(o => o.status === "Delivered").length;
  const shipped = orders.filter(o => o.status === "Processing").length;
  const pending = orders.filter(o => o.status === "Pending").length;

  const customers = new Set(orders.map(o => o.email)).size;

  const cards = [
    { title: "Product Orders", value: totalOrders, icon: <FiPackage size={22} /> },
    { title: "Delivered", value: delivered, icon: <FiTruck size={22} /> },
    { title: "Shipped", value: shipped, icon: <FiTruck size={22} /> },
    { title: "Customer", value: customers, icon: <FiUsers size={22} /> },
  ];

  // LINE CHART DATA
  const last7Days = useMemo(() => {
    const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const result = new Array(7).fill(0);

    orders.forEach(o => {
      const d = new Date(o.createdAt).getDay();
      result[d] += o.totalAmount;
    });

    return { days, result };
  }, [orders]);

  const lineData = {
    labels: last7Days.days,
    datasets: [
      {
        label: "Sales",
        data: last7Days.result,
        borderColor: "#22c55e",
        backgroundColor: "#22c55e",
        tension: 0.5,
        fill: false,
        pointRadius: 0,
      },
    ],
  };

  const doughnutData = {
    labels: ["Delivered", "Processing", "Pending"],
    datasets: [
      {
        data: [delivered, shipped, pending],
        backgroundColor: ["#22c55e", "#facc15", "#ef4444"],
        borderWidth: 0,
        
        cutout: "70%",
      },
    ],
  };

  // TOP SELLING PRODUCTS (FROM ORDERS)
  const topProducts = useMemo(() => {
    const map = {};

    orders.forEach(order => {
      order.products?.forEach(p => {
        if (!map[p.name]) {
          map[p.name] = {
            name: p.name,
            qty: 0,
            image: p.image,
            price: p.price,
          };
        }
        map[p.name].qty += p.qty;
      });
    });

    return Object.values(map).sort((a, b) => b.qty - a.qty).slice(0, 4);
  }, [orders]);

  return (
  <div className="min-h-screen w-full bg-[#F6F2EA] pt-20 lg:pt-2  md:pt-20">

    {/* HEADER */}
    <div className="bg-white text-black p-4 rounded-2xl shadow-sm mb-6">
      <div className="flex items-center gap-3 px-4 py-3 w-full sm:w-[350px] border rounded-xl">
        <FiSearch />
        <input
          className="w-full outline-none"
          placeholder="Search..."
        />
      </div>
    </div>

    {/* CARDS */}
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">

      {cards.map((item, i) => (
        <div
          key={i}
          className="bg-[#FCB13B] text-white p-5 rounded-2xl shadow-sm"
        >
          <div className="flex items-center gap-4">

            <div className="p-3 bg-black rounded-xl">
              {item.icon}
            </div>

            <div>
              <h3 className="text-sm sm:text-base">
                {item.title}
              </h3>

              <h2 className="text-2xl font-bold">
                {item.value}
              </h2>
            </div>

          </div>
        </div>
      ))}

    </div>

    {/* CHARTS */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">

      {/* LINE CHART */}
      <div className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-3xl shadow-sm">

        <h2 className="font-bold text-[#FCB13B] mb-4 text-lg">
          Product Sales Scenario
        </h2>

        <div className="h-[250px] sm:h-[320px]">
          <Line
            data={lineData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
            }}
          />
        </div>

      </div>

      {/* DOUGHNUT */}
      <div className="bg-white p-4 sm:p-6 rounded-3xl shadow-sm">

        <h2 className="font-bold text-[#FCB13B] mb-4 text-lg">
          Activity Allocation
        </h2>

        <div className="h-[250px] sm:h-[260px]">
          <Doughnut
            data={doughnutData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: "bottom",
                  labels: {
                    usePointStyle: true,
                    pointStyle: "circle",
                    padding: 20,
                  },
                },
              },
            }}
          />
        </div>

      </div>

    </div>

    {/* TOP PRODUCTS */}
    <div className="bg-white p-4 sm:p-6 rounded-3xl shadow-sm">

      <h2 className="text-lg sm:text-xl font-bold mb-5 text-[#FCB13B]">
        Top Selling Products
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full min-w-[500px]">

          <thead>
            <tr className="text-left text-black border-b">
              <th className="pb-3">Product</th>
              <th className="pb-3">Qty Sold</th>
              <th className="pb-3">Price</th>
            </tr>
          </thead>

          <tbody>

            {topProducts.map((p, i) => (
              <tr
                key={i}
                className="border-b text-black"
              >
                <td className="py-4">

                  <div className="flex items-center gap-3">

                    <img
                      src={`http://localhost:7000${p.image}`}
                      className="w-12 h-12 rounded-xl object-cover"
                      alt={p.name}
                    />

                    <span className="font-medium">
                      {p.name}
                    </span>

                  </div>

                </td>

                <td>{p.qty}</td>

                <td className="font-semibold">
                  ₹{p.price}
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>

  </div>
);
}