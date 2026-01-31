import { useState } from 'react'
import './App.css'
import './index.css'
import { ProductGrid } from './components/ProductGrid'
import { products } from './data'

function App() {
  const [count, setCount] = useState([])

  const addToCart = (product) => {
    setCount((prev) => [...prev, product])
  }

  return (
    <div className="bg-[#f5f5f5] min-h-screen">
      <div className="mx-auto px-4 py-6 text-center">
        <p>UI Mini Project</p>
        <h1 className="text-3xl font-bold">Mini Cart</h1>
        <p className="text-[#555]">
          Four stacked product cards with images, prices, and add-to-cart buttons.
        </p>

        <ProductGrid products={products} count={count} onAddToCart={addToCart} />
      </div>
    </div>
  )
}

export default App
