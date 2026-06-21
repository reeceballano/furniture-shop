import React from 'react'

type HeadingProps = {
    type: number;
    children: React.ReactNode;
    className?: string;
}

export default function Heading({ type = 1, className, children }: HeadingProps) {
    const Tag = `h${type}` as const; //unchangeable

    const headingSize = () => {
        switch(type) {
            case 1:
                return 'text-5xl md:text-6xl/18'
            case 2:
                return 'text-4xl md:text-5xl/16'
            case 3:
                return 'text-3xl md:text-4xl/16'
            case 4:
                return 'text-2xl md:text-3xl/16'
            case 5:
                return 'text-xl md:text-2xl/16'
            case 6:
                return 'text-lg md:text-xl/16'
        }
    }

    return (
        <Tag className={`header-type-${type} ${headingSize()} ${className} font-satoshi`}>
            {children}
        </Tag>
    )
}