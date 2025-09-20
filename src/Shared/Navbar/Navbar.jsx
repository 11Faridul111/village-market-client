import { Link, NavLink } from 'react-router-dom';
import logo1 from '../../assets/banner/logo.jpg'
import { useContext } from 'react';
import { AuthContext } from '../../providers/AuthProvider';
import { FaShoppingCart } from 'react-icons/fa';
import useCart from '../../hooks/useCart';
const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);
    const [cart] =useCart();

    const handleLogOut = () => {
        logOut()
            .then(() => {


            })
            .catch(error => {
                console.log(error)
            })
    }

    const links =
        <>
            <li>  <NavLink
                to="/"
                className={({ isActive, isPending }) =>
                    isPending ? "pending" : isActive ? "active  bg-green-500 text-white" : ""
                }
            >
                Home
            </NavLink></li>
            <li>  <NavLink
                to="/menu"
                className={({ isActive, isPending }) =>
                    isPending ? "pending" : isActive ? "active bg-green-500 text-white" : ""
                }
            >
                our menu
            </NavLink></li>
            <li>  <NavLink
                to="/order/vegetable"
                className={({ isActive, isPending }) =>
                    isPending ? "pending" : isActive ? "active bg-green-500 text-white" : ""
                }
            >
                order food
            </NavLink></li>

            <li><NavLink to="/dashboard/cart">
                <button className="btn btn-sm">
                    <FaShoppingCart className='mr-2 text-xl text-gray-500'></FaShoppingCart>
                     <div className="badge badge-sm badge-secondary">+{cart.length}</div>
                </button>
            </NavLink></li>

            {user ? <><button onClick={handleLogOut} className=" btn btn-sm  uppercase">Logout</button></> : <> <li> <NavLink
                to="/login"
                className={({ isActive, isPending }) =>
                    isPending ? "pending" : isActive ? "active bg-green-500 text-white" : ""
                }
            >
                login
            </NavLink></li></>}
        </>
    return (
        <>
            <div className="navbar fixed z-10 opacity-80  bg- max-w-7xl bg-black  shadow-sm">
                <div className="navbar-start ">
                    <div className="dropdown  ">
                        <div tabIndex={0} role="button" className="btn text-white btn-ghost lg:hidden ">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content items-center bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-2 uppercase">
                            {links}
                        </ul>
                    </div>
                    <img className='w-[60px] object-cover' src={logo1} alt="" />
                    <a className="btn btn-ghost text-xl uppercase font-bold text-green-500">village market</a>
                </div>
                <div className="navbar-center hidden lg:flex gap-2 uppercase">
                    <ul className="menu menu-horizontal px-1  text-white items-center gap-2">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn">Button</a>
                </div>
            </div>
        </>
    );
};

export default Navbar;