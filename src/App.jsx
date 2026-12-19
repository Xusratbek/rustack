import { Route, Routes, useLocation } from "react-router-dom"
import Home from "./pages/Home/Home.jsx"
import Header from "./components/Header/Header.jsx"
import Footer from "./components/Footer/Footer.jsx"
import About from "../src/components/About/About.jsx"
import './index.css'
import Service from "./pages/Service/Service.jsx"
import Anyquestion from "./components/AnyQuestion/Anyquestion.jsx"
import Contacts from "./pages/Contacts/Contacts.jsx"
import Remont from "./pages/Remont/Remont.jsx"
import Partners from "./pages/Partners/Partners.jsx"
import Production from "./pages/Production/Production.jsx"
import Suppliers from "./pages/Suppliers/Suppliers.jsx"
import Reviews from "./pages/Reviews/Reviews.jsx"
import Cert from "./pages/Cert/Cert.jsx"
import Vacancies from "./pages/Vacancies/Vacancies.jsx"
import Leasing from "./pages/Leasing/Leasing.jsx"
import Photogallery from "./pages/Photogallery/Photogallery.jsx"
import Video from "./pages/Video/Video.jsx"
import Promo from "./pages/Promo/Promo.jsx"
import Info from "./pages/Info/Info.jsx"
import BreadCrumps from "./components/BreadCrumps/BreadCrumps.jsx"
import NewsDetail from "./pages/NewsDetail/NewsDetail.jsx"
import NewsPage from "./pages/NewsPage/NewsPage.jsx"
import Catalog from "./pages/Catalog/Catalog.jsx"
import CatalogDescription from "./components/CatalogDescription/CatalogDescription.jsx"
import ProductPage from "./pages/ProductPage/ProductPage.jsx"



function App() {

  const location = useLocation()

  return (
    <>

      <Header />
      {location.pathname !== "/" && <BreadCrumps/>}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/contact" element={<Contacts />} />
          <Route path="/remont" element={<Remont />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/production" element={<Production />} />
          <Route path="/suppliers" element={<Suppliers />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/cert" element={<Cert/>} />
          <Route path="/vacancies" element={<Vacancies/>} />
          <Route path="/leasing" element={<Leasing/>} />
          <Route path="/photogallery" element={<Photogallery/>} />
          <Route path="/video" element={<Video/>} />
          <Route path="/promo" element={<Promo/>} />
          <Route path="/info" element={<Info/>} />
          <Route path="/news" element={<NewsPage/>} />
          <Route path="/news/:slug" element={<NewsDetail/>} />
          <Route path="/catalog" element={<Catalog/>} />
          <Route path="/catalog/:slug" element={<CatalogDescription/>} />
          <Route path="/catalog/:slug/:productSlug" element={<ProductPage/>} />


          
        </Routes>
      </main>
      <Anyquestion />
      <Footer />
    </>
  )
}

export default App
