import Sidebar from "./comman/Sidebar";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <div className=" bg-[#F6F2EA]">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="lg:pl-22  p-6 bg-[#F6F2EA] flex-1 w-full pt-20 ">
        {children}
      </div>

    </div>
  );
}