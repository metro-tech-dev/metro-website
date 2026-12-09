import type { FC, HTMLAttributes } from 'react';
export interface CardProps extends HTMLAttributes<HTMLDivElement>{variant?:'default'|'elevated'|'dark'}
export const Card:FC<CardProps>=({variant='default',className='',...props})=>{const variants={default:'bg-surface',elevated:'bg-surface-elevated shadow-md',dark:'bg-surface-dark text-inverse'};return <div className={`rounded-card ${variants[variant]} ${className}`} {...props}/>};
