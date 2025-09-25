import { ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'

interface IconButtonProps {
  icon?: ReactNode
  count?: number
  buttonClassName?: string
}

export default function IconButton({ icon, count, buttonClassName }: IconButtonProps) {
  const [itemCount, setitemCount] = useState(12)

  return (
            <div className="relative inline-block">
            <button className={`menu-button rounded-full text-white ${buttonClassName ?? ''}`}>
                {/* <ShoppingCart className="w-6 h-6" /> */}
                {icon}
            </button>

            {/* {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full p-1">
                    {itemCount}
                </span>
            )} */}
            {count !== undefined && count > 0 && (
        <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full p-1">
          {count}
        </span>
      )}
        </div>
  )
}