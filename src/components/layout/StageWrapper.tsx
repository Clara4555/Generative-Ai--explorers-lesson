import { motion } from 'framer-motion';

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.95
  }),
  center: {
    z: 1,
    x: 0,
    opacity: 1,
    scale: 1
  },
  exit: (direction: number) => ({
    z: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.95
  })
};

export function StageWrapper({ children, direction, id }: { children: React.ReactNode, direction: number, id: number }) {
  return (
    <motion.div
      key={id}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.3 }
      }}
      className="absolute inset-0 flex flex-col p-4 sm:p-8 overflow-y-auto z-10"
    >
      {children}
    </motion.div>
  );
}