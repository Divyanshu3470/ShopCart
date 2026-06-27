import React from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Cards from '../components/Cards'

function Shop() {
    const { products } = useContext(ShopContext)

    return (
        <div className="flex justify-center">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
                {/* {
                console.log(products)
                console.log(Array.isArray(products))
                console.log(products.length)
            } */}
                {products.length > 0 ? (
                    products.map((item, index) => (
                        <Cards key={index} id={item.id} name={item.title} description={item.description} image={item.thumbnail} price={item.price} />
                    ))
                ) : (
                    <p>No Products Found</p>
                )}
            </div>
        </div>
    )
}

export default Shop
