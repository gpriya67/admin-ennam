import { MdSpaceDashboard } from "react-icons/md";
import { SiCodeforces } from "react-icons/si";
import { AiOutlineFileGif } from "react-icons/ai";
import { BsJournalCheck } from "react-icons/bs";
import { GoInbox } from "react-icons/go";
import { FaFirstOrderAlt } from "react-icons/fa";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { FaTv } from "react-icons/fa6";
import { GrDocumentVerified } from "react-icons/gr";
import { CiSettings } from "react-icons/ci";
import { IoDocumentTextOutline } from "react-icons/io5";
import { CiGift } from "react-icons/ci";
import AddOffer from "../component/AddOffer";

export const menuData = [
  { id:1, name: "Dashboard", path: "/", icon:SiCodeforces },
   {
    name: "Catelogue",
    path: "/catelogue",   
    icon: GoInbox,
   },

    {
        id: 2,
        name: "Product",
        path: "/product",  
        icon: MdOutlineProductionQuantityLimits,
      },
  {id:3, name: "Orders", path: "/orders" ,icon:GrDocumentVerified ,
     children: [
      {
        id: 4,
        name: "AddOrder",
        path: "/orders/addOrder",  
        icon: FaFirstOrderAlt,
      },
    ],
  },
    {id:5, name: "Offers & GiftCard", path: "/offers",icon: CiGift ,
      children:[
        {id:1,
          name:'AddOffer',
          path:'/offers/addOffers',
          icon:CiGift,
        },
        /*  {id:1,
          name:'AddGift',
          path:'/offers/addGift',
          icon:CiGift,
        } */
      ]
    },
  {id:6, name: "Banners", path: "/banners",icon: FaTv},
  {id:7, name: "Settings", path: "/settings",icon: CiSettings },
  {id:8, name:'About',path:'/about',icon:IoDocumentTextOutline}
];



/* category,
subCategory,
type
 */