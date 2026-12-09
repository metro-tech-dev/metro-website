import type { FC } from 'react';
export const LoadingSpinner:FC<{size?:'sm'|'md'|'lg';label?:string}>=({size='md',label='Loading'})=>{const sizes={sm:'h-4 w-4',md:'h-6 w-6',lg:'h-9 w-9'};return <span role="status" aria-label={label} className={`inline-block animate-spin rounded-full border-2 border-current border-r-transparent ${sizes[size]}`}/>};
