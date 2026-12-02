// import { Link } from 'react-router-dom'
// import { ArrowRight, ArrowUpRight } from 'lucide-react'
// import { categories, products } from '../data/content'
// import SectionHeading from '../components/SectionHeading'
// import ProductCard from '../components/ProductCard'
// import InteriorBanner from '../components/InteriorBanner'
// const hero = 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90'
// export default function Home() {
//     return <><section className="relative min-h-[650px] overflow-hidden bg-charcoal sm:min-h-[720px]"><img src={hero} alt="Warm, minimal living room with thoughtfully curated furniture" className="absolute inset-0 h-full w-full object-cover opacity-65" /><div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/35 to-charcoal/5" /><div className="container-shell relative flex min-h-[650px] items-center py-20 sm:min-h-[720px]"><div className="max-w-2xl"><p className="eyebrow mb-7 text-sand">NIRANKARI FURNITURE HOUSE · RAIPUR</p><h1 className="display-title max-w-2xl text-6xl text-ivory sm:text-7xl lg:text-[92px]">A home for <em className="font-normal text-sand">beautiful</em> living.</h1><p className="mt-7 max-w-md text-xs leading-7 text-ivory/75">Furniture that brings comfort, character and quiet elegance to the spaces you call home.</p><div className="mt-9 flex flex-wrap gap-3"><Link to="/products" className="btn-dark inline-flex items-center gap-3 bg-ivory !text-charcoal hover:!bg-sand">Explore collection <ArrowUpRight size={14} /></Link><Link to="/about" className="inline-flex items-center gap-3 border border-ivory/60 px-6 py-4 text-[10px] uppercase tracking-[.18em] text-ivory">Our story <ArrowRight size={14} /></Link></div></div><div className="absolute bottom-8 right-0 hidden items-center gap-4 text-[9px] tracking-[.2em] text-ivory/70 md:flex"><span className="h-px w-14 bg-sand" />DESIGNED FOR EVERYDAY MOMENTS</div></div></section>
//         <section className="section-space"><div className="container-shell"><div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><SectionHeading eyebrow="Find your feeling" title="Spaces, thoughtfully furnished." description="From slow mornings to lively gatherings, find pieces that make every room feel like yours." /><Link to="/products" className="inline-flex items-center gap-2 pb-1 text-[10px] uppercase tracking-[.16em] text-espresso">View all collections <ArrowUpRight size={14} /></Link></div><div className="grid grid-cols-2 gap-3 md:grid-cols-4">{categories.slice(0, 4).map((c, i) => <Link key={c.slug} to={`/products?category=${encodeURIComponent(c.name)}`} className={`group image-zoom relative overflow-hidden ${i === 0 ? 'col-span-2 row-span-2 aspect-[1.02] md:aspect-auto' : ''} ${i !== 0 ? 'aspect-[.9]' : ''}`}><img src={c.image} alt={c.name} className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" /><div className="absolute bottom-4 left-4 text-ivory sm:bottom-6 sm:left-6"><p className="font-serif text-2xl sm:text-3xl">{c.name}</p><p className="mt-1 text-[8px] uppercase tracking-[.16em] text-ivory/70">Discover more ↗</p></div></Link>)}</div></div></section>
//         <section className="bg-[#EEE6D9] py-20"><div className="container-shell"><div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><SectionHeading eyebrow="Considered favourites" title="Pieces to live with." description="Explore a considered edit of furniture designed to feel at home, wherever you are." /><Link to="/products" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[.16em] text-espresso">Shop all products <ArrowUpRight size={14} /></Link></div><div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{products.slice(0, 3).map(p => <ProductCard key={p.id} product={p} />)}</div></div></section>
//         <InteriorBanner image="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=85" title="Make space for the way you live." eyebrow="FURNITURE FOR EVERY CORNER" button="Find your space" />
//         <section className="section-space"><div className="container-shell grid gap-12 md:grid-cols-2 md:items-center"><div className="image-zoom overflow-hidden"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85" alt="Warm neutral interior with natural materials" className="aspect-[4/5] w-full object-cover" /></div><div className="max-w-lg md:pl-8"><SectionHeading eyebrow="The Nirankari story" title="A little more meaning in every space." description="We believe the right furniture does more than fill a room. It brings people together, makes everyday rituals feel special and gives a space its own character." /><Link to="/about" className="mt-8 inline-flex items-center gap-3 border-b border-espresso pb-3 text-[10px] uppercase tracking-[.18em] text-espresso">Discover our story <ArrowUpRight size={14} /></Link></div></div></section>
//         <section className="bg-charcoal py-20 text-center"><div className="container-shell"><p className="eyebrow mb-5 text-sand">A space that feels like you</p><h2 className="display-title mx-auto max-w-3xl text-5xl text-ivory sm:text-6xl">Have a space in mind? Let's make it yours.</h2><Link to="/contact" className="mt-8 inline-flex border border-sand px-7 py-4 text-[10px] uppercase tracking-[.2em] text-ivory hover:bg-sand hover:text-charcoal">Talk to our team <ArrowUpRight size={14} className="ml-3" /></Link></div></section></>
// }



