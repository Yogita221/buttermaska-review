import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaStar, FaCheckCircle } from "react-icons/fa";

import "swiper/css";

const reviews = [
  {
    name: "Kavya Mishra",
    image: "https://i.pravatar.cc/150?img=32",
    rating: 5,
    text: "Peanut butter that actually feels premium. Smooth, tasty & healthy!",
    city: "Ranchi",
    color: "from-pink-100 to-orange-100"
  },
  {
    name: "Prachi Khanna",
    image: "https://i.pravatar.cc/150?img=45",
    rating: 5,
    text: "My mornings are incomplete without this. Toast + maska = ❤️",
    city: "Nashik",
    color: "from-yellow-100 to-amber-100"
  },
  {
    name: "Divya Rao",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 4,
    text: "Healthy never tasted this good. Love the texture.",
    city: "Pune",
    color: "from-emerald-100 to-teal-100"
  },
  {
    name: "Kavya Mishra",
    image: "https://i.pravatar.cc/150?img=32",
    rating: 5,
    text: "Peanut butter that actually feels premium. Smooth, tasty & healthy!",
    city: "Ranchi",
    color: "from-pink-100 to-orange-100"
  },
  {
    name: "Prachi Khanna",
    image: "https://i.pravatar.cc/150?img=45",
    rating: 5,
    text: "My mornings are incomplete without this. Toast + maska = ❤️",
    city: "Nashik",
    color: "from-yellow-100 to-amber-100"
  },
];

const ReviewSection = () => {
  return (
    <section className="py-20 bg-[#fffaf5]">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <h2 className="text-5xl font-semibold font-style: italic">
          Loved by Thousands ❤️
        </h2>
        <p className="text-gray-500 mt-2 text-lg">
          Real people. Real stories. Real love.
        </p>
      </motion.div>

      {/* Swiper */}
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2500 }}
        loop
        spaceBetween={30}
        slidesPerView={1.2}
        breakpoints={{
          768: { slidesPerView: 2.5 }
        }}
        className="px-6"
      >
        {reviews.map((review, index) => (
          <SwiperSlide key={index}>
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200 }}
              className={`p-6 rounded-2xl bg-gradient-to-br ${review.color} shadow-lg`}
            >
              {/* User */}
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-12 h-12 rounded-full border"
                />
                <div>
                  <p className="font-medium">{review.name}</p>
                  <p className="text-xs text-gray-500">{review.city}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-500" />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-gray-700 mb-4">
                “{review.text}”
              </p>

              {/* Badge */}
              <div className="flex items-center gap-2 text-xs text-green-700">
                <FaCheckCircle />
                Verified Buyer
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default ReviewSection;
