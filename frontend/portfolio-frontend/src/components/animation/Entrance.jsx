import React from "react";
import { motion } from "framer-motion"; // ✅ WAJIB



function Entrance({ children }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
                duration: 0.4,
                scale: { type: "spring", visualDuration: 0.4, bounce: 0.5 },
            }}
         
            className="w-full h-full"
        >
            {children}
        </motion.div>
    )
}

export default Entrance;