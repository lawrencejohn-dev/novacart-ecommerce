import { useSelector, useDispatch } from 'react-redux'
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../features/cart/cartSlice.js'

function CartPage() {
    const items = useSelector((state) => state.cart.items)
    const dispatch = useDispatch()

    const subtotal = items.reduce((total, item) => {
        return total + item.price * item.quantity
    }, 0)

    const shipping = 5
    const orderTotal = subtotal + shipping

    return (
        <main className="min-h-screen bg-gray-50 p-6 text-black">
            <h1 className="mb-6 text-3xl font-bold">
                Your Cart
            </h1>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {items.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div className="space-y-4 md:col-span-2">
                    {items.map((item) => (
                        <div 
                            key={item.id} 
                            className="flex flex-col items-start gap-4 rounded-lg bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                        >
                            <img 
                                src={item.thumbnail} 
                                alt={item.title}
                                className="h-20 w-20 rounded-lg bg-gray-100 object-contain"
                            />
                            <div className="min-w-0 flex-1">
                                <h2 className="text-lg font-semibold">
                                    {item.title}
                                </h2>

                                <p>Price ${item.price.toFixed(2)}</p>

                                <div className="mt-2 flex items-center gap-3">
                                    <button
                                        type="button"
                                        disabled={item.quantity <= 1}
                                        onClick={() => dispatch(decreaseQuantity({ id: item.id}))}
                                        className="rounded-lg bg-gray-200 px-3 py-1 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        type="button"
                                        disabled={item.quantity >= item.stock}
                                        onClick={() => dispatch(increaseQuantity({ id: item.id}))}
                                        className="rounded-lg bg-gray-200 px-3 py-1 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        +
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => dispatch(removeFromCart({ id: item.id}))}
                                    className="mt-2 text-sm font-semibold text-red-600 hover:text-red-800"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {
                items.length > 0 && (
                    <section className="h-fit rounded-lg bg-white p-6 shadow-sm">
                        <h2 className="mb-4 text-xl font-bold">
                            Order Summary
                        </h2>

                        <div className="mb-2 flex justify-between">
                            <span>Subtotal:</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>

                        <div className="mb-2 flex justify-between">
                            <span>Shipping:</span>
                            <span>${shipping.toFixed(2)}</span>
                        </div>

                        <hr className="my-4 border-gray-300" />

                        <div className="flex justify-between text-lg font-bold">
                            <span>Total:</span>
                            <span>${orderTotal.toFixed(2)}</span>
                        </div>
                    </section>
                )
            }
            </div>
        </main>
    )
}

export default CartPage