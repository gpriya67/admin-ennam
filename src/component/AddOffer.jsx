import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const AddOffer = () => {
  const navigate = useNavigate();
  const location = useLocation();


  const [form, setForm] = useState({
    type: "discount",
    title: "",
    code: "",
    expiry: "",
    off: "",
    category: "Wedding",
    image: null,
    id: null, 
  });

  useEffect(() => {
    if (location.state?.newOffer) {
      const offer = location.state.newOffer;
      setForm({
        type: offer.type || "discount",
        title: offer.offer || offer.title || "",
        code: offer.code || "",
        expiry: offer.expiry || "",
        off: offer.off || "",
        category: offer.category || "Wedding",
        image: offer.image || offer.icon || null,
        id: offer.id || null,
      });
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm((prev) => ({ ...prev, image: URL.createObjectURL(file) }));
    }
  };

  const handleSave = () => {
    if (!form.title) {
      alert("Enter title");
      return;
    }

   
    navigate("/offers", { state: { newOffer: form } });
  };

  return (
    <div className="min-h-screen p-6">
      <div className="bg-white rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          {form.id ? "Edit Offer" : "Add New Offer"}
        </h2>

        <div className="space-y-5">
         
          <div>
            <label className="block mb-2 font-medium">Offer Type</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="border p-2 rounded-md w-full"
            >
              <option value="discount">Discount</option>
              <option value="gift">Gift</option>
            </select>
          </div>

         
          <div className="border border-dashed border-gray-400 p-10 rounded-md flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50 relative">
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
            <label htmlFor="file-upload" className="flex flex-col items-center cursor-pointer">
              <span className="text-gray-600 font-medium">
                {form.image ? "Change File" : "Upload Your File Here"}
              </span>
            </label>
            {form.image && (
              <img src={form.image} alt="preview" className="mt-3 w-40 h-40 object-cover rounded-md" />
            )}
          </div>

         
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Offer Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="rounded-md px-4 py-2 border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

         
          {form.type === "discount" && (
            <>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">Code</label>
                <input
                  type="text"
                  name="code"
                  value={form.code}
                  onChange={handleChange}
                  className="rounded-md px-4 py-2 border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">Expiry</label>
                <input
                  type="date"
                  name="expiry"
                  value={form.expiry}
                  onChange={handleChange}
                  className="rounded-md px-4 py-2 border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">Discount</label>
                <input
                  type="text"
                  name="off"
                  value={form.off}
                  onChange={handleChange}
                  className="rounded-md px-4 py-2 border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </>
          )}

         
          {form.type === "gift" && (
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">Category</label>
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="rounded-md px-4 py-2 border border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          )}
        </div>

       
        <div className="flex justify-end mt-8 gap-4">
          <button
            className="px-5 py-2 rounded-md border border-gray-300 text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
            onClick={() => navigate("/offers")}
          >
            Cancel
          </button>
          <button
            className="px-5 py-2 rounded-md text-sm font-medium bg-primary text-white shadow hover:bg-primary/90 transition"
            onClick={handleSave}
          >
           {form.id ? "Update" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddOffer;
