import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

export function Card({ className, children, onClick, ...props }) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={twMerge(
                'glass rounded-xl p-6 shadow-lg transition-all',
                onClick ? 'cursor-pointer glass-hover' : '',
                className
            )}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.div>
    );
}
