
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { products } from '../data/content'

const spaces = [
    {
        name: 'Living',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90',
        categories: ['Sofa', 'Chairs', 'Storage']
    },
    {
        name: 'Kitchen & Dining',
        image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=2000&q=90',
        categories: ['Dining', 'Chairs']
    },
    {
        name: 'Bedroom',
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=2000&q=90',
        categories: ['Beds', 'Storage']
    },
    {
        name: 'Office',
        image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=90',
        categories: ['Chairs', 'Storage']
    },
    {
        name: 'Hotel',
        image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=2000&q=90',
        categories: ['Sofa', 'Beds', 'Dining', 'Chairs', 'Storage']
    },
    {
        name: 'Outdoor',
        image: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=2000&q=90',
        categories: ['Sofa', 'Chairs']
    },
    {
        name: 'Custom',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90',
        categories: ['Sofa', 'Beds', 'Dining', 'Chairs', 'Storage']
    }
]

// Hotspot positions in percentage
const hotspotPositions = [
    { x: 20, y: 57 },
    { x: 39, y: 68 },
    { x: 56, y: 56 },
    { x: 73, y: 68 },
    { x: 82, y: 43 },
    { x: 29, y: 39 },
    { x: 65, y: 78 },
    { x: 48, y: 43 },
    { x: 88, y: 59 },
    { x: 13, y: 72 },
    { x: 35, y: 50 },
    { x: 60, y: 36 },
    { x: 76, y: 54 },
    { x: 45, y: 78 },
    { x: 91, y: 72 },
    { x: 12, y: 42 },
    { x: 54, y: 70 },
    { x: 83, y: 29 }
]

