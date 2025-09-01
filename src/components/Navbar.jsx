import { Link, NavLink } from 'react-router-dom';
import Logo from '../assets/Images/logo.webp'

function Navbar() {
  return (
    <>
      <header className="text-gray-600 body-font">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
            <img src={Logo} alt=""  className="w-10 h-10 text-white p-2 bg-blue-500 rounded-full"/>
            {/* <svg
              xmlns={Logo}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="w-10 h-10 text-white p-2 bg-blue-500 rounded-full"
              viewBox="0 0 24 24"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg> */}
          
          </a>
          <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center space-x-4">
            <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
              About
            </NavLink>

             <NavLink to="/shop" className={({ isActive }) => (isActive ? "active" : "")}>
              Shop
            </NavLink>
            <NavLink to="/contact"className={({ isActive }) => (isActive ? "active" : "")}>Contact</NavLink>
            
          </nav>
       
        </div>
      </header>
    </>
  );
}

export default Navbar;
