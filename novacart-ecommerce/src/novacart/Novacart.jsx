import ProductList from '../components/ProductList.jsx'
import { Link } from 'react-router-dom'

function NovaCart() {
    return (
        <main className="min-h-screen bg-white text-black">

            {/* Homepage Hero Section */}
            <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-12 md:grid-cols-2 md:px-10 lg:py-20">

                {/* Hero Text */}
                <div>
                    <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                        FIND CLOTHES THAT MATCH YOUR STYLE
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-7 text-gray-600">
                        Discover the latest fashion and find pieces that
                        express your personality. Explore our collection
                        and create a style that feels uniquely yours.
                    </p>

                    <a
                        href="#new-arrivals"
                        className="mt-8 inline-block rounded-full bg-black px-10 py-4 font-semibold text-white transition hover:bg-gray-800"
                    >
                        Shop Now
                    </a>

                    {/* Store Statistics */}
                    <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">

                        <div>
                            <h2 className="text-3xl font-bold">
                                200+
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                International Brands
                            </p>
                        </div>

                        <div>
                            <h2 className="text-3xl font-bold">
                                2,000+
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                High-Quality Products
                            </p>
                        </div>

                        <div>
                            <h2 className="text-3xl font-bold">
                                30,000+
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Happy Customers
                            </p>
                        </div>

                    </div>
                </div>

                {/* Hero Image */}
                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000&auto=format&fit=crop"
                        alt="Fashion model wearing a stylish outfit"
                        className="h-[400px] w-full rounded-2xl object-cover md:h-[500px]"
                    />

                    <div className="absolute right-4 top-4 rounded-full bg-white px-4 py-2 shadow-md">
                        <span className="text-sm font-semibold">
                            Discover Your Style
                        </span>
                    </div>
                </div>

            </section>

            {/* Brand Logo Strip */}
            <section className="bg-black px-6 py-8">

                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-6 text-white">

                    <span className="text-2xl font-bold tracking-wider">
                        VERSACE
                    </span>

                    <span className="text-2xl font-extrabold tracking-tight">
                        ZARA
                    </span>

                    <span className="font-serif text-3xl font-bold">
                        GUCCI
                    </span>

                    <span className="font-serif text-3xl font-bold tracking-widest">
                        PRADA
                    </span>

                    <span className="text-xl font-semibold tracking-tight">
                        Calvin Klein
                    </span>

                </div>

            </section>

            {/* New Arrivals Section */}
            <section id="new-arrivals" className="mx-auto max-w-7xl px-6 py-16">

                <h2 className="mb-10 text-center text-3xl font-extrabold uppercase tracking-tight md:text-4xl">
                    New Arrivals
                </h2>

                <ProductList limit={4} showFilters={false} />

                <div className="mt-10 flex justify-center">
                    <Link
                        to="/shop"
                        className="rounded-full border border-gray-300 px-12 py-3 font-medium transition hover:bg-black hover:text-white"
                    >
                        View All
                    </Link>
                </div>

            </section>

            {/* Top Selling Section */}
            <section className="mx-auto max-w-7xl border-t border-gray-200 px-6 py-16">

                <h2 className="mb-10 text-center text-3xl font-extrabold uppercase tracking-tight md:text-4xl">
                    Top Selling
                </h2>

                <ProductList limit={4} showFilters={false} offset={4} />

                <div className="mt-10 flex justify-center">
                    <Link
                        to="/shop"
                        className="rounded-full border border-gray-300 px-12 py-3 font-medium transition hover:bg-black hover:text-white"
                    >
                        View All
                    </Link>
                </div>

            </section>

            {/* Browse by Dress Style Section */}
            <section className="mx-auto max-w-7xl px-6 py-16">

                <div className="rounded-3xl bg-gray-100 px-6 py-12 md:px-12">

                    <h2 className="mb-10 text-center text-3xl font-extrabold uppercase tracking-tight md:text-4xl">
                        Browse by Dress Style
                    </h2>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        {/* Casual Style */}
                        <Link
                            to="/shop?category=tops"
                            className="group relative h-64 overflow-hidden rounded-2xl bg-white"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900"
                                alt="Casual fashion style"
                                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />

                            <span className="absolute left-6 top-6 text-2xl font-bold text-black">
                                Casual
                            </span>
                        </Link>

                        {/* Formal Style */}
                        <Link
                            to="/shop?category=mens-shirts"
                            className="group relative h-64 overflow-hidden rounded-2xl bg-white"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900"
                                alt="Formal fashion style"
                                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />

                            <span className="absolute left-6 top-6 text-2xl font-bold text-black">
                                Formal
                            </span>
                        </Link>

                        {/* Party Style */}
                        <Link
                            to="/shop?category=womens-dresses"
                            className="group relative h-64 overflow-hidden rounded-2xl bg-white"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=900"
                                alt="Party fashion style"
                                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />

                            <span className="absolute left-6 top-6 text-2xl font-bold text-black">
                                Party
                            </span>
                        </Link>

                        {/* Gym Style */}
                        <Link
                            to="/shop?category=sports-accessories"
                            className="group relative h-64 overflow-hidden rounded-2xl bg-white"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900"
                                alt="Gym fashion style"
                                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />

                            <span className="absolute left-6 top-6 text-2xl font-bold text-black">
                                Gym
                            </span>
                        </Link>

                    </div>

                </div>

            </section>

            {/* Customer Testimonials Section */}
            <section className="mx-auto max-w-7xl px-6 py-16">

                <h2 className="mb-10 text-center text-3xl font-extrabold uppercase tracking-tight md:text-4xl">
                    Our Happy Customers
                </h2>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

                    {/* First Customer Review */}
                    <article className="rounded-2xl border border-gray-200 p-6 shadow-sm">

                        <div className="mb-3 text-xl tracking-widest text-yellow-500">
                            ★★★★★
                        </div>

                        <h3 className="text-lg font-bold">
                            Sarah M.
                            <span className="ml-2 text-green-600">✓</span>
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-gray-600">
                            I love the quality of the clothes! Everything
                            looks exactly as expected, and the shopping
                            experience was smooth and enjoyable.
                        </p>

                    </article>

                    {/* Second Customer Review */}
                    <article className="rounded-2xl border border-gray-200 p-6 shadow-sm">

                        <div className="mb-3 text-xl tracking-widest text-yellow-500">
                            ★★★★★
                        </div>

                        <h3 className="text-lg font-bold">
                            Alex K.
                            <span className="ml-2 text-green-600">✓</span>
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-gray-600">
                            Great selection of styles and really good
                            product prices. I found exactly what I was
                            looking for. I'll definitely shop here again.
                        </p>

                    </article>

                    {/* Third Customer Review */}
                    <article className="rounded-2xl border border-gray-200 p-6 shadow-sm">

                        <div className="mb-3 text-xl tracking-widest text-yellow-500">
                            ★★★★★
                        </div>

                        <h3 className="text-lg font-bold">
                            James L.
                            <span className="ml-2 text-green-600">✓</span>
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-gray-600">
                            The website is easy to use, and I really
                            appreciate how simple it is to find products
                            and manage my shopping cart.
                        </p>

                    </article>

                </div>

            </section>

            {/* Newsletter Subscription Section */}
            <section className="mx-auto max-w-7xl px-6 py-16">

                <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-black px-6 py-12 text-white md:flex-row md:px-12">

                    {/* Newsletter Heading */}
                    <div className="max-w-lg">
                        <h2 className="text-3xl font-extrabold uppercase leading-tight md:text-4xl">
                            Stay Up To Date About Our Latest Offers
                        </h2>
                    </div>

                    {/* Newsletter Form */}
                    <form className="flex w-full max-w-md flex-col gap-4">

                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="w-full rounded-full bg-white px-5 py-4 text-sm text-black outline-none placeholder:text-gray-500 focus:ring-2 focus:ring-gray-400"
                        />

                        <button
                            type="button"
                            className="w-full rounded-full bg-white px-6 py-4 font-semibold text-black transition hover:bg-gray-200"
                        >
                            Subscribe to Newsletter
                        </button>

                    </form>

                </div>

            </section>

            {/* Website Footer */}
            <footer className="bg-gray-100 px-6 py-12 text-gray-700">

                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">

                    {/* Store Information */}
                    <div className="lg:col-span-2">

                        <h2 className="text-3xl font-extrabold tracking-tight text-black">
                            NOVACART
                        </h2>

                        <p className="mt-4 max-w-sm text-sm leading-7 text-gray-600">
                            Discover fashion that matches your personality.
                            Find quality clothing and create your own style
                            with NovaCart.
                        </p>

                        <div className="mt-5 flex gap-4 text-xl font-bold text-black">
                            <a href="#" aria-label="Instagram">IG</a>
                            <a href="#" aria-label="Facebook">FB</a>
                            <a href="#" aria-label="Twitter">X</a>
                        </div>

                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className="mb-5 font-bold uppercase text-black">
                            Company
                        </h3>

                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-black">About</a></li>
                            <li><a href="#" className="hover:text-black">Features</a></li>
                            <li><a href="#" className="hover:text-black">Works</a></li>
                            <li><a href="#" className="hover:text-black">Career</a></li>
                        </ul>
                    </div>

                    {/* Help Links */}
                    <div>
                        <h3 className="mb-5 font-bold uppercase text-black">
                            Help
                        </h3>

                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-black">Customer Support</a></li>
                            <li><a href="#" className="hover:text-black">Delivery Details</a></li>
                            <li><a href="#" className="hover:text-black">Terms & Conditions</a></li>
                            <li><a href="#" className="hover:text-black">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* FAQ Links */}
                    <div>
                        <h3 className="mb-5 font-bold uppercase text-black">
                            FAQ
                        </h3>

                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-black">Account</a></li>
                            <li><a href="#" className="hover:text-black">Manage Deliveries</a></li>
                            <li><a href="#" className="hover:text-black">Orders</a></li>
                            <li><a href="#" className="hover:text-black">Payments</a></li>
                        </ul>
                    </div>

                </div>

                {/* Footer Bottom */}
                <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-gray-300 pt-6 text-center text-sm md:flex-row">

                    <p>
                        © 2026 NovaCart. All rights reserved.
                    </p>

                    <p>
                        Designed with care for your shopping experience.
                    </p>

                </div>

            </footer>

        </main>
    )
}

export default NovaCart