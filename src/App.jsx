import {BrowserRouter,Routes,Route,useLocation} from 'react-router-dom'
import {useEffect} from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Contact from './pages/Contact'
import Blogs from './pages/Blogs'
import BlogDetail from './pages/BlogDetail'
function ScrollToTop(){
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}
function Layout(){return <><ScrollToTop/><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/products" element={<Products/>}/><Route path="/products/:id" element={<ProductDetail/>}/><Route path="/contact" element={<Contact/>}/><Route path="/blogs" element={<Blogs/>}/><Route path="/blogs/:id" element={<BlogDetail/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/></>}
export default function App(){return <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Layout/></BrowserRouter>}
