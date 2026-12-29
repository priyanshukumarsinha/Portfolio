// import React from 'react'
import { MdArrowOutward } from "react-icons/md";
import { motion } from 'motion/react';

interface BlogProps {
    title: string;
    link: string;
}

const BlogDiv = ({blog}:{blog:BlogProps}) => {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="w-full border border-border rounded-lg p-4 md:p-5 bg-gradient-to-br from-surface to-transparent hover:border-border-hover transition-all duration-300 group"
    >
      <div className="flex justify-between items-start gap-3 w-full">
        <div className="flex flex-col gap-2 flex-1 min-w-0">
          <h3 className="font-semibold text-sm md:text-base text-foreground group-hover:text-foreground-strong transition-colors">
            {blog.title}
          </h3>
        </div>

        {/* Arrow Icon */}
        <div className="flex justify-center items-center flex-shrink-0 mt-0.5 text-foreground-faint group-hover:text-foreground transition-colors">
          <MdArrowOutward className="text-base md:text-lg" />
        </div>
      </div>
    </motion.div>
  )
}

export default BlogDiv