"use client";

import React, { useState, Suspense } from "react";
import Image from "next/image";
import { FaRegHeart } from "react-icons/fa6";
import { useSearchParams, useRouter } from "next/navigation";
import YouMayAlsoLike from "@/components/common/YouMayAlsoLike";
import { useCart } from "@/context/CartContext";

import product_img1 from "../assests/images/landing/shoe1.png";
import product_img2 from "../assests/images/landing/shoe2.png";
import product_img3 from "../assests/images/landing/shoe3.png";
import product_img4 from "../assests/images/landing/shoe4.png";

function ProductPageContent() {
  const sizeArray = [
    { size: 38, isAvailable: true },
    { size: 39, isAvailable: false },
    { size: 40, isAvailable: false },
    { size: 41, isAvailable: true },
    { size: 42, isAvailable: true },
    { size: 43, isAvailable: true },
    { size: 44, isAvailable: true },
    { size: 45, isAvailable: true },
    { size: 46, isAvailable: true },
    { size: 47, isAvailable: true },
    { size: 48, isAvailable: true },
  ];

  const searchParams = useSearchParams();
  const router = useRouter();
  const name = searchParams.get("name");
  const { addToCart } = useCart();

  const [selectedColor, setSelectedColor] = useState("black");
  const [selectedSize, setSelectedSize] = useState(sizeArray[0].size);
  const [addedToCart, setAddedToCart] = useState(false);

  const images = [product_img1, product_img2, product_img3, product_img4];
  const [selectedImage, setSelectedImage] = useState(images[0]);

  const handleAddToCart = () => {
    const product = {
      id: `product-${name || "shoe1"}-${selectedColor}-${selectedSize}`,
      name: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
      subtitle: "Men's Road Running Shoes",
      color: selectedColor === "black" ? "Shadow Navy" : "Army Green",
      price: 125.0,
      selectedSize,
      image:
        name === "shoe2"
          ? product_img2
          : name === "shoe3"
          ? product_img3
          : name === "shoe4"
          ? product_img4
          : product_img1,
    };

    addToCart(product);
    setAddedToCart(true);

    // Hide the success message after 3 seconds
    setTimeout(() => setAddedToCart(false), 3000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/cart");
  };

  return (
    <div className="px-3 py-8 sm:p-5 md:p-8 lg:p-10 flex flex-col gap-6 sm:gap-10">
      {/* ✅ Notification when added to cart */}
      {addedToCart && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
          ✓ Product added to cart!
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Desktop image */}
        <div className="hidden lg:col-span-2 lg:grid grid-cols-1 gap-4 h-fit">
          <Image
            className="rounded-tl-3xl w-full"
            src={
              name === "shoe2"
                ? product_img2
                : name === "shoe3"
                ? product_img3
                : name === "shoe4"
                ? product_img4
                : product_img1
            }
            alt="Product image"
          />
        </div>

        {/* Mobile images */}
        <div className="flex lg:hidden flex-col items-start">
          <div className="w-full max-h-96 object-cover mb-4">
            <Image
              src={selectedImage}
              alt="Selected"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="flex gap-2">
            {images.map((image, index) => (
              <button key={index} onClick={() => setSelectedImage(image)}>
                <Image
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className={`w-16 h-16 object-cover rounded-lg ${
                    selectedImage === image ? "ring-2 ring-blue-500" : ""
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <button className="bg-[#FF0000] pt-1 pb-1.5 px-3 font-medium text-white rounded-xl h-fit w-fit">
            New Release
          </button>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            ADIDAS 4DFWD X PARLEY RUNNING SHOES
          </h1>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#FF0000]">
            $125.00
          </p>

          {/* Color Selector */}
          <div className="my-2 flex flex-col gap-2">
            <h1 className="font-black text-xl">COLOR</h1>
            <div className="flex items-center gap-3">
              <div
                className={`${
                  selectedColor === "black" &&
                  "border-4 border-stone-700 p-1 rounded-full"
                }`}
              >
                <div
                  onClick={() => setSelectedColor("black")}
                  className="cursor-pointer bg-[#253043] p-3 rounded-full"
                ></div>
              </div>
              <div
                className={`${
                  selectedColor === "green" &&
                  "border-4 border-stone-700 p-1 rounded-full"
                }`}
              >
                <div
                  onClick={() => setSelectedColor("green")}
                  className="cursor-pointer bg-[#707E6E] p-3 rounded-full"
                ></div>
              </div>
            </div>
          </div>

          {/* Size Selector */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <h1 className="font-black text-xl">SIZE</h1>
              <h1 className="font-black text-xl underline">SIZE CHART</h1>
            </div>
            <div className="flex items-center gap-2 flex-wrap text-sm sm:text-base">
              {sizeArray.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedSize(item.size)}
                  className={`cursor-pointer py-2 px-4 sm:py-3 sm:px-5 rounded-xl font-medium ${
                    selectedSize === item.size
                      ? "text-white bg-[#232321]"
                      : item.isAvailable
                      ? "bg-white text-[#232321]"
                      : "bg-[#D2D1D3] text-[#8F8C91]"
                  }`}
                  disabled={!item.isAvailable}
                >
                  {item.size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart / Buy Buttons */}
          <div className="my-3 flex flex-col gap-2">
            <div className="flex items-center gap-2 w-full">
              <button
                onClick={handleAddToCart}
                className="w-full text-white bg-[#232321] py-3 px-6 font-medium text-sm rounded-lg hover:bg-[#3a3a38] transition-colors"
              >
                ADD TO CART
              </button>
              <button className="text-white bg-[#232321] py-3 px-6 font-medium text-sm rounded-lg hover:bg-[#3a3a38] transition-colors">
                <FaRegHeart className="text-xl" />
              </button>
            </div>
            <button
              onClick={handleBuyNow}
              className="text-white bg-[#FF0000] py-3 px-6 font-medium text-sm rounded-lg hover:bg-[#dd0000] transition-colors"
            >
              BUY IT NOW
            </button>
          </div>

          {/* Product Description */}
          <div className="flex flex-col gap-2 text-sm sm:text-base md:text-lg">
            <h1 className="font-black text-lg">ABOUT THE PRODUCT</h1>
            <p>Shadow Navy / Army Green</p>
            <p className="my-1.5">
              This product is excluded from all promotional discounts and
              offers.
            </p>
            <ul>
              <li className="list-disc list-inside">
                Pay over time in interest-free installments with Affirm, Klarna
                or Afterpay.
              </li>
              <li className="list-disc list-inside">
                Join adiClub to get unlimited free standard shipping, returns, &
                exchanges.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <YouMayAlsoLike />
    </div>
  );
}

// ✅ Wrap useSearchParams() inside Suspense to avoid build errors
export default function Page() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
      <ProductPageContent />
    </Suspense>
  );
}



// // app/product/page.js
// "use client";
// import React, { useState } from "react";
// import product_img1 from "../assests/images/landing/shoe1.png";
// import product_img2 from "../assests/images/landing/shoe2.png";
// import product_img3 from "../assests/images/landing/shoe3.png";
// import product_img4 from "../assests/images/landing/shoe4.png";
// import Image from "next/image";
// import { FaRegHeart } from "react-icons/fa6";
// import YouMayAlsoLike from "@/components/common/YouMayAlsoLike";
// import { useSearchParams, useRouter } from "next/navigation";
// import { useCart } from "@/context/CartContext";

// export default function Page() {
//   const sizeArray = [
//     { size: 38, isAvailable: true },
//     { size: 39, isAvailable: false },
//     { size: 40, isAvailable: false },
//     { size: 41, isAvailable: true },
//     { size: 42, isAvailable: true },
//     { size: 43, isAvailable: true },
//     { size: 44, isAvailable: true },
//     { size: 45, isAvailable: true },
//     { size: 46, isAvailable: true },
//     { size: 47, isAvailable: true },
//     { size: 48, isAvailable: true },
//   ];

//   const searchParams = useSearchParams();
//   const router = useRouter();
//   const name = searchParams.get("name");
//   const { addToCart } = useCart();

//   const [selectedColor, setSelectedColor] = useState("black");
//   const [selectedSize, setSelectedSize] = useState(sizeArray[0].size);
//   const [addedToCart, setAddedToCart] = useState(false);

//   const images = [product_img1, product_img2, product_img3, product_img4];
//   const [selectedImage, setSelectedImage] = useState(images[0]);

//   const handleAddToCart = () => {
//     const product = {
//       id: `product-${name || "shoe1"}-${selectedColor}-${selectedSize}`,
//       name: "ADIDAS 4DFWD X PARLEY RUNNING SHOES",
//       subtitle: "Men's Road Running Shoes",
//       color: selectedColor === "black" ? "Shadow Navy" : "Army Green",
//       price: 125.0,
//       selectedSize: selectedSize,
//       image:
//         name === "shoe2"
//           ? product_img2
//           : name === "shoe3"
//           ? product_img3
//           : name === "shoe4"
//           ? product_img4
//           : product_img1,
//     };

//     addToCart(product);
//     setAddedToCart(true);

//     // Reset the notification after 3 seconds
//     setTimeout(() => {
//       setAddedToCart(false);
//     }, 3000);
//   };

//   const handleBuyNow = () => {
//     handleAddToCart();
//     router.push("/cart");
//   };

//   return (
//     <div className="px-3 py-8 sm:p-5 md:p-8 lg:p-10 flex flex-col gap-6 sm:gap-10">
//       {/* Success notification */}
//       {addedToCart && (
//         <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
//           ✓ Product added to cart!
//         </div>
//       )}

//       <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
//         <div className="hidden lg:col-span-2 lg:grid grid-cols-1 gap-4 h-fit">
//           <Image
//             className="rounded-tl-3xl w-full"
//             src={
//               name === "shoe2"
//                 ? product_img2
//                 : name === "shoe3"
//                 ? product_img3
//                 : name === "shoe4"
//                 ? product_img4
//                 : product_img1
//             }
//             alt="Product image"
//           />
//         </div>
//         <div className="flex lg:hidden flex-col items-start">
//           <div className="w-full max-h-96 object-cover mb-4">
//             <Image
//               src={selectedImage}
//               alt="Selected"
//               className="w-full h-full object-cover rounded-lg"
//             />
//           </div>
//           <div className="flex gap-2">
//             {images.map((image, index) => (
//               <button key={index} onClick={() => setSelectedImage(image)}>
//                 <Image
//                   src={image}
//                   alt={`Thumbnail ${index + 1}`}
//                   className={`w-16 h-16 object-cover rounded-lg ${
//                     selectedImage === image ? "ring-2 ring-blue-500" : ""
//                   }`}
//                 />
//               </button>
//             ))}
//           </div>
//         </div>
//         <div className="lg:col-span-2 flex flex-col gap-4">
//           <button className="bg-[#FF0000] pt-1 pb-1.5 px-3 font-medium text-white rounded-xl h-fit w-fit">
//             New Release
//           </button>
//           <h1 className="text-3xl sm:text-4xl font-extrabold">
//             ADIDAS 4DFWD X PARLEY RUNNING SHOES
//           </h1>
//           <p className="text-2xl sm:text-3xl font-extrabold text-[#FF0000]">
//             $125.00
//           </p>
//           <div className="my-2 flex flex-col gap-2">
//             <h1 className="font-black text-xl">COLOR</h1>
//             <div className="flex items-center gap-3">
//               <div
//                 className={`${
//                   selectedColor === "black" &&
//                   "border-4 border-stone-700 p-1 rounded-full"
//                 }`}
//               >
//                 <div
//                   onClick={() => setSelectedColor("black")}
//                   className="cursor-pointer bg-[#253043] p-3 rounded-full"
//                 ></div>
//               </div>
//               <div
//                 className={`${
//                   selectedColor === "green" &&
//                   "border-4 border-stone-700 p-1 rounded-full"
//                 }`}
//               >
//                 <div
//                   onClick={() => setSelectedColor("green")}
//                   className="cursor-pointer bg-[#707E6E] p-3 rounded-full"
//                 ></div>
//               </div>
//             </div>
//           </div>
//           <div className="flex flex-col gap-1">
//             <div className="flex items-center justify-between">
//               <h1 className="font-black text-xl">SIZE</h1>
//               <h1 className="font-black text-xl underline">SIZE CHART</h1>
//             </div>
//             <div className="flex items-center gap-2 flex-wrap text-sm sm:text-base">
//               {sizeArray.map((item, index) => (
//                 <button
//                   onClick={() => setSelectedSize(item.size)}
//                   className={`cursor-pointer py-2 px-4 sm:py-3 sm:px-5 rounded-xl font-medium ${
//                     selectedSize === item.size
//                       ? "text-white bg-[#232321]"
//                       : item.isAvailable
//                       ? "bg-white text-[#232321]"
//                       : "bg-[#D2D1D3] text-[#8F8C91]"
//                   }`}
//                   key={index}
//                   disabled={!item.isAvailable}
//                 >
//                   {item.size}
//                 </button>
//               ))}
//             </div>
//           </div>

//           <div className="my-3 flex flex-col gap-2">
//             <div className="flex items-center gap-2 w-full">
//               <button
//                 onClick={handleAddToCart}
//                 className="w-full text-white bg-[#232321] py-3 px-6 font-medium text-sm rounded-lg hover:bg-[#3a3a38] transition-colors"
//               >
//                 ADD TO CART
//               </button>
//               <button className="text-white bg-[#232321] py-3 px-6 font-medium text-sm rounded-lg hover:bg-[#3a3a38] transition-colors">
//                 <FaRegHeart className="text-xl" />
//               </button>
//             </div>
//             <button
//               onClick={handleBuyNow}
//               className="text-white bg-[#FF0000] py-3 px-6 font-medium text-sm rounded-lg hover:bg-[#dd0000] transition-colors"
//             >
//               BUY IT NOW
//             </button>
//           </div>

//           <div className="flex flex-col gap-2 text-sm sm:text-base md:text-lg">
//             <h1 className="font-black text-lg">ABOUT THE PRODUCT</h1>
//             <p>Shadow Navy / Army Green</p>
//             <p className="my-1.5">
//               This product is excluded from all promotional discounts and
//               offers.
//             </p>
//             <ul>
//               <li className="list-disc list-inside">
//                 Pay over time in interest-free installments with Affirm, Klarna
//                 or Afterpay.
//               </li>
//               <li className="list-disc list-inside">
//                 Join adiClub to get unlimited free standard shipping, returns, &
//                 exchanges.
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//       <YouMayAlsoLike />
//     </div>
//   );
// }
