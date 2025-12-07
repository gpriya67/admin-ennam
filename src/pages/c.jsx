/* import React, { useState ,useRef} from "react"; */
import { LuPlus } from "react-icons/lu";
import { MdEdit } from "react-icons/md";
import { MdDeleteOutline } from "react-icons/md";
import { userData } from "../data/user";
import { productData } from "../data/product";
import { categoryData } from "../data/category";
import { FaRegCircleCheck } from "react-icons/fa6";
import { FaRegCircleXmark } from "react-icons/fa6";
import { toast } from "react-hot-toast";
import { BsFilterLeft } from "react-icons/bs";
import { IoAddCircleOutline } from "react-icons/io5";
import { Navigate, useNavigate } from "react-router-dom";
import React, { useState, useRef, useEffect } from "react";


const Catelogue = () => {
  const initialUsers = [
    { _id: 1, name: "Men", icon: "/assets/download.jpeg" },
    { _id: 2, name: "Women", icon: "/assets/womens.jpeg" },
    { _id: 3, name: "Kids", icon: "/assets/kit.jpeg" }, // fixed ✅
  ];

  const initialCategories = [
    { _id: 1, userId: 1, name: "Shirts", icon: "/assets/shirt.jpeg" },
    { _id: 2, userId: 1, name: "Pants", icon: "/assets/pant.jpeg" },
    { _id: 3, userId: 2, name: "Saree", icon: "/assets/saree.jpeg" },
    { _id: 4, userId: 3, name: "Toys", icon: "/assets/toy.jpeg" },
  ];

  const initialProducts = [
    {
      _id: 1,
      categoryId: 1,
      name: "Formal Shirt",
      icon: "/assets/formal.jpeg",
    },
    {
      _id: 2,
      categoryId: 1,
      name: "Casual Shirt",
      icon: "/assets/casual.jpeg",
    },
    { _id: 3, categoryId: 2, name: "Jeans", icon: "/assets/jeans.jpeg" },
    { _id: 4, categoryId: 3, name: "Silk Saree", icon: "/assets/saree.jpeg" },
    { _id: 5, categoryId: 4, name: "Lego Set", icon: "/assets/lego.jpeg" },
  ];
  const [user, setUser] = useState(initialUsers);

  const [product, setProduct] = useState(initialProducts);
  const [selectedUser, setSelectedUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [preview, setPreview] = useState("");
  const [editId, setEditId] = useState("");
  const [category, setCategory] = useState(initialCategories);
  const [categoryName, setCategoryName] = useState("");
  const [editcategoryId, setEditCategoryId] = useState("");
  const [productName, setProductName] = useState("");
  const [editProductId, setEditProductId] = useState("");
  const [icon, setIcon] = useState(null);
  const [productPreview, setProductPreview] = useState(null);
 const menuRef = useRef(null);
  const navigate = useNavigate();

  const handleAdd = () => {
    if (!name) {
      toast.error("Please fill all fields");
      return;
    }

    if (editId) {
      // Update
      const updatedUser = user.map((item) =>
        item._id === editId
          ? { ...item, name, icon: icon ? URL.createObjectURL(icon) : preview }
          : item
      );
      setUser(updatedUser);
      toast.success("User Updated Successfully");
    } else {
      // Add new
      const newUser = {
        _id: user.length + 1,
        name,
        icon: icon ? URL.createObjectURL(icon) : "/assets/default.jpeg",
      };
      setUser([...user, newUser]);
      toast.success("User Added Successfully");
    }

    setName("");
    setIcon(null);
    setPreview("");
    setEditId(null);
    setMenuOpen(false);
  };

  const handleEdit = (cat) => {
    setName(cat.name);
    setIcon(null);
    setPreview(cat.icon); // ✅ keep old image visible
    setEditId(cat._id);
    setMenuOpen(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIcon(file);
      setPreview(URL.createObjectURL(file));
    }
  };
  const handleDelete = (_id) => {
    const updatedUser = user.filter((item) => item._id !== _id);
    setUser(updatedUser);
    toast.success("User Deleted Successfully");
  };
  const handleDeleteUser = () => {
    setMenuOpen(false);
    setName("");
    setIcon("");
    setPreview("");
  };

  const handleImageChangeCategory = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  const handleAddCategory = () => {
    if (!selectedUser) {
      toast.error("Please select a User first!");
      return;
    }
    if (!categoryName.trim()) {
      toast.error("Please enter a category name!");
      return;
    }
    if (!preview) {
      toast.error("Please select an image!");
      return;
    }
    if (editcategoryId) {
      const updatedCategories = category.map((item) =>
        item._id === editcategoryId
          ? { ...item, name: categoryName, icon: preview }
          : item
      );
      setCategory(updatedCategories);
      toast.success("Category updated successfully!");
    } else {
      const newCategory = {
        _id: category.length + 1,
        userId: selectedUser._id,
        name: categoryName,
        icon: preview,
      };
      setCategory([...category, newCategory]);
      toast.success("Category added successfully!");
    }
    setCategoryName("");
    setPreview(null);
    setEditCategoryId(null);
    setCategoryOpen(false);
  };

  const handleCategoryEdit = (cat) => {
    setEditCategoryId(cat._id);
    setCategoryName(cat.name);
    setPreview(cat.icon || null);
    setCategoryOpen(true);
  };

  const handleCategoryDelete = (_id) => {
    const updatedcategory = category.filter((item) => item._id !== _id);
    setCategory(updatedcategory);
    toast.success("User Deleted Successfully");
  };

  const handleAddProduct = () => {
    if (!selectedUser) {
      toast.error("Please select a User first!");
      return;
    }

    if (!productName.trim()) {
      toast.error("Please enter a product name!");
      return;
    }

    if (!productPreview) {
      toast.error("Please select an image!");
      return;
    }

    if (editProductId) {
     
      const updatedProducts = product.map((item) =>
        item._id === editProductId
          ? { ...item, name: productName, icon: productPreview }
          : item
      );
      setProduct(updatedProducts);
      toast.success("Product updated successfully!");
    } else {
     
      const userCategories = category.filter(
        (c) => c.userId === selectedUser._id
      );
      if (userCategories.length === 0) {
        toast.error("Please add a category first!");
        return;
      }

      const newItem = {
        _id: product.length + 1,
        categoryId: userCategories[0]._id, 
        name: productName,
        icon: productPreview,
      };
      setProduct([...product, newItem]);
      toast.success("Product added successfully!");
    }

   
    setProductName("");
    setProductPreview(null);
    setEditProductId(null);
    setProductOpen(false);
  };

  const handleImageChangeProduct = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProductPreview(url);
    }
  };

  const handleEditProduct = (item) => {
    setEditProductId(item._id);
    setProductName(item.name);
    setProductPreview(item.icon);
    setProductOpen(true);
  };

  const handleDeleteProduct = (_id) => {
    const deleteItem = product.filter((p) => p._id !== _id);
    console.log(deleteItem);
    setProduct(deleteItem);
    toast.success("Category deleted successfully!");
  };

