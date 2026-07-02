import React from 'react'
import { NavLink, useNavigate } from "react-router-dom";
import { FaCar, FaBuilding, } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlices';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();

      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <header>
      {/* 🔹 TOP BAR */}
      <div className="bg-[#eef3ff] px-6 py-3 flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-6 text-[#002f34] font-semibold">
          <NavLink to="/">
            <div className='text-blue-600'>OLX</div>
          </NavLink>

          <NavLink to="/motors" className="flex items-center gap-2">
            <FaCar />
            <span>Motors</span>
          </NavLink>

          <NavLink to="/property" className="flex items-center gap-2">
            <FaBuilding />
            <span>Property</span>
          </NavLink>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-6">

          {user ? (
            <button
              onClick={handleLogout}
              className="text-[#002f34] font-semibold underline"
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
              className="text-[#002f34] font-semibold underline"
            >
              Login
            </NavLink>
          )}

          {/* SELL BUTTON */}
          <NavLink
            to="/sell"
            className="relative font-bold text-[#002f34]"
          >
            <span className="absolute inset-0 rounded-full border-4 border-yellow-400"></span>
            <span className="absolute inset-[4px] rounded-full border-4 border-cyan-400"></span>
            <span className="relative bg-white px-6 py-2 rounded-full border-4 border-blue-500">
              + SELL
            </span>
          </NavLink>

        </div>
      </div>
    </header>
  )
}
