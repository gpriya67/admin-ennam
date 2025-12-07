import React, { useState, useEffect, useRef } from "react";
import { MdOutlineEdit, MdDeleteOutline } from "react-icons/md";
import { GoPlusCircle } from "react-icons/go";
import { useNavigate, useLocation } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";

const discountData = [
  {
    id: 1,
    icon: "/assets/women-img.png",
    code: "TRYRAREFTW10",
    offer: "Upto ₹150",
    expiry: "20 May 2024",
    off: "5% off",
  },
  {
    id: 2,
    icon: "/assets/women-img.png",
    code: "TRYRAREFTW20",
    offer: "Upto ₹200",
    expiry: "22 May 2024",
    off: "10% off",
  },
  {
    id: 3,
    icon: "/assets/women-img.png",
    code: "TRYRAREFTW30",
    offer: "Upto ₹300",
    expiry: "25 May 2024",
    off: "15% off",
  },
];

const giftData = [
  { id: 1, name: "Wedding" },
  { id: 2, name: "Birthday" },
  { id: 3, name: "Pongal" },
  { id: 4, name: "BFF" },
  { id: 5, name: "Christmas" },
  { id: 6, name: "Ramadan" },
  { id: 7, name: "Pongal" },
  { id: 8, name: "Durga Puja" },
  { id: 9, name: "Karva Chauth" },
  { id: 10, name: "Diwali" },
  { id: 11, name: "Bhai Dooj" },
  { id: 12, name: "Onam" },
  { id: 13, name: "Season’s Greetings" },
  { id: 14, name: "Anniversary" },
  { id: 15, name: "Welcome" },
  { id: 16, name: "Best Wishes" },
  { id: 17, name: "Congrats" },
];

const defaultBornData = {
  Wedding: [
    { id: 1, icon: "/assets/w1.jpeg" },
    { id: 2, icon: "/assets/w2.jpeg" },
    { id: 3, icon: "/assets/w3.jpeg" },
  ],
  Birthday: [
    { id: 1, icon: "/assets/b1.png" },
    { id: 2, icon: "/assets/b2.png" },
    { id: 3, icon: "/assets/b3.png" },
    { id: 4, icon: "/assets/b4.png" },
    { id: 5, icon: "/assets/b5.png" },
  ],
  Pongal: [
    { id: 1, icon: "/assets/p1.jpeg" },
    { id: 2, icon: "/assets/p2.jpeg" },
    { id: 3, icon: "/assets/p3.jpeg" },
  ],
};

