import React from 'react'
import Link from 'next/link'
import { categories } from '@/utils/common'

const CategoryNavbar = () => {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container">
        <div className="flex items-center justify-center overflow-x-auto py-4">
          <div className="flex items-center gap-8 min-w-max">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={category.link}
                className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 min-w-[80px] group"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-primary-50 transition-colors duration-200">
                  <img 
                    src={category.icon} 
                    alt={category.name} 
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <span className="text-xs font-medium text-gray-700 text-center leading-tight group-hover:text-primary-600 transition-colors duration-200">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}


export default CategoryNavbar;


