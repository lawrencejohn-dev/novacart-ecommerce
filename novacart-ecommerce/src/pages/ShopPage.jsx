import ProductList from '../components/ProductList.jsx'

function ShopPage() {
    return (
        <main className="min-h-screen bg-white px-6 py-12 text-gray-900">

            {/* Shop Page Heading */}
            <div className="mx-auto mb-10 max-w-7xl">
                <h1 className="text-3xl font-extrabold uppercase tracking-tight md:text-4xl">
                    Shop All Products
                </h1>

                <p className="mt-3 text-gray-500">
                    Discover products and find something you love.
                </p>
            </div>

            {/* Product Listing */}
            <div className="mx-auto max-w-7xl">
                <ProductList />
            </div>

        </main>
    )
}

export default ShopPage