export default function ShopBySpaces() {
    const navigate = useNavigate()

    const [activeSpace, setActiveSpace] = useState('Living')
    const [activeProduct, setActiveProduct] = useState(null)

    // Current space
    const currentSpace = spaces.find(
        space => space.name === activeSpace
    )

    // Filter products by space
    const spaceProducts = useMemo(() => {
        if (!currentSpace) return []

        return products.filter(product =>
            currentSpace.categories.includes(product.category)
        )
    }, [currentSpace])

    // Change space
    const handleSpaceChange = (space) => {
        setActiveSpace(space)
        setActiveProduct(null)
    }

    // Open product details page
    const openProduct = (product) => {
        navigate(`/product/${product.id}`)
    }

    // Detect mobile device
    const isMobileDevice = () => {
        return window.matchMedia(
            '(hover: none) and (pointer: coarse)'
        ).matches
    }

    // Handle hotspot click
    const handleHotspotClick = (product) => {
        if (!isMobileDevice()) {
            openProduct(product)
            return
        }

        // Second tap on same hotspot
        if (activeProduct?.id === product.id) {
            openProduct(product)
            setActiveProduct(null)
            return
        }

        // First tap: show popup
        setActiveProduct(product)
    }

    return (
        <section className="bg-[#F5F1E7] py-16 sm:py-20 lg:py-24">
            <div className="container-shell">

                {/* SECTION HEADING */}
                <div className="mb-9">
                    <p className="eyebrow mb-4 text-espresso">
                        EXPLORE YOUR INTERIORS
                    </p>

                    <h2 className="display-title text-5xl text-charcoal sm:text-6xl">
                        Shop by spaces.
                    </h2>

                    <p className="mt-4 max-w-xl text-xs leading-7 text-charcoal/60">
                        Explore beautifully furnished spaces and discover
                        furniture that brings every interior to life.
                    </p>
                </div>

                {/* SPACE TABS */}
                <div className="mb-7 flex flex-wrap gap-x-7 gap-y-3 border-b border-sand/70">
                    {spaces.map(space => (
                        <button
                            key={space.name}
                            onClick={() => handleSpaceChange(space.name)}
                            className={`relative whitespace-nowrap pb-4 text-[9px] uppercase tracking-[.15em] transition-colors duration-300 sm:text-[10px] ${activeSpace === space.name
                                    ? 'font-medium text-charcoal'
                                    : 'text-charcoal/45 hover:text-charcoal'
                                }`}
                        >
                            {space.name}

                            {activeSpace === space.name && (
                                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-charcoal" />
                            )}
                        </button>
                    ))}
                </div>

                {/* ROOM IMAGE */}
                <div className="relative isolate overflow-hidden bg-[#DED6C9]">

                    <img
                        key={currentSpace.image}
                        src={currentSpace.image}
                        alt={`${activeSpace} furniture interior`}
                        className="block aspect-[4/3] w-full object-cover sm:aspect-[16/8] lg:aspect-[16/7.5]"
                    />

                    {/* IMAGE OVERLAY */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                    {/* SPACE TITLE */}
                    <div className="pointer-events-none absolute left-4 top-4 z-10 sm:left-8 sm:top-8">
                        <p className="text-[8px] uppercase tracking-[.2em] text-white/80 sm:text-[9px]">
                            EXPLORE THE SPACE
                        </p>

                        <h3 className="mt-1 font-serif text-2xl text-white sm:text-4xl">
                            {activeSpace}
                        </h3>
                    </div>

                    {/* PRODUCT HOTSPOTS */}
                    {spaceProducts.map((product, index) => {
                        const position = hotspotPositions[
                            index % hotspotPositions.length
                        ]

                        const isActive = activeProduct?.id === product.id

                        // Keep popup inside the image
                        const showPopupOnLeft = position.x > 62

                        return (
                            <div
                                key={product.id}
                                className="group absolute z-20 -translate-x-1/2 -translate-y-1/2"
                                style={{
                                    left: `${position.x}%`,
                                    top: `${position.y}%`
                                }}

                                // Desktop hover
                                onMouseEnter={() => {
                                    if (!isMobileDevice()) {
                                        setActiveProduct(product)
                                    }
                                }}

                                onMouseLeave={() => {
                                    if (!isMobileDevice()) {
                                        setActiveProduct(null)
                                    }
                                }}
                            >

                                {/* HOTSPOT BUTTON */}
                                <button
                                    type="button"
                                    onClick={() => handleHotspotClick(product)}
                                    onFocus={() => {
                                        if (!isMobileDevice()) {
                                            setActiveProduct(product)
                                        }
                                    }}
                                    aria-label={`View ${product.name}`}
                                    aria-expanded={isActive}
                                    className={`flex h-8 w-8 items-center justify-center rounded-full border border-white bg-white/35 shadow-lg backdrop-blur-sm transition-all duration-300 sm:h-10 sm:w-10 ${isActive
                                            ? 'scale-125 bg-white'
                                            : 'hover:scale-125 hover:bg-white'
                                        }`}
                                >
                                    <span
                                        className={`h-2.5 w-2.5 rounded-full transition-colors sm:h-3 sm:w-3 ${isActive
                                                ? 'bg-charcoal'
                                                : 'bg-white'
                                            }`}
                                    />
                                </button>

                                {/* PRODUCT POPUP CARD */}
                                <div
                                    className={`absolute top-1/2 z-50 w-[230px] -translate-y-1/2 transition-all duration-300 sm:w-[290px] ${showPopupOnLeft
                                            ? 'right-[42px]'
                                            : 'left-[42px]'
                                        } ${isActive
                                            ? 'visible translate-y-[-50%] opacity-100'
                                            : 'invisible translate-y-[-45%] opacity-0 pointer-events-none'
                                        }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => openProduct(product)}
                                        className="flex w-full cursor-pointer items-center gap-3 bg-[#F7F2E8] p-3 text-left shadow-xl transition hover:bg-white sm:gap-4 sm:p-4"
                                    >

                                        {/* PRODUCT IMAGE */}
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-[75px] w-[75px] shrink-0 object-cover sm:h-24 sm:w-24"
                                        />

                                        {/* PRODUCT DETAILS */}
                                        <div className="min-w-0 flex-1">
                                            <p className="text-[7px] uppercase tracking-[.15em] text-espresso sm:text-[8px]">
                                                {product.category}
                                            </p>

                                            <h4 className="mt-1 font-serif text-sm leading-5 text-charcoal sm:text-base">
                                                {product.name}
                                            </h4>

                                            <p className="mt-1 line-clamp-2 text-[8px] leading-4 text-charcoal/60 sm:text-[9px]">
                                                {product.description}
                                            </p>

                                            <p className="mt-2 text-[8px] font-medium uppercase tracking-wider text-charcoal">
                                                {product.price}
                                            </p>

                                            <span className="mt-2 inline-flex items-center gap-1 text-[8px] uppercase tracking-wider text-espresso">
                                                View product
                                                <ArrowUpRight size={11} />
                                            </span>
                                        </div>
                                    </button>
                                </div>

                            </div>
                        )
                    })}

                    {/* PRODUCT COUNT */}
                    <div className="pointer-events-none absolute bottom-4 left-4 z-10 bg-charcoal/75 px-3 py-2 text-[8px] uppercase tracking-[.15em] text-white sm:bottom-7 sm:left-7 sm:px-4 sm:text-[9px]">
                        {spaceProducts.length} Products in this space
                    </div>

                </div>

                {/* INSTRUCTION */}
                <p className="mt-4 text-center text-[9px] uppercase tracking-[.13em] text-charcoal/45">
                    <span className="hidden sm:inline">
                        Hover over a hotspot to explore · Click to view product
                    </span>

                    <span className="sm:hidden">
                        Tap once to explore · Tap again to view product
                    </span>
                </p>

                {/* EMPTY STATE */}
                {spaceProducts.length === 0 && (
                    <p className="py-8 text-center font-serif text-xl text-charcoal">
                        Products coming soon.
                    </p>
                )}

            </div>
        </section>
    )
}
