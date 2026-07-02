import React from 'react'
import { NavLink } from "react-router-dom";

export default function CategoryBar() {
  return (
    <div>
         <div className="px-6 py-3 flex gap-6 text-sm text-[#002f34] font-medium border-b">

        <NavLink to="/category/all" className="font-bold hover:underline">
          All Categories
        </NavLink>

        <NavLink to="/category/mobilePhones" className="hover:underline">
          Mobile Phones
        </NavLink>

        <NavLink to="/category/cars" className="hover:underline">
          Cars
        </NavLink>

        <NavLink to="/category/motorcycles" className="hover:underline">
          Motorcycles
        </NavLink>

        <NavLink to="/category/houses" className="hover:underline">
          Houses
        </NavLink>

        <NavLink to="/category/electronics" className="hover:underline">
          Electronics
        </NavLink>

        <NavLink to="/category/tablets" className="hover:underline">
          Tablets
        </NavLink>

        <NavLink to="/category/plots" className="hover:underline">
          Land & Plots
        </NavLink>
      </div>
    </div>
  )
}
