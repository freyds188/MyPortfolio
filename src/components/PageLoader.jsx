import { motion } from "framer-motion";

const PageLoader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 220 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="h-[2px] bg-accent"
      />
    </motion.div>
  );
};

export default PageLoader;
