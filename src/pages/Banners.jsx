import React, { useState } from "react";
import { LuUpload } from "react-icons/lu";
import { AiOutlinePlusCircle } from "react-icons/ai";

const Banners = () => {
  const bannerList = [
    {
      id: 1,
      name: "Hero Banner",
      heading: "Hero Heading",
      description: "This is the hero banner description.",
      image: '/assets/hero.jpeg',
    },
    {
      id: 2,
      name: "Advertisement Banner",
      heading: "Ad Heading",
      description: "This is the advertisement banner description.",
      image: '/assets/advertisment.jpeg',
    },
    {
      id: 3,
      name: "Category Display Banner",
      heading: "Category Heading",
      description: "This is the category display banner description.",
      image: '/assets/category.jpeg',
    },
  ];

  const [selectedBanner, setSelectedBanner] = useState(bannerList[0]);
  const [menuOpen,setMenuOpen] = useState(false);
 
  const [bannerData, setBannerData] = useState({
    name: selectedBanner.name,
    heading: selectedBanner.heading,
    description: selectedBanner.description,
    image: selectedBanner.image,
  });

  const [data,setData] = useState({
    bannerName:'',
    heading:'',
    description:'',
    image:[]
  })



  

  const handleChange = (e) =>{
   const { name,value} = e.target;
   setData({...data, [name]:value})
  }

    
  // Handle banner click
  const handleBannerClick = (banner) => {
    setSelectedBanner(banner);
    setBannerData({
      name: banner.name,
      heading: banner.heading,
      description: banner.description,
      image: banner.image,
    });
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBannerData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setBannerData((prev) => ({ ...prev, image: imageURL }));
    }
  };



  return (
    <div className="p-6 bg-white">
      {/* Banner List */}
     <div className="border-b border-gray-200 mb-6">
  <nav className="-mb-px flex space-x-6" aria-label="Tabs">
    {bannerList.map((banner) => (
      <button
        key={banner.id}
        onClick={() => handleBannerClick(banner)}
        className={`whitespace-nowrap py-4 px-6 border-b-2 font-medium text-sm ${
          selectedBanner.id === banner.id
            ? "border-primary text-primary"
            : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
        }`}
      >
        {banner.name}
      </button>
    ))}
  </nav>
</div>


     
     <div className="mt-6">
  <div className="bg-white shadow-sm rounded-lg p-5 border border-gray-200 max-w-xl mx-auto">
    <h2 className="text-lg font-semibold mb-4">{selectedBanner.name} Details</h2>
    

     <form className="space-y-3">
    
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Banner Name
        </label>
        <input
          type="text"
          name="name"
          value={bannerData.name}
          onChange={handleInputChange}
          placeholder="Write banner name"
          className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-md outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
        />
      </div>

     
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Heading
        </label>
        <input
          type="text"
          name="heading"
          value={bannerData.heading}
          onChange={handleInputChange}
          placeholder="Write Heading"
          className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-md outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
        />
      </div>

     
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          name="description"
          rows="4"
          value={bannerData.description}
          onChange={handleInputChange}
          placeholder="Write text"
          className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-md outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
        />
      </div>

     
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Banner Image
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="mb-2 text-sm"
        />
        {bannerData.image ? (
          <img
            src={bannerData.image}
            alt="Banner Preview"
            className="mt-2 w-full max-h-40 object-cover rounded-md border border-gray-200"
          />
        ) : (
          <div className="px-3 py-6 border-2 font-semibold border-dotted w-full border-gray-300 rounded-md flex gap-2 flex-col justify-center items-center text-gray-500 hover:border-gray-400 hover:text-gray-700 text-sm">
            <LuUpload size={24} />
            Upload Banner Image
          </div>
        )}
      </div>

     
      <div className="flex justify-end mt-4 gap-3">
        <button
          type="button"
          className="px-3 py-1.5 rounded-md border border-gray-200 bg-gray-100 text-gray-500 font-medium text-sm hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-3 py-1.5 rounded-md border text-white border-gray-200 bg-primary font-medium text-sm hover:bg-primary/90"
        >
          Save
        </button>
      </div>


    </form> 
    <div className=" flex  justify-end mt-5">
  <button className=" px-4 py-2 flex gap-2  rounded-md mt-5 bg-primary text-white font-semibold text-sm"
  onClick={() => setMenuOpen(!menuOpen)}> 
    <AiOutlinePlusCircle size={18} />
  <span>Add New </span>
</button>
</div>


    {menuOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
   
    <div
      className="absolute inset-0 bg-black opacity-50"
      onClick={() => setMenuOpen(false)}
    ></div>

   
    <div className="relative bg-white rounded-md shadow-lg w-[500px] p-6 z-50">
      <h2 className="text-lg font-semibold mb-4">Add New Banner</h2>

      <div className="bg-white shadow-md rounded-lg p-6 space-y-4 border border-gray-200">
       
        <div className="flex flex-col">
          <label className="block mb-1 text-sm font-medium text-gray-700">Banner Name</label>
          
           <input
          type="text"
          placeholder="Enter banner name"
          onChange={handleChange}
          value={data.bannerName}
          name="bannerName"
          className="px-4 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-primary focus:border-primary outline-none text-sm"
        />
        </div>

       
        <div className="flex flex-col">
          <label className="block mb-1 text-sm font-medium text-gray-700">Heading</label>
          <input
            type="text"
            placeholder="Enter heading"
            onChange={handleChange}
            value={data.heading}
            name="heading"
            className="px-4 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-primary focus:border-primary outline-none text-sm"
          />
        </div>

      
        <div className="flex flex-col">
          <label className="block mb-1 text-sm font-medium text-gray-700">Description</label>
          <textarea
            rows="3"
            placeholder="Enter description"
            onChange={handleChange}
            value={data.description}
            name="description"
            className="px-4 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-primary focus:border-primary outline-none text-sm resize-none"
          />
        </div>

       
        <div className="flex flex-col">
          <label className="block mb-1 text-sm font-medium text-gray-700">Banner Upload</label>
          <input
            type="file"
            className="px-4 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-primary focus:border-primary outline-none text-sm"
          />
        </div>

       
        <div className="flex justify-end gap-3 mt-4">
          <button className="px-4 py-2 rounded-md bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200">
            Cancel
          </button>
          <button className="px-4 py-2 rounded-md bg-primary text-white text-sm font-medium hover:bg-primary/90">
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
)}


</div>

  </div>
</div>

    
  );
};

export default Banners;