// import { Link } from 'react-router-dom'
// import { ArrowRight, ArrowUpRight } from 'lucide-react'
// import { categories, products } from '../data/content'
// import SectionHeading from '../components/SectionHeading'
// import ProductCard from '../components/ProductCard'
// import InteriorBanner from '../components/InteriorBanner'

// const hero = 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90'

// const shopCategories = [
//     {
//         name: 'Sofa',
//         slug: 'sofa',
//         image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85',
//         description: 'Comfort meets elegance'
//     },
//     {
//         name: 'Beds',
//         slug: 'beds',
//         image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85',
//         description: 'Rest in your own style'
//     },
//     {
//         name: 'Dining',
//         slug: 'dining',
//         image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=85',
//         description: 'Gather around beautifully'
//     },
//     {
//         name: 'Chairs',
//         slug: 'chairs',
//         image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85',
//         description: 'Designed for comfort'
//     },
//     {
//         name: 'Storage',
//         slug: 'storage',
//         image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=85',
//         description: 'Keep things beautiful'
//     }
// ]

// export default function Home() {
//     return (
//         <>
//             {/* HERO BANNER */}
//             <section className="relative min-h-[650px] overflow-hidden bg-charcoal sm:min-h-[720px]">
//                 <img
//                     src={hero}
//                     alt="Warm minimal living room"
//                     className="absolute inset-0 h-full w-full object-cover opacity-65"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/35 to-charcoal/5" />

//                 <div className="container-shell relative flex min-h-[650px] items-center py-20 sm:min-h-[720px]">
//                     <div className="max-w-2xl">
//                         <p className="eyebrow mb-7 text-sand">
//                             NIRANKARI FURNITURE HOUSE · RAIPUR
//                         </p>

//                         <h1 className="display-title max-w-2xl text-6xl text-ivory sm:text-7xl lg:text-[92px]">
//                             A home for <em className="font-normal text-sand">beautiful</em> living.
//                         </h1>

//                         <p className="mt-7 max-w-md text-xs leading-7 text-ivory/75">
//                             Furniture that brings comfort, character and quiet elegance to the spaces you call home.
//                         </p>

//                         <div className="mt-9 flex flex-wrap gap-3">
//                             <Link to="/products" className="btn-dark inline-flex items-center gap-3 bg-ivory !text-charcoal hover:!bg-sand">
//                                 Explore collection <ArrowUpRight size={14} />
//                             </Link>

//                             <Link to="/about" className="inline-flex items-center gap-3 border border-ivory/60 px-6 py-4 text-[10px] uppercase tracking-[.18em] text-ivory">
//                                 Our story <ArrowRight size={14} />
//                             </Link>
//                         </div>
//                     </div>

//                     <div className="absolute bottom-8 right-0 hidden items-center gap-4 text-[9px] tracking-[.2em] text-ivory/70 md:flex">
//                         <span className="h-px w-14 bg-sand" />
//                         DESIGNED FOR EVERYDAY MOMENTS
//                     </div>
//                 </div>
//             </section>

//             {/* SHOP BY CATEGORY */}
//             <section className="section-space">
//                 <div className="container-shell">

//                     <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
//                         <SectionHeading
//                             eyebrow="Explore our collection"
//                             title="Shop by category."
//                             description="Find the perfect pieces for every corner of your home, thoughtfully selected for comfort and style."
//                         />

//                         <Link
//                             to="/products"
//                             className="inline-flex items-center gap-2 pb-1 text-[10px] uppercase tracking-[.16em] text-espresso"
//                         >
//                             View all products <ArrowUpRight size={14} />
//                         </Link>
//                     </div>

