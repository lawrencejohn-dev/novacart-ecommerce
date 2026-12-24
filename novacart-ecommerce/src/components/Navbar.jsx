import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const cartCount = useSelector((state) =>
        state.cart.items.reduce(
            (total, item) => total + item.quantity,
            0
        )
    )

    return (
        <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

                {/* Store Logo */}
                <Link
                    to="/"
                    className="text-2xl font-extrabold tracking-tight text-black"
                >
                    NOVACART
                </Link>

                {/* Navigation Links */}
                <div className="hidden items-center gap-8 md:flex">

                    <Link
                        to="/"
                        className="font-medium text-gray-700 transition hover:text-black"
                    >
                        Home
                    </Link>

                    <Link
                        to="/shop"
                        className="font-medium text-gray-700 transition hover:text-black"
                    >
                        Shop
                    </Link>

                    <Link
                        to="/shop"
                        className="font-medium text-gray-700 transition hover:text-black"
                    >
                        Products
                    </Link>

                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="text-2xl font-bold text-black md:hidden"
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                >
                    {menuOpen ? '✕' : '☰'}
                </button>

                {/* Cart Link */}
                <Link
                    to="/cart"
                    className="flex items-center gap-2 rounded-full bg-black px-5 py-3 font-semibold text-white transition hover:bg-gray-800"
                >
                    <span aria-hidden="true">🛍️</span>
                    <span>Cart</span>

                    <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-black">
                        {cartCount}
                    </span>
                </Link>

            </nav>

            {/* Mobile Navigation Menu */}
            {menuOpen && (
                <div className="border-t border-gray-200 bg-white px-6 py-5 md:hidden">
                    <div className="flex flex-col gap-5">

                        <Link
                            to="/"
                            onClick={() => setMenuOpen(false)}
                            className="font-medium text-gray-700 hover:text-black"
                        >
                            Home
                        </Link>

                        <Link
                            to="/#new-arrivals"
                            onClick={() => setMenuOpen(false)}
                            className="font-medium text-gray-700 hover:text-black"
                        >
                            Shop
                        </Link>

                        <Link
                            to="/#new-arrivals"
                            onClick={() => setMenuOpen(false)}
                            className="font-medium text-gray-700 hover:text-black"
                        >
                            Products
                        </Link>

                    </div>
                </div>
            )}

        </header>
    )
}

export default Navbar