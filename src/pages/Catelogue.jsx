import React, { useState } from "react";
import { LuPlus } from "react-icons/lu";
import { MdEdit, MdDeleteOutline } from "react-icons/md";
import { FaRegCircleCheck, FaRegCircleXmark } from "react-icons/fa6";

const Catalogue = () => {
  // Users
  const [users, setUsers] = useState([
    { _id: 1, name: "Men", icon: "/assets/download.jpeg" },
    { _id: 2, name: "Women", icon: "/assets/womens.jpeg" },
    { _id: 3, name: "Kids", icon: "/assets/kit.jpeg" },
  ]);

  // Categories
  const [categories, setCategories] = useState([
    { _id: 1, userId: 1, name: "Shirts", icon: "/assets/shirt.jpeg" },
    { _id: 2, userId: 1, name: "Pants", icon: "/assets/pant.jpeg" },
    { _id: 3, userId: 2, name: "Saree", icon: "/assets/saree.jpeg" },
    { _id: 4, userId: 3, name: "Toys", icon: "/assets/toy.jpeg" },
  ]);

  // Products
  const [products] = useState([
    { _id: 1, categoryId: 1, name: "Formal Shirt", icon: "/assets/formal.jpeg" },
    { _id: 2, categoryId: 1, name: "Casual Shirt", icon: "/assets/casual.jpeg" },
    { _id: 3, categoryId: 2, name: "Jeans", icon: "/assets/jeans.jpeg" },
    { _id: 4, categoryId: 3, name: "Silk Saree", icon: "/assets/saree.jpeg" },
    { _id: 5, categoryId: 4, name: "Lego Set", icon: "/assets/lego.jpeg" },
  ]);

  // States
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Add/Edit form states
  const [name, setName] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const [preview, setPreview] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editCategoryId, setEditCategoryId] = useState(null);
  const [typeOpen,setTypeOpen] = useState(false);

  // Handlers
  const handleAdd = () => {
  if (!name) return;

  if (editId) {
    const updatedUsers = users.map((u) =>
      u._id === editId ? { ...u, name, icon: preview } : u
    );
    setUsers(updatedUsers);
  } else {
    const newUser = {
      _id: Date.now(),
      name,
      icon: preview || "/assets/default.png",
    };
    setUsers([...users, newUser]);
  }

  // Reset fields
  setName("");
  setPreview(null);
  setEditId(null);
  setMenuOpen(false);
};


  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((u) => u._id !== id));
  };

