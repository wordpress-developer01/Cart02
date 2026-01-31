
import { ProductCard } from './ProductCard'

export const ProductGrid = ({ products, count, onAddToCart }) => {
  return (
    <div>
         <div className=' w-2/3 mx-auto my-7 bg-white rounded-lg border border-[#dddddd] px-4'>
        <div className='items-center mx-auto flex justify-between px-5 pt-5'>
         <span><h3 className='font-bold'>Your picks</h3></span>
         <span><p className='text-[#555] text-sm'>item: {count.length}</p></span>
         </div>
         <ProductCard  products={products}
        onAddToCart={onAddToCart}/>
      </div>
    </div>
  )
}
