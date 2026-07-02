import React from 'react'
import Navbar from '../../components/navbar/Navbar'
import Footer from '../../components/footer/Footer'
import SearchBar from '../../components/searchBar/SearchBar'
import CategoryBar from '../../components/categoryBar/CategoryBar'
import CategorySection from '../../components/productSection/ProductSection'
import { houses, plots } from '../../constant/constant'

export default function Property() {
  return (
    <>
      <div>
        <Navbar />
      </div>
      <div><SearchBar /></div>
      <div><CategoryBar /></div>

      <div className="p-4">

        <CategorySection title="Houses" products={houses} />
        <CategorySection title="Plots" products={plots} />

      </div>
      <div>
        <Footer />
      </div>
    </>
  )
}
