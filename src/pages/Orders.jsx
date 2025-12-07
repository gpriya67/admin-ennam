import React, { useState, useRef, useEffect } from "react";
import { BsFilterLeft } from "react-icons/bs";
import { CiEdit } from "react-icons/ci";
import { IoAddCircleOutline } from "react-icons/io5";
import { MdDeleteOutline } from "react-icons/md";
import AddOrder from "../component/AddOrder";

const Orders = () => {
  const productDetail = [
    {
      id: 1,
      orderId: "#272",
      productCode: "001231",
      customerName: "Tessa Rain",
      productName: "Floral print dress",
      Product: "/assets/kurthi.jpeg",
      customerNumber: "9894823448",
      address: "Anna Nagar 2nd Street, Sipcot",
      orderPlaced: "4/5/25",
      status: "Delivered",
    },
    {
      id: 2,
      orderId: "#273",
      productCode: "001232",
      customerName: "Ava Smith",
      productName: "Kurthi",
      Product: "/assets/kurthi.jpeg",
      customerNumber: "9876543210",
      address: "MG Road, Bangalore",
      orderPlaced: "5/5/25",
      status: "Pending",
    },
    {
      id: 3,
      orderId: "#274",
      productCode: "001233",
      customerName: "John Doe",
      productName: "Shirt",
      Product: "/assets/kurthi.jpeg",
      customerNumber: "9123456780",
      address: "Main Street, Chennai",
      orderPlaced: "6/5/25",
      status: "Processing",
    },
  ];

  const [data, setData] = useState(productDetail);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editOrder, setEditOrder] = useState(null);
  const [viewOrder, setViewOrder] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState(""); // 🔹 New state
  const dropdownRef = useRef(null);

  const handleDelete = (id) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSave = (order) => {
    if (editOrder) {
      setData((prev) =>
        prev.map((item) => (item.id === order.id ? order : item))
      );
    } else {
      setData((prev) => [...prev, { ...order, id: Date.now() }]);
    }
    setMenuOpen(false);
    setEditOrder(null);
    setViewOrder(null);
  };

  const handleAdd = () => {
    setEditOrder(null);
    setViewOrder(null);
    setMenuOpen(true);
  };

  const handleEdit = (order) => {
    setEditOrder(order);
    setViewOrder(null);
    setMenuOpen(true);
  };

  const handleView = (order) => {
    setViewOrder(order);
    setEditOrder(null);
    setMenuOpen(true);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 🔹 Apply filtering + search
  const filteredData = data.filter((item) => {
    const matchesFilter = filter === "All" || item.status === filter;
    const matchesSearch =
      item.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.customerNumber.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-4">
      {/* Search + Add Order */}
      <div className="w-full flex gap-3 items-center">
        <input
          type="text"
          placeholder="Search orders..."
          value={searchTerm} // 🔹 Controlled input
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 rounded-xl border border-gray-300 w-full outline-none"
        />

        <button
          className="px-4 py-2 rounded-md text-nowrap text-white bg-primary font-semibold flex gap-2 items-center"
          onClick={handleAdd}
        >
          <IoAddCircleOutline className="text-lg" />
          Add Orders
        </button>

        {/* Filter Dropdown */}
        <div className="relative inline-block text-left" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg hover:bg-gray-200"
          >
            <BsFilterLeft fontSize={30} className="text-gray-600" />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-10">
              <ul className="py-2">
                {["All", "Pending", "Delivered", "Processing"].map((status) => (
                  <li
                    key={status}
                    onClick={() => {
                      setFilter(status);
                      setIsOpen(false);
                    }}
                    className={`px-4 py-2 cursor-pointer hover:bg-gray-100 ${
                      filter === status ? "bg-gray-100 font-medium" : ""
                    }`}
                  >
                    {status}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow p-4 flex flex-col gap-4 relative cursor-pointer"
              onClick={() => handleView(item)}
            >
              <button
                className="absolute top-3 right-3 bg-red-50 hover:bg-red-100 p-2 rounded-lg z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(item.id);
                }}
              >
                <MdDeleteOutline className="text-red-500" size={18} />
              </button>

              <button
                className="absolute top-3 right-16 bg-green-50 hover:bg-green-100 p-2 rounded-lg z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit(item);
                }}
              >
                <CiEdit className="text-green-500" size={18} />
              </button>

              <div>
                <p className="text-gray-500 text-sm">Order ID</p>
                <p className="text-gray-800 font-medium">{item.orderId}</p>
              </div>

              <hr className="border-gray-200" />

              <div className="flex items-center gap-3">
                <img
                  src={item.Product}
                  alt={item.productName}
                  className="w-14 h-14 rounded-lg object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {item.customerName}
                  </h4>
                  <p className="text-gray-700">{item.customerNumber}</p>
                </div>
              </div>

              <div className="flex flex-col gap-2 mt-2 text-sm">
                <p className="text-gray-600">
                  <span className="font-medium">Address:</span> {item.address}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Order Placed:</span>{" "}
                  {item.orderPlaced}
                </p>
                <p
                  className={`font-semibold ${
                    item.status === "Delivered"
                      ? "text-green-600"
                      : item.status === "Pending"
                      ? "text-yellow-600"
                      : "text-blue-600"
                  }`}
                >
                  {item.status}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-3">
            No orders found.
          </p>
        )}
      </div>

      {menuOpen && (
        <AddOrder
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          onSave={handleSave}
          editOrder={editOrder}
          viewOrder={viewOrder}
        />
      )}
    </div>
  );
};

export default Orders;
