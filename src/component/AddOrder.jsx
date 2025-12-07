import React, { useState, useEffect } from "react";

const AddOrder = ({ menuOpen, setMenuOpen, onSave, editOrder, viewOrder }) => {
  const [form, setForm] = useState({
    orderId: "",
    productCode: "",
    customerName: "",
    productName: "",
    customerNumber: "",
    address: "",
    orderPlaced: "",
    status: "Pending",
    Product: null, // store image URL
  });

  const isViewMode = Boolean(viewOrder);

  useEffect(() => {
    if (editOrder) {
      setForm(editOrder);
    } else if (viewOrder) {
      setForm(viewOrder);
    }
  }, [editOrder, viewOrder]);

  const handleChange = (e) => {
    if (isViewMode) return;
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // handle file upload
  const handleFileChange = (e) => {
    if (isViewMode) return;
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file); // preview
      setForm((prev) => ({ ...prev, Product: imageUrl, file })); // keep both preview + file
    }
  };

  const handleSubmit = () => {
    if (isViewMode) {
      setMenuOpen(false);
      return;
    }

    if (!form.customerName || !form.productName) {
      alert("Please fill required fields");
      return;
    }

    onSave(form);
    setMenuOpen(false);
  };

  if (!menuOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

  <div className="bg-white w-[600px] max-h-[90vh] rounded-2xl shadow-lg p-6 overflow-y-auto">
   
    <h2 className="text-xl font-semibold mb-4  pb-2">
      {isViewMode ? "View Order" : editOrder ? "Edit Order" : "Add Order"}
    </h2>

   
    <div className="mt-3">
      <label className="block mb-1 font-medium ">Product Image</label>
      <input
        type="file"
        accept="image/*"
        className="w-full px-4 py-2 rounded-md border border-gray-300 text-sm"
        onChange={handleFileChange}
        disabled={isViewMode}
      />
    </div>

    {form.Product && (
      <div className="flex justify-center my-4">
        <img
          src={form.Product}
          alt="Product"
          className="w-28 h-28 rounded-lg object-cover shadow-md border "
        />
      </div>
    )}

   
    <div className=" ">
      <div className=" mt-3">
        <label className="block mb-1 font-medium">Order ID</label>
        <input
          type="text"
          name="orderId"
          placeholder="Order ID"
          value={form.orderId}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md text-sm"
          disabled={isViewMode}
        />
      </div>

      <div className=" mt-3">
        <label className="block mb-1 font-medium">Product Code</label>
        <input
          type="text"
          name="productCode"
          placeholder="Product Code"
          value={form.productCode}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md text-sm"
          disabled={isViewMode}
        />
      </div>

      <div className=" mt-3">
        <label className="block mb-1 font-medium">Customer Name</label>
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={form.customerName}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md text-sm"
          disabled={isViewMode}
        />
      </div>

      <div className=" mt-3">
        <label className="block mb-1 font-medium">Product Name</label>
        <input
          type="text"
          name="productName"
          placeholder="Product Name"
          value={form.productName}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md text-sm"
          disabled={isViewMode}
        />
      </div>

      <div className=" mt-3">
        <label className="block mb-1 font-medium">Customer Number</label>
        <input
          type="text"
          name="customerNumber"
          placeholder="Customer Number"
          value={form.customerNumber}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md text-sm"
          disabled={isViewMode}
        />
      </div>

      <div className=" mt-3">
        <label className="block mb-1 font-medium">Address</label>
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md text-sm"
          disabled={isViewMode}
        />
      </div>

      <div className=" mt-3">
        <label className="block mb-1 font-medium">Order Date</label>
        <input
          type="date"
          name="orderPlaced"
          value={form.orderPlaced}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md text-sm"
          disabled={isViewMode}
        />
      </div>

      <div className=" mt-3">
        <label className="block mb-1 font-medium">Status</label>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md text-sm"
          disabled={isViewMode}
        >
          <option value="Pending">Pending</option>
          <option value="Delivered">Delivered</option>
          <option value="Processing">Processing</option>
        </select>
      </div>
    </div>

    
    <div className="flex justify-end gap-3 mt-6  pt-3">
      <button
        onClick={() => setMenuOpen(false)}
        className="px-4 py-2 bg-gray-200 rounded-md "
      >
        {isViewMode ? "Close" : "Cancel"}
      </button>
      {!isViewMode && (
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-primary  text-white  rounded-md "
        >
          {editOrder ? "Update" : "Save"}
        </button>
      )}
    </div>
  </div>
</div>

  );
};

export default AddOrder;
