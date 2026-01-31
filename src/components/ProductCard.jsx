import React from 'react'

export const ProductCard = ({ products, onAddToCart }) => {
  return (
    <div>
      {products.map((item) => (
        <div
          key={item.id}
          className="w-full text-left bg-[#f5f5f5] border border-[#dddddd] my-4 p-4 rounded-lg"
        >
          <div className="flex gap-4">
            
            {/* IMAGE */}
            <div className="w-40 h-28 flex-shrink-0">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover rounded-md"
              />
            </div>

            {/* CONTENT */}
            <div className="flex flex-col flex-1">
              <div>
                <h3 className="font-bold">{item.title}</h3>
                <p className="text-[#555]">{item.meta}</p>
              </div>

              {/* PRICE + BUTTON */}
              <div className="flex justify-between items-center mt-auto pt-4">
                <span className="font-semibold tabular-nums">
                  {item.price}$
                </span>
                <button onClick={() => onAddToCart(item)} className="px-4 py-2 rounded-md bg-blue-600 text-white">
                  Add to Cart
                </button>
              </div>

            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
