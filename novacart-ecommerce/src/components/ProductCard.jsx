import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { addToCart } from '../features/cart/cartSlice.js'

function ProductCard({ product }) {
    const dispatch = useDispatch()

    function handleAddToCart() {
        dispatch(addToCart(product))
    }

    return (
        <article className="group overflow-hidden rounded-xl bg-white">

            {/* Product Image */}
            <Link
                to={`/product/${product.id}`}
                className="block overflow-hidden rounded-xl bg-gray-100 p-4"
            >
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-48 w-full object-contain transition duration-300 group-hover:scale-105"
                />
            </Link>

            {/* Product Information */}
            <div className="pt-4">

                <Link to={`/product/${product.id}`}>
                    <h3 className="line-clamp-2 min-h-12 font-bold text-gray-900 hover:text-gray-600">
                        {product.title}
                    </h3>
                </Link>

                {/* Product Rating */}
                <div className="mt-2 flex items-center gap-2">
                    <span className="text-yellow-500">★</span>

                    <span className="text-sm font-medium text-gray-700">
                        {product.rating}
                    </span>

                    <span className="text-xs text-gray-400">
                        / 5
                    </span>
                </div>

                {/* Product Price */}
                <p className="mt-2 text-xl font-extrabold text-black">
                    ${product.price.toFixed(2)}
                </p>

                {/* Add to Cart */}
                <button
                    type="button"
                    onClick={handleAddToCart}
                    className="mt-4 w-full rounded-full bg-black px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                >
                    Add to Cart
                </button>

            </div>

        </article>
    )
}

export default ProductCard