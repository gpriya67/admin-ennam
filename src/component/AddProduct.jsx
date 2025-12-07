import React, { useState, useEffect, useRef } from "react";
import { BsFilterLeft } from "react-icons/bs";
import { IoAddCircleOutline } from "react-icons/io5";
import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { useLocation, useNavigate } from "react-router-dom";

const AddProduct = () => {
  const location = useLocation();
  const navigate = useNavigate();

const productDetail = [
  {
    id: 1,
    productCode: "001231",
    productName: "Floral print dress",
    Product: "/assets/kurthi.jpeg",
    onBoardingDate: "Wed, 17 April, 2024",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    variantImages: [],
    avaliable: true,
    price: "₹ 3000",
    quantity: 10,
    productDetail: "A beautiful floral dress",
    materialCare: "Hand wash only",
    modelHeight: "5.6",
    variants: [
      {
        id: 1,
        colors: ["red", "blue", "yellow"], // array of colors
        price: 3000,
        salePrice: 2800,
        images: ["/assets/im1.jpeg", "/assets/im2.jpeg", "/assets/im3.jpeg"],
      },
      {
        id: 2,
        colors: ["green", "black"],
        price: 3200,
        salePrice: 2900,
        images: ["/assets/im4.jpeg", "/assets/im5.jpeg"],
      },
    ],
  },
  {
    id: 2,
    productCode: "001232",
    productName: "Kurthi",
    Product: "/assets/kurthi.jpeg",
    onBoardingDate: "Mon, 20 May, 2024",
    sizes: ["S", "M", "L"],
    variantImages: [],
    avaliable: false,
    price: "₹ 2500",
    quantity: 5,
    productDetail: "Stylish kurthi",
    materialCare: "Dry clean",
    modelHeight: "5.4",
    variants: [
      {
        id: 1,
        colors: ["red", "blue", "yellow"],
        price: 2500,
        salePrice: 2000,
        images: ["/assets/im1.jpeg", "/assets/im2.jpeg"],
      },
    ],
  },
];


  const [data, setData] = useState(productDetail);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [menuOpen,setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const options = [
    { value: "all", label: "All Products" },
    { value: "instock", label: "In Stock" },
    { value: "outofstock", label: "Out of Stock" },
  ];

 useEffect(() => {
    const newData = location.state?.newData;
    if (!newData) return;

    // Convert variant images to URL
    const variants = newData.variants?.map((v) => ({
      ...v,
      images: v.images?.map((img) => (typeof img === "string" ? img : URL.createObjectURL(img))) || [],
    })) || [];

    const product = {
      ...newData,
      Product: newData.image
        ? typeof newData.image === "string"
          ? newData.image
          : URL.createObjectURL(newData.image)
        : null,
      variantImages: Array.isArray(newData.variantImages)
        ? newData.variantImages.map((img) =>
            typeof img === "string" ? img : URL.createObjectURL(img)
          )
        : [],
      variants, // ✅ include variant details here
    };

    setData((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev.map((p) => (p.id === product.id ? product : p))
        : [...prev, product]
    );
  }, [location.state]);

  const handleDelete = (id) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredData = data.filter((item) => {
    const matchesFilter =
      filter === "instock"
        ? item.avaliable
        : filter === "outofstock"
        ? !item.avaliable
        : true;

    const matchesSearch =
      item.productName.toLowerCase().includes(search.toLowerCase()) ||
      item.productCode.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div>
      {/* Search & Add */}
      <div className="w-full flex gap-3 items-center">
        <div className="w-full">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 rounded-xl border border-gray-300 w-full outline-none"
          />
        </div>

        <button
          className="px-4 py-2 rounded-md border text-nowrap text-white bg-black font-semibold flex gap-2"
          onClick={() => navigate("/productDetail")}
        >
          <IoAddCircleOutline className="text-lg mt-1" />
          Add Product
        </button>

        <div className="relative ml-auto">
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border bg-white shadow-sm hover:bg-gray-100"
          >
            <div className=" flex gap-2 text-nowrap">
              <BsFilterLeft fontSize={22} className="text-gray-600" />
              <span className="text-[12px] text-gray-700 capitalize">
                {options.find((o) => o.value === filter)?.label}
              </span>
            </div>
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-10">
              <ul className="py-1">
                {options.map((option) => (
                  <li
                    key={option.value}
                    onClick={() => {
                      setFilter(option.value);
                      setOpen(false);
                    }}
                    className={`px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 ${
                      filter === option.value ? "bg-gray-200 font-medium" : ""
                    }`}
                  >
                    {option.label}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow p-4 flex flex-col gap-4 relative"
            >
              {/* Delete & Edit */}
              <button
                className="absolute top-3 right-3 bg-red-50 hover:bg-red-100 p-2 rounded-lg"
                onClick={() => handleDelete(item.id)}
              >
                <MdDeleteOutline className="text-red-500" size={18} />
              </button>
              <button
                className="absolute top-3 right-16 bg-green-50 hover:bg-green-100 p-2 rounded-lg"
                onClick={() =>
                  navigate("/productDetail", {
                    state: { product: item, mode: "edit" },
                  })
                }
              >
                <CiEdit className="text-green-500" size={18} />
              </button>

              {/* Product Info */}
              <div>
                <p className="text-gray-500 text-sm">Listed on</p>
                <p className="text-gray-800 font-medium">{item.onBoardingDate}</p>
              </div>

              <hr className="border-gray-200" />

              <div
                className="flex items-center gap-3 cursor-pointer"
                onClick={() =>
                  navigate("/productDetail", {
                    state: { product: item, mode: "view" },
                  })
                }
              >
                {item.Product && (
                  <img
                    src={item.Product}
                    alt={item.productName}
                    className="w-14 h-14 rounded-lg object-cover"
                  />
                )}
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {item.productName}
                  </h4>
                  <p className="text-gray-700">{item.price}</p>
                </div>
              </div>

              <div className=" flex justify-end">
                <button className=" rounded-md px-2 py-1 border border-gray-300 text-sm" onClick={() =>setMenuOpen(!menuOpen)}>View</button>
              </div>

             
              {item.variantImages?.length > 0 && (
                <div className="flex gap-2 flex-wrap mt-2">
                  {item.variantImages.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt="variant"
                      className="w-12 h-12 rounded-lg object-cover border"
                    />
                  ))}
                </div>
              )}
              

             
              <div>
  {menuOpen && item?.variants?.length > 0 && (
    <div className="mt-2">
      <h5 className="text-gray-700 font-medium mb-1">Variants:</h5>
      {item.variants.map((v, i) => (
        <div
          key={i}
          className="flex gap-3 items-center flex-wrap bg-gray-50 p-2 rounded-lg"
        >
          <span className="text-sm">
            Price: <span className="line-through text-red-500">₹{v.price}</span>
          </span>
          <span className="text-sm">Sale: ₹{v.salePrice}</span>
          <span className="text-sm">Colors: {v.colors.join(", ")}</span>
          <div className="flex gap-1">
            {v.images.map((img, j) => (
              <img
                key={j}
                src={img}
                alt="variant"
                className="w-8 h-8 rounded-md border"
              />
            ))}
          </div> 
           <div className="flex justify-between items-center mt-2">
                <div className="flex gap-2 flex-wrap">
                  {item.sizes?.map((size, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-sm bg-gray-200 text-gray-600"
                    >
                      {size}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col items-center mt-4 gap-1">
                  <label className="relative inline-flex cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={item.avaliable}
                      onChange={() =>
                        setData((prev) =>
                          prev.map((p) =>
                            p.id === item.id
                              ? { ...p, avaliable: !p.avaliable }
                              : p
                          )
                        )
                      }
                    />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-green-500 relative after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all peer-checked:after:translate-x-full" />
                  </label>
                  <span className="text-xs font-medium text-gray-700">
                    {item.avaliable ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
              </div>
        </div>
      ))}
    </div>
  )}
</div>

 
             
             
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 mt-6">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
};

export default AddProduct;
