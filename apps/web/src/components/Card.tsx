import 'use-client';

import { motion } from 'framer-motion';
import React from 'react';

interface CardProps {
  title: string;
  description?: string;
  value?: string | number;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  interactive?: boolean;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  value,
  icon,
  children,
  className = '',
  onClick,
  interactive = false,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={interactive ? { y: -4 } : undefined}
      className={`rounded-lg border border-border bg-card p-6 transition-shadow ${
        interactive ? 'cursor-pointer hover:shadow-lg' : ''
      } ${className}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-semibold text-foreground">{title}</h3>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>
        {icon && <div className="ml-4 text-muted-foreground">{icon}</div>}
      </div>

      {value && <p className="mt-4 text-2xl font-bold">{value}</p>}
      {children && <div className="mt-4">{children}</div>}
    </motion.div>
  );
};