//                     <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
//                         {shopCategories.map((category, i) => (
//                             <Link
//                                 key={category.slug}
//                                 to={`/products?category=${encodeURIComponent(category.name)}`}
//                                 className={`group image-zoom relative overflow-hidden ${i === 0 ? 'col-span-2 aspect-[1.5] md:col-span-1 md:aspect-[.78]' : 'aspect-[.78]'
//                                     }`}
//                             >
//                                 <img
//                                     src={category.image}
//                                     alt={category.name}
//                                     className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
//                                 />

//                                 <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/5 to-transparent" />

//                                 <div className="absolute bottom-5 left-4 text-ivory sm:bottom-7 sm:left-5">
//                                     <p className="font-serif text-2xl sm:text-3xl">
//                                         {category.name}
//                                     </p>

//                                     <p className="mt-1 text-[8px] uppercase tracking-[.13em] text-ivory/75">
//                                         {category.description}
//                                     </p>

//                                     <span className="mt-4 inline-flex items-center gap-2 text-[9px] uppercase tracking-[.15em]">
//                                         Explore <ArrowUpRight size={12} />
//                                     </span>
//                                 </div>
//                             </Link>
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* FEATURED PRODUCTS */}
//             <section className="bg-[#EEE6D9] py-20">
//                 <div className="container-shell">

//                     <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
//                         <SectionHeading
//                             eyebrow="Considered favourites"
//                             title="Pieces to live with."
//                             description="Explore a considered edit of furniture designed to feel at home, wherever you are."
//                         />

//                         <Link
//                             to="/products"
//                             className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[.16em] text-espresso"
//                         >
//                             Shop all products <ArrowUpRight size={14} />
//                         </Link>
//                     </div>

//                     <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
//                         {products.slice(0, 6).map(p => (
//                             <ProductCard key={p.id} product={p} />
//                         ))}
//                     </div>
//                 </div>
//             </section>

//             {/* INTERIOR BANNER */}
//             <InteriorBanner
//                 image="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=85"
//                 title="Make space for the way you live."
//                 eyebrow="FURNITURE FOR EVERY CORNER"
//                 button="Find your space"
//             />

//             {/* ABOUT SECTION */}
//             <section className="section-space">
//                 <div className="container-shell grid gap-12 md:grid-cols-2 md:items-center">
//                     <div className="image-zoom overflow-hidden">
//                         <img
//                             src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
//                             alt="Warm neutral interior with natural materials"
//                             className="aspect-[4/5] w-full object-cover"
//                         />
//                     </div>

//                     <div className="max-w-lg md:pl-8">
//                         <SectionHeading
//                             eyebrow="The Nirankari story"
//                             title="A little more meaning in every space."
//                             description="We believe the right furniture does more than fill a room. It brings people together, makes everyday rituals feel special and gives a space its own character."
//                         />

//                         <Link
//                             to="/about"
//                             className="mt-8 inline-flex items-center gap-3 border-b border-espresso pb-3 text-[10px] uppercase tracking-[.18em] text-espresso"
//                         >
//                             Discover our story <ArrowUpRight size={14} />
//                         </Link>
//                     </div>
//                 </div>
//             </section>

//             {/* CONTACT CTA */}
//             <section className="bg-charcoal py-20 text-center">
//                 <div className="container-shell">
//                     <p className="eyebrow mb-5 text-sand">
//                         A space that feels like you
//                     </p>

//                     <h2 className="display-title mx-auto max-w-3xl text-5xl text-ivory sm:text-6xl">
//                         Have a space in mind? Let's make it yours.
//                     </h2>

//                     <Link
//                         to="/contact"
//                         className="mt-8 inline-flex border border-sand px-7 py-4 text-[10px] uppercase tracking-[.2em] text-ivory hover:bg-sand hover:text-charcoal"
//                     >
//                         Talk to our team <ArrowUpRight size={14} className="ml-3" />
//                     </Link>
//                 </div>
//             </section>
//         </>
//     )
// }




import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import InteriorBanner from '../components/InteriorBanner'

const hero =
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90'

// SHOP BY CATEGORY
const shopCategories = [
    {
        name: 'Sofa',
        slug: 'sofa',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85',
        description: 'Comfort meets elegance'
    },
    {
        name: 'Beds',
        slug: 'beds',
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85',
        description: 'Rest in your own style'
    },
    {
        name: 'Dining',
        slug: 'dining',
        image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=85',
        description: 'Gather around beautifully'
    },
    {
        name: 'Chairs',
        slug: 'chairs',
        image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85',
        description: 'Designed for comfort'
    },
    {
        name: 'Storage',
        slug: 'storage',
        image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=85',
        description: 'Keep things beautiful'
    }
]