const handleCategoryAdd = () => {
  if (!categoryName || !selectedUser) return;

  if (editCategoryId) {
    const updatedCategories = categories.map((c) =>
      c._id === editCategoryId
        ? { ...c, name: categoryName, icon: preview }
        : c
    );
    setCategories(updatedCategories);
  } else {
    const newCategory = {
      _id: Date.now(),
      userId: selectedUser._id,
      name: categoryName,
      icon: preview || "/assets/default.png",
    };
    setCategories([...categories, newCategory]);
  }

  // Reset fields
  setCategoryName("");
  setPreview(null);
  setEditCategoryId(null);
  setCategoryOpen(false);
};


  const handleCategoryDelete = (id) => {
    setCategories((prev) => prev.filter((c) => c._id !== id));
  };

  const filteredCategories = selectedUser
    ? categories.filter((c) => c.userId === selectedUser._id)
    : [];

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.categoryId === selectedCategory._id)
    : [];


     const handleAddType = () => {
    if (!categoryName) return alert("Please enter category name!");

    if (editCategoryId) {
      // update
      setCategories((prev) =>
        prev.map((cat) =>
          cat._id === editCategoryId
            ? { ...cat, name: categoryName, icon: preview }
            : cat
        )
      );
    } else {
      // add new
      const newCategory = {
        _id: Date.now(),
        name: categoryName,
        icon:
          preview ||
          "https://via.placeholder.com/150?text=No+Image", // fallback
      };
      setCategories((prev) => [...prev, newCategory]);
    }

    // reset form
    setCategoryName("");
    setPreview(null);
    setEditCategoryId(null);
    setTypeOpen(false);
  };

  // ✅ Edit Category
  const handleEdit = (id) => {
    const cat = categories.find((c) => c._id === id);
    if (cat) {
      setCategoryName(cat.name);
      setPreview(cat.icon);
      setEditCategoryId(cat._id);
      setTypeOpen(true);
    }
  };

  // ✅ Delete Category
  const handleDeleteType = (id) => {
    if (window.confirm("Are you sure to delete?")) {
      setCategories((prev) => prev.filter((c) => c._id !== id));
    }
  };


   

  return (
    <div className="flex gap-6 p-6">
      {/* User Category */}
      <div className="w-[320px] h-fit bg-white">
        <div className="flex justify-between border-b border-gray-100 p-3">
          <h4 className="text-primary font-bold cursor-pointer">User Category</h4>
          <button
            className="text-primary font-bold bg-secondary px-4 py-2 rounded-xl flex gap-2 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Add <LuPlus className="text-lg" />
          </button>
        </div>

        <div className="text-primary font-medium">
          {users.map((cat, i) => (
            <div
              key={i}
              onClick={() => setSelectedUser(cat)}
              className={`flex items-center justify-between font-medium py-2 px-4 rounded-md border-b border-gray-100 cursor-pointer
                ${selectedUser?._id === cat._id ? "text-red-500" : "hover:bg-secondary hover:text-primary"}
              `}
            >
              <div className="flex items-center gap-3">
                <img
                  src={cat.icon}
                  alt={cat.name}
                  className="w-10 h-10 object-cover rounded-md"
                />
                <span>{cat.name}</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditId(cat._id);
                    setName(cat.name);
                    setPreview(cat.icon);
                    setMenuOpen(true);
                  }}
                >
                  <MdEdit fontSize={20} className="text-gray-500 hover:text-primary" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(cat._id);
                  }}
                >
                  <MdDeleteOutline fontSize={20} className="text-gray-500 hover:text-red-500" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add/Edit User Form */}
       {menuOpen && (
        <div className="p-6 w-full max-w-lg mx-auto bg-white shadow-xl rounded-2xl border border-gray-200">
          {/* Name input */}
          <div className="flex flex-col gap-2 mb-4">
            <label className="text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3 py-2 w-full rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
            />
          </div>

          {/* File upload */}
          <div className="mb-4">
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setPreview(
                  e.target.files[0] ? URL.createObjectURL(e.target.files[0]) : null
                )
              }
              className="w-full px-3 py-2 rounded-md border border-gray-300 outline-none text-sm cursor-pointer focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {/* Preview + Actions */}
          <div className="flex items-center justify-between mt-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <div className="flex items-center gap-3">
              {preview ? (
                <img
                  src={preview}
                  alt="preview"
                  className="w-16 h-16 rounded-full object-cover border border-gray-300 shadow-sm"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-sm border border-gray-300">
                  No Image
                </div>
              )}
              <span className="text-sm font-medium text-gray-600">
                {editId ? "Editing User" : "Adding User"}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAdd}
                className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition"
              >
                <FaRegCircleCheck className="text-green-600 text-lg" />
              </button>
              <button
                onClick={() => {
                  setName("");
                  setPreview(null);
                  setEditId(null);
                  setMenuOpen(false);
                }}
                className="p-2 rounded-full bg-red-100 hover:bg-red-200 transition"
              >
                <FaRegCircleXmark className="text-red-600 text-lg" />
              </button>
            </div>
          </div>
        </div>
      )}
      </div>

      {/* Sub Category */}
      <div className="w-[320px] h-fit bg-white">
        <div className="flex justify-between border-b border-gray-100 p-3">
          <h4 className="text-primary font-bold cursor-pointer">Sub Category</h4>
          <button
            className="text-primary font-bold bg-secondary px-4 py-2 rounded-xl flex gap-2 cursor-pointer"
            onClick={() => setCategoryOpen(!categoryOpen)}
          >
            Add <LuPlus className="text-lg" />
          </button>
        </div>

        {/* User Dropdown */}
        <div className="p-3">
          <select
            className="border border-gray-300 p-2 w-full rounded"
            value={selectedUser?._id || ""}
            onChange={(e) => {
              const user = users.find((u) => u._id === Number(e.target.value));
              setSelectedUser(user || null);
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

        <div className="text-primary font-medium">
          {!selectedUser ? (
            <p className="p-3 text-gray-500">Select a user to see categories</p>
          ) : filteredCategories.length > 0 ? (
            filteredCategories.map((c, i) => (
              <div
                key={i}
                onClick={() => setSelectedCategory(c)}
                className={`flex justify-between font-medium py-2 px-4 rounded-md border-b border-gray-100 cursor-pointer
                  ${selectedCategory?._id === c._id ? "text-red-500" : "hover:bg-secondary hover:text-primary"}
                `}
              >
                <div className="flex gap-2">
                  <img src={c.icon} alt={c.name} className="w-10 h-10 object-cover rounded-md" />
                  <span className="mt-2">{c.name}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditCategoryId(c._id);
                      setCategoryName(c.name);
                      setPreview(c.icon);
                      setCategoryOpen(true);
                    }}
                  >
                    <MdEdit fontSize={20} className="text-gray-500 hover:text-primary" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCategoryDelete(c._id);
                    }}
                  >
                    <MdDeleteOutline fontSize={20} className="text-gray-500 hover:text-red-500" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="p-3 text-gray-500">No categories for this user</p>
          )}
        </div>

        {/* Add/Edit Category Form */}
        {categoryOpen && (
          <div className="p-4 w-full max-w-lg mx-auto bg-white">
            <div className="flex flex-col gap-2 mb-3">
              <label className="text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                placeholder="Enter category name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                className="px-3 py-2 w-full rounded-md border border-gray-300 outline-none"
              />
            </div>
            <div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setPreview(URL.createObjectURL(e.target.files[0]))}
                className="w-full px-3 py-2 rounded-md border border-gray-300 outline-none text-sm"
              />
            </div>
            <div className="flex items-center justify-between mt-4 p-3 border border-gray-300 rounded-md bg-gray-50">
              <div className="flex items-center gap-3">
                {preview ? (
                  <img src={preview} alt="preview" className="w-16 h-16 rounded-full object-cover" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
                    No Image
                  </div>
                )}
                <span className="text-sm font-medium text-gray-600">
                  {editCategoryId ? "Editing Category" : "Adding Category"}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleCategoryAdd}
                  className="p-2 rounded-full bg-green-100 hover:bg-green-200"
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
                  className="p-2 rounded-full bg-red-100 hover:bg-red-200"
                >
                  <FaRegCircleXmark className="text-red-600 text-lg" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Product Section */}
       <div className="flex-1 bg-white p-4">
        <h4 className="font-bold text-primary mb-3">Type (Products)</h4>

        {/* Step 1: Select User */}
        <div className="mb-3">
          <label className="block mb-1 text-sm font-medium text-gray-600">
            Select User
          </label>
          <select
            className="border border-gray-300 p-2 w-full rounded"
            value={selectedUser?._id || ""}
            onChange={(e) => {
              const user = users.find((u) => u._id === Number(e.target.value));
              setSelectedUser(user || null);
              setSelectedCategory(null); 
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

       
        {selectedUser && (
          <div className="mb-3">
            
            <label className="block mb-1 text-sm font-medium text-gray-600">
              Select Sub Category
            </label>
            <select
              className="border border-gray-300 p-2 w-full rounded"
              value={selectedCategory?._id || ""}
              onChange={(e) => {
                const cat = categories.find(
                  (c) => c._id === Number(e.target.value)
                );
                setSelectedCategory(cat || null);
              }}
            >
              <option value="">-- Select Sub Category --</option>
              {filteredCategories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        )}

       
        {selectedCategory && (
          <div>
            <h5 className="font-semibold mb-2">Products</h5>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1  gap-3">
                {filteredProducts.map((p) => (
                  <div
                    key={p._id}
                    className="border border-gray-300 p-3 rounded flex items-center gap-3"
                  >
                    <img
                      src={p.icon}
                      alt={p.name}
                      className="w-12 h-12 rounded object-cover"
                    />
                    <span>{p.name}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No products found</p>
            )}
          </div>
        )}

        {/*   {typeOpen && (
                <div className="p-4 w-full max-w-lg mx-auto bg-white mt-6 border border-gray-300 rounded-lg shadow">
                  <div className="flex flex-col gap-2 mb-3">
                    <label className="text-sm font-medium text-gray-700">Name</label>
                    <input
                      type="text"
                      placeholder="Enter category name"
                      value={categoryName}
                      onChange={(e) => setCategoryName(e.target.value)}
                      className="px-3 py-2 w-full rounded-md border border-gray-300 outline-none"
                    />
                  </div>
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setPreview(URL.createObjectURL(e.target.files[0]))
                      }
                      className="w-full px-3 py-2 rounded-md border border-gray-300 outline-none text-sm"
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
                        {editCategoryId ? "Editing Category" : "Adding Category"}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleAddType}
                        className="p-2 rounded-full bg-green-100 hover:bg-green-200"
                      >
                        <FaRegCircleCheck className="text-green-600 text-lg" />
                      </button>
                      <button
                        onClick={() => {
                          setCategoryName("");
                          setPreview(null);
                          setEditCategoryId(null);
                          setTypeOpen(false);
                        }}
                        className="p-2 rounded-full bg-red-100 hover:bg-red-200"
                      >
                        <FaRegCircleXmark className="text-red-600 text-lg" />
                      </button>
                    </div>
                  </div>
                </div>
              )} */}
      </div>
    </div>
  );
};

export default Catalogue;
