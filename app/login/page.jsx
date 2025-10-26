"use client";
import React, { useState } from "react";
import { Checkbox, FormControlLabel } from "@mui/material";
import { FaArrowRight } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { FaApple } from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function page() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleLogin = (e) => {
    e.preventDefault();
    const { email, password } = formData;
    if (
      (email === "harish@gmail.com" && password === "Test@123") ||
      (email === "harish003@gmail.com" && password === "Test@123")
    ) {
      sessionStorage.setItem("isLoggedIn", "true");
      router.push("/");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className=" flex justify-center gap-5 sm:gap-7 md:gap-7 lg:gap-12 xl:gap-16 px-4 py-8 sm:p-5 md:p-8 lg:p-12">
      <div className=" py-6 sm:px-10 flex flex-col gap-4 bg-white rounded-2xl">
        <div>
          <h3 className="text-3xl font-bold">Login</h3>
          <button className=" font-semibold ">
            Don't have an account ?{" "}
            <Link href={"/register"} className=" underline text-[#FF0000]">
              Sign up
            </Link>
          </button>
        </div>
        <input
          type="text"
          placeholder="Username or Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="p-2 border border-gray-500 placeholder:text-stone-500 bg-transparent rounded-md"
        />
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          className="p-2 border border-gray-500 placeholder:text-stone-500 bg-transparent rounded-md"
        />
        <FormControlLabel
          control={
            <Checkbox
              sx={{
                color: "black",
                "&.Mui-checked": {
                  color: "black",
                },
              }}
            />
          }
          label={
            "Keep me logged in - applies to all log in options below. More info"
          }
        />
        <button
          onClick={handleLogin}
          className=" flex items-center justify-between w-full bg-[#232321] text-white py-3 px-5 text-sm rounded-md font-semibold hover:bg-gray-800"
        >
          <p>EMAIL LOGIN</p>
          <FaArrowRight />
        </button>
        <div className=" grid grid-cols-3 items-center gap-4 text-2xl">
          <div className=" flex items-center justify-center border border-stone-500 py-3 px-6 rounded-xl bg-transparent">
            <FcGoogle />
          </div>
          <div className=" flex items-center justify-center border border-stone-500 py-3 px-6 rounded-xl bg-transparent">
            <FaApple />
          </div>
          <div className=" flex items-center justify-center border border-stone-500 py-3 px-6 rounded-xl bg-transparent">
            <FaFacebook className=" text-blue-600" />
          </div>{" "}
        </div>
        <div className=" font-medium text-center">
          By clicking 'Log In' you agree to our website EliteKickzClub{" "}
          <span className=" underline"> Terms & Conditions</span>, EliteKickz{" "}
          <span className=" underline"> Privacy Notice</span> and
          <span className=" underline"> Terms & Conditions</span>.
        </div>
      </div>
    </div>
  );
}

// "use client";
// import React, { useState } from "react";
// import { Checkbox, FormControlLabel } from "@mui/material";
// import { FaArrowRight } from "react-icons/fa";
// import { FcGoogle } from "react-icons/fc";
// import { FaFacebook } from "react-icons/fa";
// import { FaApple } from "react-icons/fa";
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// export default function page() {
//   const router = useRouter();

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const handleLogin = (e) => {
//     e.preventDefault();
//     if (
//       (email === "harish@gmail.com" && password === "Test@123") ||
//       (email === "harish003@gmail.com" && password === "Test@123")
//     ) {
//       router.push("/");
//     } else {
//       alert("Invalid credentials");
//     }
//   };

//   return (
//     <div className=" flex justify-center gap-5 sm:gap-7 md:gap-7 lg:gap-12 xl:gap-16 px-4 py-8 sm:p-5 md:p-8 lg:p-12">
//       <div className=" py-6 sm:px-10 flex flex-col gap-4 bg-white rounded-2xl">
//         <div>
//           <h3 className="text-3xl font-bold">Login</h3>
//           <button className=" font-semibold ">
//             Don't have an account ?{" "}
//             <Link href={"/register"} className=" underline text-[#FF0000]">
//               Sign up
//             </Link>
//           </button>
//         </div>
//         <input
//           type="text"
//           placeholder="Username or Email"
//           value={formData.email}
//           onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//           className="p-2 border border-gray-500 placeholder:text-stone-500 bg-transparent rounded-md"
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={(e) =>
//             setFormData({ ...formData, password: e.target.value })
//           }
//           className="p-2 border border-gray-500 placeholder:text-stone-500 bg-transparent rounded-md"
//         />
//         <FormControlLabel
//           control={
//             <Checkbox
//               sx={{
//                 color: "black",
//                 "&.Mui-checked": {
//                   color: "black",
//                 },
//               }}
//             />
//           }
//           label={
//             "Keep me logged in - applies to all log in options below. More info"
//           }
//         />
//         <button
//           onClick={handleLogin}
//           className=" flex items-center justify-between w-full bg-[#232321] text-white py-3 px-5 text-sm rounded-md font-semibold hover:bg-gray-800"
//         >
//           <p>EMAIL LOGIN</p>
//           <FaArrowRight />
//         </button>
//         <div className=" grid grid-cols-3 items-center gap-4 text-2xl">
//           <div className=" flex items-center justify-center border border-stone-500 py-3 px-6 rounded-xl bg-transparent">
//             <FcGoogle />
//           </div>
//           <div className=" flex items-center justify-center border border-stone-500 py-3 px-6 rounded-xl bg-transparent">
//             <FaApple />
//           </div>
//           <div className=" flex items-center justify-center border border-stone-500 py-3 px-6 rounded-xl bg-transparent">
//             <FaFacebook className=" text-blue-600" />
//           </div>{" "}
//         </div>
//         <div className=" font-medium text-center">
//           By clicking 'Log In' you agree to our website EliteKickzClub{" "}
//           <span className=" underline"> Terms & Conditions</span>, EliteKickz{" "}
//           <span className=" underline"> Privacy Notice</span> and
//           <span className=" underline"> Terms & Conditions</span>.
//         </div>
//       </div>

//       {/* <div className=" bg-gray-100 rounded-lg py-7 px-8 font-medium h-fit">
//         <h1 className=" text-3xl sm:text-4xl font-bold mb-4">
//           Join EliteKickz Club Get Rewarded Today.
//         </h1>
//         <p className="text-gray-700 mb-4">
//           As a EliteKickz Club member, you get rewarded with what you love for
//           doing what you love. Sign up today and receive immediate access to
//           these Level 1 benefits:
//         </p>
//         <ul className="list-disc list-inside mb-4 text-gray-700">
//           <li>Free shipping</li>
//           <li>A 15% off voucher for your next purchase</li>
//           <li>Access to Members Only products and sales</li>
//           <li>Access to adidas Running and Training apps</li>
//           <li>Special offers and promotions</li>
//         </ul>
//         <p className="text-gray-700 mb-6">
//           Join now to start earning points, reach new levels, and unlock more
//           rewards and benefits from adiClub.
//         </p>
//         <button className=" flex items-center justify-between w-full bg-[#232321] text-white py-3 px-5 text-sm rounded-md font-semibold hover:bg-gray-800">
//           <p>JOIN THE CLUB</p>
//           <FaArrowRight />
//         </button>
//       </div> */}
//     </div>
//   );
// }
