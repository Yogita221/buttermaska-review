import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { useState } from "react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";



const images = [
  "https://www.maskabutters.in/cdn/shop/files/1stimage_4469f306-6e8b-4310-90ef-4d929a334fd7.jpg?v=1751095417&width=493",
  "https://www.maskabutters.in/cdn/shop/files/3_42ab3ae5-1b1c-4732-9a00-e517fcdc26de.jpg?v=1751095628&width=493",
  "https://www.maskabutters.in/cdn/shop/files/4thimage_4bc0d6c8-4151-492b-a92a-5f58c48c431f.jpg?v=1751095417&width=493",
  "https://www.maskabutters.in/cdn/shop/files/5thslide_e07d257e-b1cf-4e8f-8a85-a9a1d16fc6bc.jpg?v=1751095417&width=493",
  "https://www.maskabutters.in/cdn/shop/files/4thimage_8d0b06ab-4d96-4376-a95d-24e506069805.jpg?v=1751095351&width=493"
];

const ProductDetails = () => {

  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-2 gap-12">



  {/* LEFT : Swiper Image Slider */}
<div className="bg-[#f0d2ad] rounded-xl p-3 h-[520px]">
  <Swiper
    modules={[Navigation, Pagination]}
    navigation
    pagination={{ clickable: true }}
    loop={true}
    spaceBetween={20}
    speed={700}
    onSlideChange={(Swiper) => setActiveImage(Swiper.realIndex)}
    className="rounded-xl h-full"
  >
    {images.map((img, index) => (
      <SwiperSlide key={index}>
        <div className="w-full h-full flex justify-center items-center">
          <img
            src={img}
            alt="Maska Peanut Butter"
            className="w-full h-full object-contain"
          />
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
</div>


      {/* RIGHT : Product Info */}
      <div>
        <p className="text-xl text-gray-500 mb-1">Maskabutters</p>

        <h1 className="text-3xl font-semibold mb-4 mt-4">
          Chatpata Peanut Butter (Spicy)
        </h1>

        {/* Size */}
        <div className="mb-4">
          <p className="text-sm mb-2">Size</p>
          <div className="flex gap-3">
            <span className="border px-4 py-1 rounded-md">300g</span>
            <span className="border px-4 py-1 rounded-md font-medium">
              500g
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3 mb-2">
          <p className="line-through text-gray-400">Rs. 339.00</p>
          <p className="text-2xl font-semibold">Rs. 288.20</p>
          <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
            Sale
          </span>
        </div>

        <p className="text-sm text-gray-500 mb-4">Free Shipping</p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-6">
          <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded flex items-center gap-1 text-sm">
            4.74 <FaStar />
          </span>
          <span className="text-sm text-gray-500">
            10000+ units sold
          </span>
        </div>

        {/* Quantity */}
        <div className="mb-6">
          <p className="text-sm mb-2">Quantity</p>
          <div className="border rounded-md w-32 flex justify-between px-4 py-2">
            <span>-</span>
            <span>1</span>
            <span>+</span>
          </div>
        </div>

        {/* Add to Cart */}
        <div className="bg-[#f3d5af] border rounded-md py-3 text-center font-bold mb-8 borde">
          Add to cart
        </div>

        {/* Icons */}
        <div className="grid grid-cols-3 gap-4 text-center text-sm text-gray-600">
          <div className="border rounded-lg py-4">
            Lab Tested
          </div>
          <div className="border rounded-lg py-4">
            Backed by Science
          </div>
          <div className="border rounded-lg py-4">
            Fast Shipping
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
