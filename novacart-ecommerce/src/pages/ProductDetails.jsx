import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useGetProductByIdQuery } from "../features/products/productsApi.js";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice.js";

function ProductDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const [cartMessage, setCartMessage] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(null);

    const { data: product, isLoading, isError } = useGetProductByIdQuery(id)

    const isInStock = product?.stock > 0;

    useEffect(() => {
        setSelectedImage(null)
        setQuantity(1)
        setCartMessage('')
    }, [id]);

    const productImages = product?.images?.length
        ? product.images
        : product?.thumbnail
            ? [product.thumbnail]
            : [];

    const mainImage = selectedImage || productImages[0]

    function handleAddToCart() {
        if (!isInStock) {
            setCartMessage('Sorry, this product is currently out of stock.');
            return;
        }

        for (let i = 0; i < quantity; i++) {
            dispatch(addToCart(product));
        }

        setCartMessage(`${quantity} unit(s) added to your cart successfully!`);
    }

    if (isLoading) {
        return (
            <main className="min-h-screen p-6">
                <p className="text-lg font-semibold">
                    Loading product...
                </p>
            </main>
        )
    }

    if (isError || !product) {
        return (
            <main className="min-h-screen p-6">
                <p className="text-lg font-semibold text-red-600">
                    Sorry, we could not load this product.
                </p>
            </main>
        )
    }

    return (
        <main className="min-h-screen bg-gray-50 p-6 text-black">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 rounded-xl bg-white p-6 shadow-sm md:grid-cols-2">

                <div>
                    <div className="flex h-96 items-center justify-center rounded-xl bg-gray-100 p-6">
                        {mainImage ? (
                            <img
                                src={mainImage}
                                alt={product.title}
                                className="h-full w-full object-contain"
                            />
                        ) : (
                            <p className="text-gray-500">
                                No product image available.
                            </p>
                        )}
                    </div>

                    {productImages.length > 1 && (
                        <div className="mt-4 flex flex-wrap gap-3">
                            {productImages.map((image, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => setSelectedImage(image)}
                                    className={`h-20 w-20 overflow-hidden rounded-lg border-2 bg-white p-2 ${
                                        mainImage === image
                                            ? 'border-black'
                                            : 'border-gray-200 hover:border-gray-400'
                                    }`}
                                >
                                    <img
                                        src={image}
                                        alt={`${product.title} image ${index + 1}`}
                                        className="h-full w-full object-contain"
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div>
                    <h1 className="text-3xl font-bold">
                        {product.title}
                    </h1>

                    <p className="mt-4 text-2xl font-bold">
                        ${product.price.toFixed(2)}
                    </p>

                    {product.discountPercentage > 0 && (
                        <p className="mt-2 inline-block rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-600">
                            {product.discountPercentage.toFixed(1)}% OFF
                        </p>
                    )}
                    <p className="mt-4 leading-7 text-gray-600">
                        {product.description}
                    </p>

                    <div className="mt-6 space-y-2">
                        <p>
                            <span className="font-semibold">Brand:</span> {product.brand || 'Not available'}
                        </p>

                        <p>
                            <span className="font-semibold">Category:</span> {product.category}
                        </p>

                        <p>
                            <span className="font-semibold">Rating:</span> {product.rating} / 5
                        </p>
                    </div>

                    <div className="mt-4 space-y-2">
                        <p>
                            <span className="font-semibold">Availability:</span> {' '}
                            <span className={isInStock ? 'text-green-600' : 'text-red-600'}>
                                {isInStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </p>

                        <p>
                            <span className="font-semibold">Units Available:</span> {product.stock}
                        </p>
                    </div>

                    <div className="mt-8">

                        <p className="mb-3 text-sm text-gray-600">
                            {product.stock} units currently available.
                        </p>

                        <div className="mb-5">
                            <p className="mb-2 text-sm font-semibold">
                                Select Quantity
                            </p>

                            <div className="flex items-center gap-4">
                                <button
                                    type="button"
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    disabled={quantity <= 1}
                                    className="rounded-lg bg-gray-200 px-4 py-2 font-bold hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    -
                                </button>

                                <span className="min-w-8 text-center text-lg font-semibold">
                                    {quantity}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                    disabled={quantity >= product.stock}
                                    className="rounded-lg bg-gray-200 px-4 py-2 font-bold hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleAddToCart}
                            disabled={!isInStock}
                            className={`w-full rounded-full px-6 py-3 font-semibold text-white ${
                                isInStock
                                    ? 'bg-black hover:bg-gray-800'
                                    : 'cursor-not-allowed bg-gray-400'
                            }`}
                        >
                            {isInStock ? 'Add to Cart' : 'Out of Stock'}
                        </button>

                        {cartMessage && (
                            <p className="mt-4 text-sm font-semibold text-green-600">
                                {cartMessage}
                            </p>
                        )}
                    </div>
                </div>
                
            </div>
        </main>
    )
}


export default ProductDetails;