// SHOP BY SPACES
const shopSpaces = [
    {
        name: 'Living',
        slug: 'living',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
        description: 'Spaces to unwind'
    },
    {
        name: 'Kitchen & Dining',
        slug: 'kitchen-dining',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
        description: 'Made for togetherness'
    },
    {
        name: 'Bedroom',
        slug: 'bedroom',
        image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85',
        description: 'Your personal retreat'
    },
    {
        name: 'Office',
        slug: 'office',
        image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85',
        description: 'Work beautifully'
    },
    {
        name: 'Hotel',
        slug: 'hotel',
        image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85',
        description: 'Hospitality reimagined'
    },
    {
        name: 'Outdoor',
        slug: 'outdoor',
        image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=85',
        description: 'Life in the open'
    },
    {
        name: 'Custom',
        slug: 'custom',
        image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',
        description: 'Made around you'
    }
]

export default function Home() {
    return (
        <>

            {/* HERO BANNER */}
            <section className="relative min-h-[650px] overflow-hidden bg-charcoal sm:min-h-[720px]">

                <img
                    src={hero}
                    alt="Warm minimal living room with thoughtfully curated furniture"
                    className="absolute inset-0 h-full w-full object-cover opacity-65"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/35 to-charcoal/5" />

                <div className="container-shell relative flex min-h-[650px] items-center py-20 sm:min-h-[720px]">

                    <div className="max-w-2xl">

                        <p className="eyebrow mb-7 text-sand">
                            NIRANKARI FURNITURE HOUSE · RAIPUR
                        </p>

                        <h1 className="display-title max-w-2xl text-6xl text-ivory sm:text-7xl lg:text-[92px]">
                            A home for{' '}
                            <em className="font-normal text-sand">
                                beautiful
                            </em>{' '}
                            living.
                        </h1>

                        <p className="mt-7 max-w-md text-xs leading-7 text-ivory/75">
                            Furniture that brings comfort, character and quiet elegance to the spaces you call home.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-3">

                            <Link
                                to="/products"
                                className="btn-dark inline-flex items-center gap-3 bg-ivory !text-charcoal hover:!bg-sand"
                            >
                                Explore collection
                                <ArrowUpRight size={14} />
                            </Link>

                            <Link
                                to="/about"
                                className="inline-flex items-center gap-3 border border-ivory/60 px-6 py-4 text-[10px] uppercase tracking-[.18em] text-ivory"
                            >
                                Our story
                                <ArrowRight size={14} />
                            </Link>

                        </div>

                    </div>

                    <div className="absolute bottom-8 right-0 hidden items-center gap-4 text-[9px] tracking-[.2em] text-ivory/70 md:flex">
                        <span className="h-px w-14 bg-sand" />
                        DESIGNED FOR EVERYDAY MOMENTS
                    </div>

                </div>
            </section>


            {/* SHOP BY CATEGORY */}
            <section className="section-space">

                <div className="container-shell">

                    <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                        <SectionHeading
                            eyebrow="Explore our collection"
                            title="Shop by category."
                            description="Find the perfect pieces for every corner of your home, thoughtfully selected for comfort and style."
                        />

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 pb-1 text-[10px] uppercase tracking-[.16em] text-espresso"
                        >
                            View all products
                            <ArrowUpRight size={14} />
                        </Link>

                    </div>

                    <div className="grid grid-cols-2 gap-3 md:grid-cols-5">

                        {shopCategories.map((category, i) => (

                            <Link
                                key={category.slug}
                                to={`/products?category=${encodeURIComponent(category.name)}`}
                                className={`group image-zoom relative overflow-hidden ${i === 0
                                        ? 'col-span-2 aspect-[1.5] md:col-span-1 md:aspect-[.78]'
                                        : 'aspect-[.78]'
                                    }`}
                            >

                                <img
                                    src={category.image}
                                    alt={category.name}
                                    loading="lazy"
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent" />

                                <div className="absolute bottom-5 left-4 text-ivory sm:bottom-7 sm:left-5">

                                    <p className="font-serif text-2xl sm:text-3xl">
                                        {category.name}
                                    </p>

                                    <p className="mt-1 text-[8px] uppercase tracking-[.13em] text-ivory/75">
                                        {category.description}
                                    </p>

                                    <span className="mt-4 inline-flex items-center gap-2 text-[9px] uppercase tracking-[.15em]">
                                        Explore
                                        <ArrowUpRight size={12} />
                                    </span>

                                </div>

                            </Link>

                        ))}

                    </div>

                </div>
            </section>


            {/* INTERIOR BANNER */}
            <InteriorBanner
                image="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=85"
                title="Make space for the way you live."
                eyebrow="FURNITURE FOR EVERY CORNER"
                button="Find your space"
            />


            {/* SHOP BY SPACES */}
            <section className="bg-[#F5F1E7] py-20 sm:py-24">

                <div className="container-shell">

                    <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                        <SectionHeading
                            eyebrow="Find inspiration"
                            title="Shop by spaces."
                            description="Discover thoughtfully curated furniture and interiors for every space, every lifestyle and every occasion."
                        />

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 pb-1 text-[10px] uppercase tracking-[.16em] text-espresso"
                        >
                            Explore collection
                            <ArrowUpRight size={14} />
                        </Link>

                    </div>


                    {/* SPACES GRID */}
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">

                        {shopSpaces.map((space, i) => (

                            <Link
                                key={space.slug}
                                to={`/products?space=${encodeURIComponent(space.name)}`}
                                className={`group image-zoom relative block overflow-hidden bg-[#E5DED1]
                                    ${i === 0
                                        ? 'col-span-2 aspect-[1.45] md:row-span-2 md:aspect-auto md:min-h-[460px]'
                                        : i === 5 || i === 6
                                            ? 'col-span-2 aspect-[1.8] md:aspect-[1.65]'
                                            : 'aspect-[1.05] md:aspect-[1.15]'
                                    }
                                `}
                            >

                                <img
                                    src={space.image}
                                    alt={space.name}
                                    loading="lazy"
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent transition-all duration-500 group-hover:from-charcoal/90" />

                                <div className="absolute inset-x-0 bottom-0 p-4 text-ivory sm:p-6">

                                    <p className="font-serif text-xl sm:text-2xl lg:text-3xl">
                                        {space.name}
                                    </p>

                                    <p className="mt-1 text-[8px] uppercase tracking-[.15em] text-ivory/75 sm:text-[9px]">
                                        {space.description}
                                    </p>

                                    <span className="mt-3 inline-flex items-center gap-2 text-[8px] uppercase tracking-[.16em] sm:text-[9px]">
                                        Discover space

                                        <ArrowUpRight
                                            size={13}
                                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                        />
                                    </span>

                                </div>

                            </Link>

                        ))}

                    </div>

                </div>
            </section>


            {/* ABOUT US */}
            <section className="section-space">

                <div className="container-shell grid gap-12 md:grid-cols-2 md:items-center">

                    {/* ABOUT IMAGE */}
                    <div className="image-zoom overflow-hidden">

                        <img
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                            alt="Nirankari Furniture House interior"
                            loading="lazy"
                            className="aspect-[4/5] w-full object-cover"
                        />

                    </div>

                    {/* ABOUT CONTENT */}
                    <div className="max-w-lg md:pl-8">

                        <SectionHeading
                            eyebrow="Get to know us"
                            title="About Us."
                            description="At Nirankari Furniture House, we believe every space deserves furniture that reflects your style and enhances the way you live. From timeless designs to contemporary collections, we bring together quality, comfort and craftsmanship to create spaces that feel truly yours."
                        />

                        <Link
                            to="/about"
                            className="mt-8 inline-flex items-center gap-3 border-b border-espresso pb-3 text-[10px] uppercase tracking-[.18em] text-espresso"
                        >
                            Know More About Us
                            <ArrowUpRight size={14} />
                        </Link>

                    </div>

                </div>
            </section>


            {/* CONTACT CTA */}
            <section className="bg-charcoal py-20 text-center">

                <div className="container-shell">

                    <p className="eyebrow mb-5 text-sand">
                        A space that feels like you
                    </p>

                    <h2 className="display-title mx-auto max-w-3xl text-5xl text-ivory sm:text-6xl">
                        Have a space in mind? Let's make it yours.
                    </h2>

                    <Link
                        to="/contact"
                        className="mt-8 inline-flex border border-sand px-7 py-4 text-[10px] uppercase tracking-[.2em] text-ivory hover:bg-sand hover:text-charcoal"
                    >
                        Talk to our team
                        <ArrowUpRight size={14} className="ml-3" />
                    </Link>

                </div>

            </section>

        </>
    )
}
