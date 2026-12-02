
import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
    Search,
    ChevronLeft,
    ChevronRight
} from 'lucide-react'

import { products } from '../data/content'
import ProductCard from '../components/ProductCard'
import ShopBySpaces from '../components/ShopBySpaces'

const productCategories = [
    'Sofa',
    'Beds',
    'Dining',
    'Chairs',
    'Storage'
]

const PRODUCTS_PER_PAGE = 9

export default function Products() {

    const [params, setParams] = useSearchParams()

    const [active, setActive] = useState(() => {
        const category = params.get('category')

        return productCategories.find(
            c => c.toLowerCase() === category?.toLowerCase()
        ) || 'All'
    })

    const [query, setQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1)


    // RESET PAGE WHEN CATEGORY OR SEARCH CHANGES
    useEffect(() => {
        setCurrentPage(1)
    }, [active, query])


    // FILTER PRODUCTS
    const filtered = useMemo(() => {

        return products.filter(product => {

            const matchesCategory =
                active === 'All' ||
                product.category?.toLowerCase() === active.toLowerCase()

            const matchesSearch =
                product.name?.toLowerCase().includes(query.toLowerCase())

            return matchesCategory && matchesSearch

        })

    }, [active, query])


    // PAGINATION CALCULATIONS
    const totalPages = Math.ceil(
        filtered.length / PRODUCTS_PER_PAGE
    )

    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE

    const paginatedProducts = filtered.slice(
        startIndex,
        startIndex + PRODUCTS_PER_PAGE
    )


    // CATEGORY CHANGE
    const handleCategoryChange = (category) => {

        setActive(category)

        if (category === 'All') {
            setParams({})
        } else {
            setParams({ category })
        }

    }


    // PAGE CHANGE
    const handlePageChange = (page) => {

        if (page >= 1 && page <= totalPages) {

            setCurrentPage(page)

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            })

        }

    }


    return (
        <>

            {/* =====================================
                PAGE HEADER
            ===================================== */}

            <section className="bg-[#EEE6D9] py-20">

                <div className="container-shell">

                    <p className="eyebrow mb-4 text-espresso">
                        THE COLLECTION
                    </p>

                    <h1 className="display-title text-6xl text-charcoal sm:text-7xl">
                        Furniture with feeling.
                    </h1>

                    <p className="mt-5 max-w-lg text-xs leading-7 text-charcoal/65">
                        Explore thoughtfully selected pieces for every corner
                        of your home, workspace and beyond.
                    </p>

                </div>

            </section>


            {/* =====================================
                INTERACTIVE SHOP BY SPACES
                ABOVE PRODUCT CATEGORIES
            ===================================== */}

            <ShopBySpaces />


            {/* =====================================
                SHOP BY CATEGORY & PRODUCTS
            ===================================== */}

            <section className="section-space">

                <div className="container-shell">

                    <div className="mb-10 grid gap-8 lg:grid-cols-[250px_1fr]">


                        {/* CATEGORY SIDEBAR */}

                        <aside>

                            <p className="eyebrow mb-5 text-espresso">
                                Shop by category
                            </p>

                            <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">

                                {['All', ...productCategories].map(category => (

                                    <button
                                        key={category}
                                        onClick={() => handleCategoryChange(category)}
                                        className={`px-4 py-2 text-[9px] uppercase tracking-[.14em] transition-all duration-300 ${active === category
                                            ? 'bg-charcoal text-ivory'
                                            : 'border border-sand/70 text-charcoal/70 hover:border-espresso hover:text-charcoal'
                                            }`}
                                    >
                                        {category}
                                    </button>

                                ))}

                            </div>

                        </aside>


                        {/* PRODUCTS CONTENT */}

                        <div>

                            {/* SEARCH AND PRODUCT COUNT */}

                            <div className="mb-7 flex flex-col justify-between gap-4 border-b border-sand/60 pb-5 sm:flex-row sm:items-center">

                                <p className="text-xs text-charcoal/60">

                                    Showing{' '}

                                    <strong className="font-medium text-charcoal">
                                        {filtered.length === 0
                                            ? 0
                                            : startIndex + 1
                                        }
                                        {' - '}
                                        {Math.min(
                                            startIndex + PRODUCTS_PER_PAGE,
                                            filtered.length
                                        )}
                                    </strong>

                                    {' '}of{' '}

                                    <strong className="font-medium text-charcoal">
                                        {filtered.length}
                                    </strong>

                                    {' '}thoughtfully selected pieces

                                </p>


                                {/* SEARCH */}

                                <label className="flex items-center gap-3 border-b border-sand pb-2">

                                    <Search
                                        size={14}
                                        className="text-espresso"
                                    />

                                    <input
                                        type="text"
                                        value={query}
                                        onChange={e => setQuery(e.target.value)}
                                        placeholder="Search products"
                                        className="w-40 bg-transparent text-xs outline-none placeholder:text-charcoal/40"
                                    />

                                </label>

                            </div>


                            {/* PRODUCT GRID */}

                            {paginatedProducts.length > 0 ? (

                                <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">

                                    {paginatedProducts.map(product => (

                                        <ProductCard
                                            key={product.id}
                                            product={product}
                                        />

                                    ))}

                                </div>

                            ) : (

                                <div className="py-20 text-center">

                                    <p className="font-serif text-3xl text-charcoal">
                                        No pieces found.
                                    </p>

                                    <p className="mt-3 text-xs text-charcoal/60">
                                        Try another category or search.
                                    </p>

                                    <button
                                        onClick={() => {
                                            setQuery('')
                                            handleCategoryChange('All')
                                        }}
                                        className="mt-6 border-b border-espresso pb-2 text-[10px] uppercase tracking-[.16em] text-espresso"
                                    >
                                        View all products
                                    </button>

                                </div>

                            )}


                            {/* =====================================
                                PAGINATION
                            ===================================== */}

                            {totalPages > 1 && (

                                <div className="mt-16 flex flex-wrap items-center justify-center gap-2">

                                    {/* PREVIOUS BUTTON */}

                                    <button
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className="flex h-10 w-10 items-center justify-center border border-sand text-charcoal transition hover:bg-charcoal hover:text-ivory disabled:cursor-not-allowed disabled:opacity-30"
                                        aria-label="Previous page"
                                    >
                                        <ChevronLeft size={16} />
                                    </button>


                                    {/* PAGE NUMBERS */}

                                    {Array.from(
                                        { length: totalPages },
                                        (_, i) => i + 1
                                    ).map(page => (

                                        <button
                                            key={page}
                                            onClick={() => handlePageChange(page)}
                                            className={`h-10 min-w-10 px-3 text-[10px] transition ${currentPage === page
                                                ? 'bg-charcoal text-ivory'
                                                : 'border border-sand text-charcoal hover:bg-[#EEE6D9]'
                                                }`}
                                            aria-label={`Page ${page}`}
                                            aria-current={
                                                currentPage === page
                                                    ? 'page'
                                                    : undefined
                                            }
                                        >
                                            {page}
                                        </button>

                                    ))}


                                    {/* NEXT BUTTON */}

                                    <button
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        className="flex h-10 w-10 items-center justify-center border border-sand text-charcoal transition hover:bg-charcoal hover:text-ivory disabled:cursor-not-allowed disabled:opacity-30"
                                        aria-label="Next page"
                                    >
                                        <ChevronRight size={16} />
                                    </button>

                                </div>

                            )}


                            {/* PAGE INFORMATION */}

                            {totalPages > 1 && (

                                <p className="mt-5 text-center text-[9px] uppercase tracking-[.15em] text-charcoal/50">
                                    Page {currentPage} of {totalPages}
                                </p>

                            )}

                        </div>

                    </div>

                </div>

            </section>

        </>
    )
}
