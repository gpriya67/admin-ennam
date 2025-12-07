
import { LuUpload } from "react-icons/lu";
import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MdOutlineCancel } from "react-icons/md";
import toast, { Toaster } from "react-hot-toast";

const ProductDetail = () => {
    const [users] = useState([
      { _id: 1, name: "Men", icon: "/assets/download.jpeg" },
      { _id: 2, name: "Women", icon: "/assets/womens.jpeg" },
      { _id: 3, name: "Kids", icon: "/assets/kit.jpeg" },
    ]);
  
    // Categories
    const [categories] = useState([
      { _id: 1, userId: 1, name: "Shirts" },
      { _id: 2, userId: 1, name: "Pants" },
      { _id: 3, userId: 2, name: "Saree" },
      { _id: 4, userId: 3, name: "Toys" },
    ]);
  
    // Product Types
    const [products] = useState([
      { _id: 1, categoryId: 1, name: "Formal Shirt" },
      { _id: 2, categoryId: 1, name: "Casual Shirt" },
      { _id: 3, categoryId: 2, name: "Jeans" },
      { _id: 4, categoryId: 3, name: "Silk Saree" },
      { _id: 5, categoryId: 4, name: "Lego Set" },
    ]);
  
  const varientItem = [
    {
      id: 1,
      color: ["red", "blue", "yellow", "green"],
      size: ["XL", "S", "M"],
      price: 1000,
      salePrice: 999,
      imageVarient: [
        "/assets/im1.jpeg",
        "/assets/im2.jpeg",
        "/assets/im3.jpeg",
        "/assets/im4.jpeg",
      ],
    },
  ];

  const [productData, setProductData] = useState({
    productName: "",
    onBoardingDate: new Date().toDateString(),
    productDetail: "",
    materialCare: "",
    price: "",
    modelHeight: "",
    quantity: "",
    sizes: [],
    image: null,
    variantImages: [],
    avaliable: false,
    variants: [],
  });

  const navigate = useNavigate();
  const location = useLocation();
  const [preview, setPreview] = useState(null);
  const [preViewMultiple, setPreViewMultiple] = useState([]);
  const mode = location.state?.mode || "add";
  const productToEdit = location.state?.product || null;
  const fileInputRef = useRef(null);
  const isViewMode = mode === "view";
  const [menuOpen, setMenuOpen] = useState(false);
  const [varientData, setVarientData] = useState(varientItem);
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);
   const [formData, setFormData] = useState({
     price: "",
     salePrice: "",
     colors: "",
     images: [],
     previewImages: [],
   });

   

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name);
    console.log(value);
    setProductData({ ...productData, [name]: value });
  };

  const handleImageChange = (e) => {
    const files = e.target.files[0];
    console.log(files);
    if (files) {
      setProductData({ ...productData, image: files });
    }
    setPreview(URL.createObjectURL(files));
  };

  /*  const handleMultipleImageUpload = (e) => {
    const files = [...e.target.files]; 
    if (files.length > 0) {
      setProductData({
        ...productData,
        variantImages: [...productData.variantImages, ...files],
      });
      setPreViewMultiple([
        ...preViewMultiple,
        ...files.map((f) => URL.createObjectURL(f)),
      ]);
    }
  }; */

  const handleMultipleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreViewMultiple((prev) => [...prev, ...urls]);
  };

  const handleSizeToggle = (size) => {
    const sizes = productData.sizes.includes(size)
      ? productData.sizes.filter((s) => s !== size)
      : [...productData.sizes, size];
    setProductData({ ...productData, sizes });
  };

  const handleSave = () => {
  const newData = {
    id: productToEdit?.id || Date.now(),
    ...productData,
    variants: Array.isArray(productData.variants) ? productData.variants : [],
  };

  navigate("/product", { state: { newData } });
  };

