import React from 'react'
import BannerHome from '../Components/BannerHome';
import CategoriesHome from '../Components/CategoriesHome';
import ComingSoonWatchesPage from '../Components/ComingSoonWatchesPage';
import FashionPage from '../Components/FashionPage';
import TestimonialsPage from '../Components/TestimonialsPage';
import Footer from '../Components/Footer';


const Home = () => {
  return (
    <div>
      <BannerHome />
      <CategoriesHome />
      <ComingSoonWatchesPage />
      <FashionPage />
      <TestimonialsPage />
      <Footer />
    </div>
  )
}

export default Home;