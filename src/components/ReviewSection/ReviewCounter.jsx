import { motion } from "framer-motion";

const ReviewCounter = () => {
  return (
    <div className="flex gap-8 justify-center my-6">
      <motion.div whileHover={{ scale: 1.05 }}>
        <p className="text-2xl font-bold">4.8 ⭐</p>
        <p className="text-sm text-gray-500">Avg Rating</p>
      </motion.div>

      <motion.div whileHover={{ scale: 1.05 }}>
        <p className="text-2xl font-bold">25k+</p>
        <p className="text-sm text-gray-500">Happy Customers</p>
      </motion.div>

      <motion.div whileHover={{ scale: 1.05 }}>
        <p className="text-2xl font-bold">1L+</p>
        <p className="text-sm text-gray-500">Orders</p>
      </motion.div>
    </div>
  );
};

export default ReviewCounter;
