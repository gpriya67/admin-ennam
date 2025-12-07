import { useLocation } from "react-router-dom";
import { FiEdit2 } from "react-icons/fi";

const ProductAvaliable = () => {
  const location = useLocation();
  const { product, mode } = location.state || {};

  if (!product) {
    return (
      <div className="p-6 text-center text-gray-500">
        No product data available
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto bg-white rounded-2xl shadow-md">
         {product.variants?.length > 0 && (
          <div>
            <h2 className="text-gray-800 font-semibold mb-3 text-lg">
              Variants
            </h2>
            <div className="grid md:grid gap-4">
              {product.variants.map((v) => (
                <div
                  key={v.id}
                  className="bg-white rounded-lg p-3 shadow-sm"
                >
                  
                  <div className="flex w-[300px] h-[300px]  gap-2 mt-2 ">
                    {v.images.map((img, j) => (
                      <img
                        key={j}
                        src={img}
                        alt="variant"
                        className="w-full h-full rounded-md  object-cover"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      {/* Product Images */}
     {/*  <div className="flex flex-wrap gap-4 justify-start">
        {product?.variantImages?.length > 0 ? (
          product.variantImages.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt="variant"
              className="w-56 h-80 rounded-lg object-cover border"
            />
          ))
        ) : product?.Product ? (
          <img
            src={product.Product}
            alt={product.productName}
            className="w-56 h-80 rounded-lg object-cover border"
          />
        ) : (
          <p className="text-gray-500">No images available</p>
        )}
      </div> */}

      {/* Product Info */}
      <div className="mt-6 relative border-t border-gray-200 pt-6">
        {/* Edit Button */}
        <button className="absolute right-0 top-0 mt-4 mr-2 flex items-center gap-2 bg-brown-600 text-white px-4 py-2 rounded-lg hover:bg-brown-700 transition">
          <FiEdit2 size={16} />
          Edit
        </button>

        
        <h1 className="text-2xl font-semibold text-black mb-2">
          {product.productName}
        </h1>
        <p className="text-xl font-bold text-black mb-4">
          {product.price}
        </p>

       
        <p
          className={`text-sm font-medium mb-4 ${
            product.avaliable ? "text-green-600" : "text-red-500"
          }`}
        >
          {product.avaliable ? "In Stock" : "Out of Stock"}
        </p>

       
        {product?.sizes?.length > 0 && (
          <div className="mb-6">
            <h4 className="text-black font-medium mb-3">
              Sizes Available
            </h4>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size, i) => (
                <span
                  key={i}
                  className="px-5 py-2 border border-gray-300 rounded-lg text-sm font-medium text-black cursor-pointer hover:bg-gray-100"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
        )}

       
        <div className="space-y-2 mb-6">
          {product.productDetail && (
            <p className="text-sm text-black">
              <span className="font-semibold">Details: </span>
              {product.productDetail}
            </p>
          )}
          {product.sizeFit && (
            <p className="text-sm text-black">
              <span className="font-semibold">Size Fit: </span>
              {product.sizeFit}
            </p>
          )}
          {product.materialCare && (
            <p className="text-sm text-black">
              <span className="font-semibold">Material Care: </span>
              {product.materialCare}
            </p>
          )}
          {product.modelHeight && (
            <p className="text-sm text-black">
              <span className="font-semibold">Model Height: </span>
              {product.modelHeight}
            </p>
          )}
        </div>

      
        {product.productSpecification?.length > 0 && (
          <div className="mb-6">
            <h5 className="font-semibold text-black mb-2">
              Specifications
            </h5>
            <div className="grid md:grid-cols-2 gap-4">
              {product.productSpecification.map((spec) => (
                <div
                  key={spec.id}
                  className="bg-gray-50 rounded-lg p-3 text-sm text-black shadow-sm font-medium"
                >
                  <p className=" text-gray-400 font-medium mt-2">Fabric: {spec.fabric}</p>
                  <p>Knit or Woven: {spec.knitOrWoven}</p>
                  <p className=" text-gray-400 font-medium mt-2">Woven: {spec.woven}</p>
                  <p>Main Trend: {spec.mainTrend}</p>
                  <p className=" text-gray-400 font-medium mt-2">Bohemian: {spec.bohemian}</p>
                </div>
              ))}
            </div>
          </div>
        )}

       
        {product.variants?.length > 0 && (
          <div>
            <h2 className="text-black text-lg font-semibold mb-3">
              Variants
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {product.variants.map((v) => (
                <div
                  key={v.id}
                  className="bg-gray-50 rounded-lg p-3 shadow-sm"
                >
                  <p className="text-sm ">
                    <span className="font-bold">Price: </span>
                    <span className="line-through text-red-500 font-medium">
                      ₹{v.price}
                    </span>{" "}
                    Sale: ₹{v.salePrice}
                  </p>
                  <p className="text-sm mt-3">
                    <span className="font-semibold">Colors: </span>
                    {v.colors.join(", ")}
                  </p>
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {v.images.map((img, j) => (
                      <img
                        key={j}
                        src={img}
                        alt="variant"
                        className="w-24 h-24 rounded-md  object-cover"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductAvaliable;
