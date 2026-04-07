import React from 'react';

interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Card({ title, children, className = '' }: CardProps) {
  return (
    <div className={`glass-panel card-container ${className}`}>
      {title && <h2 className="card-title">{title}</h2>}
      <div>{children}</div>
    </div>
  );
}
