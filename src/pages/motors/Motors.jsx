import React from 'react'
import Navbar from '../../components/navbar/Navbar'
import Footer from '../../components/footer/Footer'
import CategoryBar from '../../components/categoryBar/CategoryBar'
import SearchBar from '../../components/searchBar/SearchBar'
import CategorySection from '../../components/productSection/ProductSection'
import { motorcycles } from '../../constant/constant'

export default function Motors() {
  return (
    <>
      <div>
        <Navbar />
      </div>
      <div><SearchBar /></div>
      <div><CategoryBar /></div>
      <div className="p-4">

        <CategorySection title="Motorcycles" products={motorcycles} />

      </div>
      <div>
        <Footer />
      </div>



    </>
  )
}
