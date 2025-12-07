import React, { useState, useEffect, useRef } from "react";
import { BsFilterLeft } from "react-icons/bs";
import { IoAddCircleOutline } from "react-icons/io5";
import { MdDeleteOutline } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Product = () => {
  

const productDetail = [
  {
    id: 1,
    productCode: "001231",
    productName: "Floral print dress",
    Product: "/assets/im3.jpeg",
    onBoardingDate: "Wed, 17 April, 2024",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    variantImages: [],
    avaliable: true,
    price: "₹ 3000",
    quantity: 10,
    productDetail: "A beautiful floral dress",
    modelHeight: "5.6",
    sizeFit: "Semi-fit, the model (height 5'8) is wearing a size S",
    materialCare: "Cotton, Machine-wash",
    productSpecification: [
      {
        id: 2,
        fabric: "Hemiline",
        knitOrWoven: "Length",
        woven: "Maxi",
        mainTrend: "Neck",
        bohemian: "V-Neck",
      },
    ],
    variants: [
      
      {
        id: 3,
        colors: ["green", "black"],
        price: 3200,
        salePrice: 2900,
        images: ["/assets/im1.jpeg", "/assets/im2.jpeg",'/assets/im3.jpeg','/assets/im4.jpeg'],
      },
    ],
  },
  {
    id: 4,
    productCode: "001232",
    productName: "Kurthi",
    Product: "/assets/r3.jpeg",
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
        id: 5,
        colors: ["red", "blue", "yellow"],
        price: 2500,
        salePrice: 2000,
        images: ["/assets/r1.jpeg", "/assets/r2.jpeg",'/assets/r3.jpeg','/assets/r4.jpeg'],
      },
    ],
  },

    {
    id: 6,
    productCode: "001232",
    productName: "Kurthi",
    Product: "/assets/g1.jpeg",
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
        id: 7,
        colors: ["red", "blue", "yellow"],
        price: 2500,
        salePrice: 2000,
        images: ["/assets/g1.jpeg", "/assets/g2.jpeg",'/assets/g3.jpeg','/assets/g4.jpeg'],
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

  const location = useLocation();
  const navigate = useNavigate();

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
      variants, 
    };

    setData((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev.map((p) => (p.id === product.id ? product : p))
        : [...prev, product]
    );
  }, [location.state]);

  const handleDelete = (id) => {
  const updatedData = data.filter((item) => item.id !== id);
  setData(updatedData);
  toast.success('product delete Successfully')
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

      
   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
  {filteredData.length > 0 ? (
    filteredData.map((item) => (
      <div
        key={item.id}
        className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-5 relative flex flex-col"
      >
      
        <div className="absolute top-3 right-3 flex gap-2">
         {/*  <button
            className="bg-green-50 hover:bg-green-100 p-2 rounded-lg shadow-sm"
             onClick={() => navigate('/productDetail', {state: { product : item,mode:'edit'}})}
         

                 
          >
            <CiEdit className="text-green-500" size={18} />
          </button> */}

            <button
                className="bg-green-50 hover:bg-green-100 p-2 rounded-lg shadow-sm"
                onClick={() => navigate("/productDetail", { state: { product: item,mode:'edit'}})}
              >
                <CiEdit className="text-green-500" size={18} />
              </button>
          <button
            className="bg-red-50 hover:bg-red-100 p-2 rounded-lg shadow-sm"
            onClick={() => handleDelete(item.id)}
          >
            <MdDeleteOutline className="text-red-500" size={18} />
          </button>
        </div>

        {/* Product Image */}
        <div
          className="cursor-pointer"
          onClick={() =>
            navigate("/productAvaliable", {
              state: { product: item, mode: "view" },
            })
          }
        >
          <img
            src={item.Product}
            alt={item.productName}
            className="w-full h-48 object-cover rounded-xl mb-4"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col flex-1">
          <h4 className="font-semibold text-lg text-gray-900 mb-1">
            {item.productName}
          </h4>
          <p className="text-gray-700 font-medium mb-2">{item.price}</p>
          <p className="text-xs text-gray-500 mb-3">
            Listed on {item.onBoardingDate}
          </p>

          {/* Stock toggle */}
          <div className="flex items-center gap-3 mb-3">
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

         
           {item.sizes?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {item.sizes.map((size, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-md text-xs bg-gray-100  text-gray-600"
                >
                  {size}
                </span>
              ))}
            </div>
          )} 

          {/* Variant preview */}
          {item.variants?.length > 0 && (
            <div className="mt-auto">
              <button
                className="w-full mt-3 rounded-lg px-3 py-2 text-sm border border-gray-300 hover:bg-gray-100 transition"
                onClick={() =>
                  setMenuOpen(menuOpen === item.id ? null : item.id)
                }
              >
                {menuOpen === item.id ? "Hide Variants" : "View Variants"}
              </button>

              {menuOpen === item.id && (
                <div className="mt-3 space-y-3">
                  {item.variants.map((v) => (
                    <div
                      key={v.id}
                      className="bg-gray-50 rounded-lg p-3 "
                    >
                      <p className="text-sm mt-2">
                        <span className="font-semibold">Price: </span>
                        <span className="line-through text-red-500">
                          ₹{v.price}
                        </span>{" "}
                        <span className="text-green-600">₹{v.salePrice}</span>
                      </p>
                      <p className="text-sm mt-2">
                        <span className="font-semibold">Colors: </span>
                        {v.colors.join(", ")}
                      </p>
                      <div className="flex gap-2 flex-wrap mt-2">
                        {v.images.map((img, j) => (
                          <img
                            key={j}
                            src={img}
                            alt="variant"
                            className="w-14 h-14 rounded-md object-cover "
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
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

export default Product;
