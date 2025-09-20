import {  FaAd, FaBook, FaCalendar, FaHome, FaList, FaMoneyCheck, FaShopify, FaShoppingCart, FaUsers, FaUtensils } from "react-icons/fa";
import { IoMdMenu } from "react-icons/io";
import { NavLink, Outlet } from "react-router-dom";
import useCart from "../hooks/useCart";
import { MdMenu } from "react-icons/md";
import useAdmin from "../hooks/useAdmin";

const Dashboard = () => {
    const [cart] =useCart();
    const [isAdmin ]= useAdmin();
    return (
         <div className="flex mt-8">
            <div className="w-64 min-h-screen bg-orange-400">
                <ul className="menu p-4 uppercase">
                {
                    isAdmin? <><li>  
                    <NavLink to="/dashboard/adminHome"><FaHome></FaHome> User Admin</NavLink>
                </li>
                <li>  
                    <NavLink to="/dashboard/addItems"><FaUtensils></FaUtensils> add items</NavLink>
                </li>
                <li>  
                    <NavLink to="/dashboard/manageItems"><FaList></FaList> manage items</NavLink>
                </li>
                <li >  
                    <NavLink to="/dashboard/bookings"><FaBook></FaBook> Manage bookings</NavLink>
                </li>
                <li>  
                    <NavLink to="/dashboard/users"><FaUsers></FaUsers> all users</NavLink>   
                </li></>:
                <><li>  
                    <NavLink to="/dashboard/userHome"><FaHome></FaHome> User Home</NavLink>
                </li>
                <li>  
                    <NavLink to="/dashboard/reservation"><FaCalendar></FaCalendar> reservation</NavLink>
                </li>
                <li>  
                    <NavLink to="/dashboard/paymentHistory"><FaMoneyCheck></FaMoneyCheck> payment history</NavLink>
                </li>
                <li >  
                    <NavLink to="/dashboard/cart"><FaShoppingCart></FaShoppingCart> My Cart (+{cart.length})</NavLink>
                </li>
                <li>  
                    <NavLink to="/dashboard/review"><FaAd></FaAd> add review</NavLink>
                </li>
                <li>  
                    <NavLink to="/dashboard/booking"><FaList></FaList> my booking</NavLink>   
                </li>   </>
                }
                <div className="divider"></div>
                 <li>  
                    <NavLink to="/"><FaHome></FaHome>Home</NavLink>
                </li>
                 <li>  
                    <NavLink to="/menu"><MdMenu></MdMenu>
                    menu
                    </NavLink>
                </li>
                 <li>  
                    <NavLink to="/order/vegetable"><FaShopify></FaShopify>
                   Shop
                    </NavLink>
                </li>
                </ul>
                
            </div>
            <div className="flex-1 p-8">
                <Outlet></Outlet>
            </div>
        </div>       

    );
};

export default Dashboard;