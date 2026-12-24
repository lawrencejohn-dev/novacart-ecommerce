import { useGetAllProductsQuery } from "../features/products/productsApi.js";
import ProductCard from "./ProductCard.jsx";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

function ProductList({ limit, showFilters = true, offset = 0 }) {
    const [searchParams, setSearchParams] = useSearchParams()
    const [searchTerm, setSearchTerm] = useState('')

    const selectedCategory = searchParams.get('category') || 'All'
    const { data, isLoading, isError } = useGetAllProductsQuery()

        const categories = [
        'All',
        ...new Set(data?.products?.map((product) => product.category) || [])
    ]

    const filteredProducts = data?.products?.filter((product) => {
        const matchesCategory =
            selectedCategory === 'All' ||
            product.category === selectedCategory

        const matchesSearch =
            product.title.toLowerCase().includes(searchTerm.toLowerCase())

        return matchesCategory && matchesSearch
    }) || []

    const displayedProducts = limit
        ? filteredProducts.slice(offset, offset + limit)
        : filteredProducts

    if (isLoading) {
        return <p>Loading products...</p>
    }

    if (isError) {
        return <p>Something went wrong loading products.</p>
    }

    return (
        <section className="bg-white text-gray-900">

            {showFilters && (
                <>
                    {/* Search Input */}
                    <div className="mb-8">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            placeholder="Search for products..."
                            className="w-full rounded-full border border-gray-300 px-6 py-4 outline-none focus:border-black"
                        />
                    </div>
                </>
            )}

            {showFilters && (
                <div className="mb-8 flex flex-wrap gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => {
                                if (category === 'All') {
                                    setSearchParams({})
                                } else {
                                    setSearchParams({ category })
                                }
                            }}
                            className={`rounded-full px-5 py-2 text-sm font-medium capitalize transition ${
                                selectedCategory === category
                                    ? 'bg-black text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {category.replaceAll('-', ' ')}
                        </button>
                    ))}
                </div>
            )}

            {/* Products Grid */}
            {displayedProducts.length > 0 ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                    {displayedProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            ) : (
                <p className="py-12 text-center text-gray-500">
                    No products found. Try another search or category.
                </p>
            )}

        </section>
    )
}

export default ProductList