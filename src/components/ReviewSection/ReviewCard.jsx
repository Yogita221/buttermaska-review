import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const ReviewCard = ({ review }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white shadow-md rounded-xl p-4"
    >
      <div className="flex items-center gap-1 text-yellow-500">
        {[...Array(review.rating)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      <p className="text-gray-700 my-3">"{review.comment}"</p>
      <p className="font-semibold">{review.name}</p>
    </motion.div>
  );
};

export default ReviewCard;