const Offers = () => {
  const [discountOffers, setDiscountOffers] = useState(discountData);
  const [giftItem, setGiftItem] = useState(giftData);
  const [bornData, setBornData] = useState(defaultBornData);
  const [activeTab, setActiveTab] = useState("discount");
  const [activeGift, setActiveGift] = useState("Wedding");

  const navigate = useNavigate();
  const location = useLocation();
  const processedRef = useRef(false);

  useEffect(() => {
    if (location.state?.newOffer && !processedRef.current) {
      const newOffer = location.state.newOffer;

      if (newOffer.type === "discount") {
        setDiscountOffers((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            icon: newOffer.image || "/assets/women-img.png",
            code: newOffer.code,
            offer: newOffer.title,
            expiry: newOffer.expiry,
            off: newOffer.off,
          },
        ]);
        setActiveTab("discount");
      } else if (newOffer.type === "gift") {
        setBornData((prev) => {
          const category = newOffer.category;
          const newBorn = prev[category] ? [...prev[category]] : [];
          newBorn.push({ id: newBorn.length + 1, icon: newOffer.image });
          return { ...prev, [category]: newBorn };
        });

        if (!giftItem.find((g) => g.name === newOffer.category)) {
          setGiftItem((prev) => [
            ...prev,
            { id: prev.length + 1, name: newOffer.category },
          ]);
        }

        setActiveGift(newOffer.category);
        setActiveTab("gift");
      }

      processedRef.current = true;
      window.history.replaceState({}, document.title);
    }
  }, [location.state, giftItem]);

  const handleEditDiscount = (id) => {
    const offer = discountOffers.find((d) => d.id === id);
    navigate("/offers/addOffers", {
      state: { newOffer: { ...offer, type: "discount", id } },
    });
  };

  const handleDeleteDiscount = (id) => {
    setDiscountOffers((prev) => prev.filter((d) => d.id !== id));
  };

  const handleEditGift = (category, id) => {
    const gift = bornData[category].find((b) => b.id === id);
    navigate("/offers/addOffers", {
      state: { newOffer: { type: "gift", category, image: gift.icon, id } },
    });
  };

  const handleDeleteGift = (category, id) => {
    setBornData((prev) => {
      const newCategory = prev[category].filter((b) => b.id !== id);
      return { ...prev, [category]: newCategory };
    });
  };

  const handleRemoveCategory = (id) => {
    const removed = giftItem.find((gif) => gif.id === id);
    setGiftItem((prev) => prev.filter((gif) => gif.id !== id));

    if (removed?.name === activeGift) {
      const next = giftItem.find((gif) => gif.id !== id);
      setActiveGift(next ? next.name : null);
    }
  };

  return (
   <div className="bg-white px-4 md:px-10 lg:px-20 overflow-x-hidden">
  {/* Tabs */}
  <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-lg font-bold text-black px-2 py-4 rounded-md">
    <div
      className={`flex justify-center flex-1 cursor-pointer relative ${
        activeTab === "discount" ? "text-primary" : ""
      }`}
      onClick={() => setActiveTab("discount")}
    >
      <span>Discount Offers</span>
      <div
        className={`absolute bottom-0 left-0 w-full h-1 mt-2 ${
          activeTab === "discount" ? "bg-primary" : "bg-transparent"
        }`}
      />
    </div>
    <div
      className={`flex justify-center flex-1 cursor-pointer relative ${
        activeTab === "gift" ? "text-primary" : ""
      }`}
      onClick={() => setActiveTab("gift")}
    >
      <span>Gift Offers</span>
      <div
        className={`absolute bottom-0 left-0 w-full h-1 mt-2 ${
          activeTab === "gift" ? "bg-primary" : "bg-transparent"
        }`}
      />
    </div>
  </div>

  {/* Discount Offers */}
  {activeTab === "discount" && (
    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {discountOffers.map((itm) => (
        <div key={itm.id} className="overflow-hidden">
          <img
            src={itm.icon}
            className="w-full max-w-sm h-[190px] rounded-md object-cover mx-auto"
            alt={itm.code}
          />
          <div className="bg-white w-full max-w-sm h-[140px] p-3 rounded-md shadow-sm mx-auto">
            <div className="font-bold">{itm.offer}</div>
            <div className="text-xs mt-2 text-gray-500">{itm.code}</div>
            <div className="text-xs mt-2 text-gray-500">{itm.expiry}</div>
            <div className="flex justify-between items-center mt-2">
              <span className="bg-secondary text-primary px-2 py-1 text-[12px] rounded-2xl font-bold">
                {itm.off}
              </span>
              <div className="flex gap-2 bg-white/70 px-2 py-1 rounded-md shadow">
                <MdOutlineEdit
                  fontSize={20}
                  className="text-primary cursor-pointer"
                  onClick={() => handleEditDiscount(itm.id)}
                />
                <MdDeleteOutline
                  fontSize={20}
                  className="text-primary cursor-pointer"
                  onClick={() => handleDeleteDiscount(itm.id)}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )}

  {/* Gift Offers */}
  {activeTab === "gift" && (
    <div className="p-3 md:p-5">
      {/* Gift Tabs */}
      <div className="flex flex-wrap gap-3 mt-3">
        {giftItem.map((gif) => (
          <div
            key={gif.id}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium cursor-pointer shadow-sm ${
              activeGift === gif.name
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-600"
            }`}
            onClick={() => setActiveGift(gif.name)}
          >
            <span>{gif.name}</span>
            <button
              className="w-5 h-5 flex items-center justify-center rounded-full"
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveCategory(gif.id);
              }}
            >
              <RxCross2 size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Gift Images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
        {activeGift &&
          bornData[activeGift]?.map((bor) => (
            <div key={bor.id} className="relative overflow-hidden">
              <img
                src={bor.icon}
                alt={bor.icon}
                className="w-full max-w-sm h-[300px] object-cover rounded-md shadow-md mx-auto"
              />
              <div className="absolute bottom-2 right-2 flex gap-2 bg-white/70 px-2 py-1 rounded-md shadow">
                <MdOutlineEdit
                  fontSize={20}
                  className="text-primary cursor-pointer"
                  onClick={() => handleEditGift(activeGift, bor.id)}
                />
                <MdDeleteOutline
                  fontSize={20}
                  className="text-primary cursor-pointer"
                  onClick={() => handleDeleteGift(activeGift, bor.id)}
                />
              </div>
            </div>
          ))}
      </div>
    </div>
  )}

  {/* Add New Button */}
  <div className="flex justify-end mt-5">
    <button
      className="bg-primary flex items-center gap-2 text-white font-semibold text-sm px-6 py-3 rounded-md"
      onClick={() => navigate("/offers/addOffers")}
    >
      <GoPlusCircle fontSize={20} />
      Add New
    </button>
  </div>
</div>

  );
};

export default Offers;