/*   useEffect(() => {
    if (!productToEdit) return;
    setProductData(productToEdit);
    if (productToEdit.image) {
      setPreview(
        typeof productToEdit.image === "string"
          ? productToEdit.image
          : URL.createObjectURL(productToEdit.image)
      );
    } else if (productToEdit.product) {
      setPreview(productToEdit.product);
    }
  }, [productToEdit]); */


    useEffect(() => {
    if (!productToEdit) return;
    setProductData(productToEdit);
    if (productToEdit.image) {
      setPreview(
        typeof productToEdit.image === "string"
          ? productToEdit.image
          : URL.createObjectURL(productToEdit.image)
      );
    } else if (productToEdit.product) {
      setPreview(productToEdit.product);
    }
  }, [productToEdit]);

  const handleCancel = () => {
    setPreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCancelMultiple = (index) => {
    const updated = preViewMultiple.filter((_, i) => i !== index);
    setPreViewMultiple(updated);
  };
  const openFilePicker = () => {
    fileInputRef.current.click();
  };

  const handleAdd = () => {
const { price, salePrice, colors, images } = formData;

  if (!price || !salePrice || !colors || images.length === 0) {
    alert("Please fill all fields and upload images");
    return;
  }

  const newVariant = {
    id: Date.now(),
    price,
    salePrice,
    colors: colors.split(",").map((c) => c.trim()),
    images,
  };

  setProductData((prev) => ({
    ...prev,
    // ✅ Ensure variants is always an array
    variants: Array.isArray(prev.variants)
      ? [...prev.variants, newVariant]
      : [newVariant],
  }));

  // Reset form
  setFormData({
    price: "",
    salePrice: "",
    colors: "",
    images: [],
    previewImages: [],
  });

  setMenuOpen("");
    
  };


  const handleChangeFile = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? Array.from(files) : value,
    });
  };

  const filteredCategories = selectedUser
    ? categories.filter((c) => c.userId === selectedUser._id)
    : [];

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.categoryId === selectedCategory._id)
    : [];

  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <div className="w-full  border-gray-200 px-4 py-4 bg-secondary rounded-md">
        <h2 className="text-lg font-semibold text-gray-800">
          Product Specification
        </h2>
      </div>

              <div className="w-full grid grid-cols-1  gap-5 mt-5">
        <div>
          <label className="cursor-pointer p-10 border-2 border-dotted w-full border-gray-300 rounded-lg flex gap-2 flex-col  text-gray-600 hover:border-gray-500 hover:text-gray-800 font-bold">
            Upload Product Image
            {!isViewMode && (
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            )}
            {preview && (
              <div className=" relative inline-block mt-3">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-20 h-20 object-cover rounded-md "
                />

                <button
                  type="button"
                  className="absolute -top-2 left-16 bg-white rounded-full shadow p-1"
                >
                  <MdOutlineCancel
                    fontSize={20}
                    className="text-gray-500 hover:text-red-500"
                    onClick={handleCancel}
                  />
                </button>
              </div>
            )}
          </label>
        </div>

        <div>
        {/*   <div className="w-full">
           <label className="cursor-pointer p-10 border-2 border-dotted w-full border-gray-300 rounded-lg flex flex-col text-gray-600 hover:border-gray-500 hover:text-gray-800 font-bold">
      <span className="flex">Upload Product Varient</span>

      {preViewMultiple.length > 0 && (
        <div className="flex  items-start justify-start gap-3 mt-3">
          
          {preViewMultiple.map((src, idx) => (
            <div key={idx} className="relative inline-block mt-3 rounded-md">
              <img
                src={src}
                alt="preview"
                className="w-20 h-20 object-cover rounded-md"
              />
              <button
                type="button"
                className="absolute -top-2 left-16 bg-white rounded-full shadow p-1"
              >
                <MdOutlineCancel
                  fontSize={20}
                  className="text-gray-500 hover:text-red-500"
                  onClick={() => handleCancelMultiple(idx)}
                />
              </button>
               
            </div>
          
          ))}
           <img
          src="/assets/icon.png"
          alt="Upload Icon"
          className="w-20 h-20 object-cover rounded-md mt-3"
          onClick={openFilePicker}
        />
        </div>
        
      )}

      <div className="flex gap-3 mt-3">
       
        <input
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          ref={fileInputRef}
          onChange={handleMultipleImageUpload}
        />

        
        
      </div>
    </label>
          </div> */}
        </div>
      </div>  

      <div className="mt-8 space-y-6">
        <div>
          <label className="block mb-1 font-semibold">Product Name</label>
          <input
            type="text"
            placeholder="Enter name of the product"
            onChange={handleChange}
            value={productData.productName}
            readOnly={isViewMode}
            name="productName"
            className="px-4 py-2 rounded-md border border-gray-300 w-full outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className=" flex justify-between gap-5">
         <div className="mb-4 w-full">
        <label className="block mb-1 font-medium">Select User</label>
        <select
          className="w-full p-2 border border-gray-300 rounded"
          value={selectedUser?._id || ""}
          onChange={(e) => {
            const user = users.find((u) => u._id === Number(e.target.value));
            setSelectedUser(user || null);
            setSelectedCategory(null);
            setSelectedProduct(null);
          }}
        >
          <option value="">-- Select User --</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name}
            </option>
          ))}
        </select>
      </div>

     
      <div className="mb-4 w-full">
        <label className="block mb-1 font-medium">Select Category</label>
        <select
          className="w-full p-2 border border-gray-300 rounded"
          value={selectedCategory?._id || ""}
          onChange={(e) => {
            const cat = categories.find(
              (c) => c._id === Number(e.target.value)
            );
            setSelectedCategory(cat || null);
            setSelectedProduct(null);
          }}
          disabled={!selectedUser}
        >
          <option value="">-- Select Category --</option>
          {filteredCategories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

     
      <div className="mb-4 w-full">
        <label className="block mb-1 font-medium">Select Product Type</label>
        <select
          className="w-full p-2 border border-gray-300 rounded"
          value={selectedProduct?._id || ""}
          onChange={(e) => {
            const prod = products.find(
              (p) => p._id === Number(e.target.value)
            );
            setSelectedProduct(prod || null);
          }}
          disabled={!selectedCategory}
        >
          <option value="">-- Select Product --</option>
          {filteredProducts.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-semibold">Product Detail</label>
            <textarea
              placeholder="Enter Product Detail"
              value={productData.productDetail}
              name="productDetail"
              onChange={handleChange}
              readOnly={isViewMode}
              className="px-4 py-2 rounded-md border border-gray-300 w-full outline-none h-28 focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Material & Care</label>
            <textarea
              placeholder="Enter Material & Care"
              value={productData.materialCare}
              name="materialCare"
              onChange={handleChange}
              readOnly={isViewMode}
              className="px-4 py-2 rounded-md border border-gray-300 w-full outline-none h-28 focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-semibold">Model Height</label>
            <input
              type="number"
              placeholder="Enter Model Height"
              onChange={handleChange}
              value={productData.modelHeight}
              readOnly={isViewMode}
              name="modelHeight"
              className="px-4 py-2 rounded-md border border-gray-300 w-full outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          {/*  <div>
            <label className="block mb-1 font-semibold">Avaliable</label>
            <input
              type="text"
              placeholder="Enter avaliable"
              onChange={handleChange}
              value={productData.avaliable}
              name="modelHeight"
              className="px-4 py-2 rounded-md border border-gray-300 w-full outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div> */}

          <div>
            <label className="block font-medium">Availability</label>
            <label className="relative inline-flex cursor-pointer mt-2">
              <input
                type="checkbox"
                className="sr-only peer"
                disabled={isViewMode}
                checked={productData.avaliable}
                onChange={() =>
                  setProductData((prev) => ({
                    ...prev,
                    avaliable: !prev.avaliable,
                  }))
                }
              />
              <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-green-500 relative after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all peer-checked:after:translate-x-full" />
            </label>
            <p className="mt-1 text-sm text-gray-700" readOnly={isViewMode}>
              {productData.avaliable ? "In Stock" : "Out of Stock"}
            </p>
          </div>

          {/*  <div>
            <label className="block mb-1 font-semibold">Model Size</label>
            <input
              type="text"
              placeholder="Enter Model Size"
              value={productData.sizes}
              name="sizes"
              onChange={handleChange}
              className="px-4 py-2 rounded-md border border-gray-300 w-full outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div> */}
        </div>

        {/*  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Fabric Type",
            "Hemline",
            "Textile Thread",
            "Length",
            "Main Trend",
            "Neck Type",
          ].map((label, idx) => (
            <div key={idx}>
              <label className="block mb-1 font-semibold">{label}</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-md text-gray-500 focus:border-primary focus:ring-1 focus:ring-primary">
                <option>{label}</option>
                <option>Type -1</option>
                <option>Type -2</option>
              </select>
            </div>
          ))}
        </div> */}

        {/* <div className="w-full md:w-1/2">
          <label className="block mb-1 font-semibold">Occasion</label>
          <select className="w-full px-4 py-2 border border-gray-300 rounded-md text-gray-500 focus:border-primary focus:ring-1 focus:ring-primary">
            <option>Occasion</option>
            <option>Type -1</option>
            <option>Type -2</option>
          </select>
        </div> */}
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between px-4 py-4 bg-secondary rounded-md ">
          <h2 className="text-lg font-semibold text-gray-800">
            Product Variants
          </h2>
          <button
            className="rounded-md px-4 py-2 border bg-primary text-white whitespace-nowrap hover:bg-primary/90"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Add Variant
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div>
            <label className="block mb-2 font-semibold">Product Price</label>
            <input
              type="text"
              placeholder="Enter Price"
              value={productData.price}
              onChange={handleChange}
              name="price"
              readOnly={isViewMode}
              className="px-4 py-2 rounded-md border border-gray-300 w-full outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block mb-2 font-semibold">Product Quanity</label>
            <input
              type="number"
              placeholder="Enter Quanity"
              value={productData.quantity}
              onChange={handleChange}
              name="quantity"
              readOnly={isViewMode}
              className="px-4 py-2 rounded-md border border-gray-300 w-full outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

         <div className="mt-5">
  {productData.variants.length === 0 ? (
    <p className="text-gray-500 italic">No variants added yet.</p>
  ) : (
    <div className="grid md:grid-cols-2 gap-4">
      {productData.variants.map((variant) => (
        <div
          key={variant.id}
          className="border border-gray-200 rounded-xl shadow-sm p-4 bg-white hover:shadow-lg transition-shadow"
        >
          <div className="flex justify-between items-center mb-2">
            <div className="text-gray-800 font-semibold">
              <p>
                Price: <span className="line-through text-red-500">₹{variant.price}</span>
              </p>
              <p>
                Sale: <span className="text-green-600 font-bold">₹{variant.salePrice}</span>
              </p>
            </div>
          </div>

          <p className="text-gray-700 mb-2">
            <span className="font-semibold">Colors:</span> {variant.colors.join(", ")}
          </p>

          <div className="flex flex-wrap gap-2 mt-2">
            {variant.images.map((img, idx) => (
              <img
                key={idx}
                src={URL.createObjectURL(img)}
                alt="variant"
                className="w-24 h-24 object-cover rounded-lg border border-gray-200 shadow-sm"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )}
</div>

     {menuOpen && (
  <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-20 z-50">
    <div className="bg-white p-6 rounded-2xl w-full max-w-md relative shadow-lg">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Add Variant</h2>

      {/* Price */}
      <input
        type="number"
        placeholder="Price"
        name="price"
        value={formData.price}
        onChange={handleChangeFile}
        className="w-full p-3 border border-gray-300 mb-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />

      {/* Sale Price */}
      <input
        type="number"
        placeholder="Sale Price"
        name="salePrice"
        value={formData.salePrice}
        onChange={handleChangeFile}
        className="w-full p-3 border border-gray-300 mb-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />

      {/* Colors */}
      <input
        type="text"
        placeholder="Colors e.g. Red,Blue"
        name="colors"
        value={formData.colors}
        onChange={handleChangeFile}
        className="w-full p-3 border border-gray-300 mb-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />

      {/* Images */}
      <input
        type="file"
        name="images"
        multiple
        onChange={(e) => {
          handleChangeFile(e);
          // Generate preview URLs
          const files = Array.from(e.target.files);
          const previews = files.map((file) => URL.createObjectURL(file));
          setFormData((prev) => ({ ...prev, previewImages: previews }));
        }}
        className="w-full mb-3"
      />

      {/* Image Preview */}
      {formData.previewImages && formData.previewImages.length > 0 && (
        <div className="flex gap-2 flex-wrap mb-4">
          {formData.previewImages.map((img, i) => (
            <img
              key={i}
              src={img}
              alt="preview"
              className="w-20 h-20 object-cover rounded-lg border border-gray-300 shadow-sm"
            />
          ))}
        </div>
      )}

      {/* Sizes */}
      <div className="flex flex-wrap gap-2 mb-4">
        {["XS", "S", "M", "L", "XL"].map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => handleSizeToggle(size)}
            className={`px-4 py-1 rounded-full text-sm font-medium transition ${
              productData.sizes.includes(size)
                ? "bg-blue-500 text-white shadow"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {size}
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <button
          onClick={() => setMenuOpen(false)}
          className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
        >
          Cancel
        </button>
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Add Variant
        </button>
      </div>
    </div>
  </div>
)}


        {!isViewMode && (
          <div className="flex justify-end gap-4 w-full mt-6">
            <button className="rounded-md px-5 py-2 text-gray-600 bg-gray-200 font-medium hover:bg-gray-300">
              Cancel
            </button>
            <button
              className="rounded-md px-5 py-2 bg-primary text-white font-medium hover:bg-primary/90"
              onClick={handleSave}
            >
              Save
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail; 