/*   const filterCategories = selectedUser
    ? category.filter((c) => c.userId === selectedUser._id)
    : [];
 */
/*   const filterProduct = selectedUser
    ? product.filter((p) =>
        filterCategories.some((c) => c._id === p.categoryId)
      )
    : []; */

    useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
        setCategoryOpen(false);
        setProductOpen(false);
       
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  return (
    <div>
      <div className=" font-bold text-[20px] text-primary mt-5">Catelogue</div>
      <div className=" flex flex-col gap-10 md:flex-row justify-between mt-10 w-full px-4" ref={menuRef}>
        <div className=" w-[320px] h-fit  bg-white">
          <div className=" flex justify-between border-b border-gray-100 p-3">
            <h4 className=" text-primary font-bold cursor-pointer">User Category</h4>
            <button
              className=" text-primary font-bold bg-secondary px-4 py-2 rounded-xl flex gap-2 cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              Add <LuPlus className="text-lg" />
            </button>
          </div>
          <div className="text-primary font-medium">
            {user.map((cat, i) => (
              <div key={i} onClick={() => setSelectedUser(cat)}>
                <div className="flex items-center justify-between font-medium hover:bg-secondary hover:text-primary py-2 px-4 rounded-md border-b border-gray-100 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <img
                      src={cat.icon}
                      alt={cat.name}
                      className="w-10 h-10 object-cover rounded-md"
                    />
                    <span>{cat.name}</span>
                  </div>

                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(cat)}>
                      <MdEdit
                        fontSize={20}
                        className="text-gray-500 hover:text-primary"
                      />
                    </button>
                    <button onClick={() => handleDelete(cat._id)}>
                      <MdDeleteOutline
                        fontSize={20}
                        className="text-gray-500 hover:text-red-500"
                      />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {menuOpen && (
            <div className="p-4 w-full max-w-lg mx-auto bg-white  ">
              <div className="flex flex-col gap-2 mb-3 ">
                <label className="text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Enter name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-3 py-2 w-full  rounded-md border border-gray-300  outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                />
              </div>

              <div className="">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-3 py-2 rounded-md border border-gray-300 outline-none text-sm focus:ring-2 focus:ring-primary focus:border-primary transition"
                />
              </div>

              <div className="flex items-center justify-between mt-4 p-3 border border-gray-300 rounded-md bg-gray-50 ">
                {/* Image Preview */}
                <div className="flex items-center gap-3">
                  {preview ? (
                    <img
                      src={preview}
                      alt="preview"
                      className="w-16 h-16 rounded-full object-cover  "
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
                      No Image
                    </div>
                  )}
                  <span className="text-sm font-medium text-gray-600">
                    {editId ? "Editing User" : "Adding User"}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={handleAdd}
                    className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition flex items-center justify-center shadow-sm"
                  >
                    <FaRegCircleCheck className="text-green-600 text-lg" />
                  </button>

                  <button
                    onClick={handleDeleteUser}
                    className="p-2 rounded-full bg-red-100 hover:bg-red-200 transition flex items-center justify-center shadow-sm"
                  >
                    <FaRegCircleXmark className="text-red-600 text-lg" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className=" w-[320px] h-fit  bg-white">
          <div className=" flex justify-between border-b border-gray-100 p-3">
            <h4 className=" text-primary font-bold cursor-pointer">Sub Category</h4>
            <button
              className=" text-primary font-bold bg-secondary px-4 py-2 rounded-xl flex gap-2 cursor-pointer"
              onClick={() => setCategoryOpen(!categoryOpen)}
            >
              Add <LuPlus className="text-lg" />
            </button>
          </div>
          <div className="text-primary font-medium">
        
            {category.map((categorys,i) =>(
               <div key={i}>
                  <div className="flex justify-between font-medium hover:bg-secondary hover:text-primary py-2 px-4 rounded-md border-b border-gray-100 cursor-pointer">
                    <div className=" flex gap-2">
                      <img
                        src={categorys.icon}
                        alt={categorys.name}
                        className="w-10 h-10 object-cover rounded-md"
                      />
                      <span className="mt-2">{categorys.name}</span>
                    </div>
                    <div className="flex gap-2">
                      <button>
                        <MdEdit
                          fontSize={20}
                          onClick={() => handleCategoryEdit(categorys)}
                          className=" text-gray-500 hover:text-primary"
                        />
                      </button>
                      <button>
                        <MdDeleteOutline
                          fontSize={20}
                          onClick={() => handleCategoryDelete(categorys._id)}
                          className="text-gray-500 hover:text-red-500"
                        />
                      </button>
                    </div>
                  </div>
                </div>
            ))}
           
             
            
          </div>

          {categoryOpen && (
            <div className="p-4 w-full max-w-lg mx-auto bg-white">
              <div className="flex flex-col gap-2 mb-3">
                <label className="text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Enter name"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  className="px-3 py-2 w-full rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                />
              </div>

              <div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChangeCategory}
                  className="w-full px-3 py-2 rounded-md border border-gray-300 outline-none text-sm focus:ring-2 focus:ring-primary focus:border-primary transition"
                />
              </div>

              <div className="flex items-center justify-between mt-4 p-3 border border-gray-300 rounded-md bg-gray-50">
                <div className="flex items-center gap-3">
                  {preview ? (
                    <img
                      src={preview}
                      alt="preview"
                      className="w-16 h-16 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
                      No Image
                    </div>
                  )}
                  <span className="text-sm font-medium text-gray-600">
                    {editcategoryId ? "Editing Category" : "Adding Category"}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleAddCategory}
                    className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition flex items-center justify-center shadow-sm"
                  >
                    <FaRegCircleCheck className="text-green-600 text-lg" />
                  </button>

                  <button
                    onClick={() => {
                      setCategoryName("");
                      setPreview(null);
                      setEditCategoryId(null);
                      setCategoryOpen(false);
                    }}
                    className="p-2 rounded-full bg-red-100 hover:bg-red-200 transition flex items-center justify-center shadow-sm"
                  >
                    <FaRegCircleXmark className="text-red-600 text-lg" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className=" w-[320px] h-fit  bg-white">
          <div className=" flex justify-between border-b border-gray-100 p-3">
            <h4 className=" text-primary font-bold cursor-pointer">Type</h4>
            <button
              className=" text-primary font-bold bg-secondary px-4 py-2 rounded-xl flex gap-2 cursor-pointer"
              onClick={() => setProductOpen(true)}
            >
              Add <LuPlus className="text-lg" />
            </button>
          </div>
          <div className="text-primary font-medium">
{ product.map((item,i) =>(
  <div key={i}>
                  <div className="flex justify-between font-medium hover:bg-secondary hover:text-primary py-2 px-4 rounded-md border-b border-gray-100 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.icon}
                        alt={item.name}
                        className="w-10 h-10 object-cover rounded-md"
                      />
                      <span>{item.name}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditProduct(item)}
                        className="text-gray-500 hover:text-primary"
                      >
                        <MdEdit fontSize={20} />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(item._id)}
                        className="text-gray-500 hover:text-red-500"
                      >
                        <MdDeleteOutline fontSize={20} />
                      </button>
                    </div>
                  </div>
                </div>
))}
          </div>

          {productOpen && (
            <div className="p-4 w-full max-w-lg mx-auto bg-white">
              <div className="flex flex-col gap-2 mb-3">
                <label className="text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="px-3 py-2 w-full rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                />
              </div>

              <div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChangeProduct}
                  className="w-full px-3 py-2 rounded-md border border-gray-300 outline-none text-sm focus:ring-2 focus:ring-primary focus:border-primary transition"
                />
              </div>

              <div className="flex items-center justify-between mt-4 p-3 border border-gray-300 rounded-md bg-gray-50">
                <div className="flex items-center gap-3">
                  {productPreview ? (
                    <img
                      src={productPreview}
                      alt="preview"
                      className="w-16 h-16 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
                      No Image
                    </div>
                  )}
                  <span className="text-sm font-medium text-gray-600">
                    {editProductId ? "Editing Product" : "Adding Product"}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleAddProduct}
                    className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition flex items-center justify-center shadow-sm"
                  >
                    <FaRegCircleCheck className="text-green-600 text-lg" />
                  </button>

                  <button
                    onClick={() => {
                      setProductName("");
                      setProductPreview(null);
                      setEditProductId(null);
                      setProductOpen(false);
                    }}
                    className="p-2 rounded-full bg-red-100 hover:bg-red-200 transition flex items-center justify-center shadow-sm"
                  >
                    <FaRegCircleXmark className="text-red-600 text-lg" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Catelogue;
