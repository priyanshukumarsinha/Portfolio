import { type ReactNode } from 'react'
import { motion } from "framer-motion"


const RectangleBox = ({children, className}: {children: ReactNode, className?: string}) => {
  return (
    <>
      <motion.div 
        whileHover={{ scale: 1.03 }}
        className= {`group cursor-pointer w-30 h-30 flex flex-col text-foreground justify-center items-center 
                   border border-border rounded-xs 
                   bg-gradient-to-b from-surface to-transparent ${className}`}
      >
        {children}
      </motion.div>
    </>
  )
}

export default RectangleBox
