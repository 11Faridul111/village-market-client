import { MdDelete } from "react-icons/md";
import useCart from "../../../hooks/useCart";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";

const Cart = () => {
    const axiosSecure = useAxiosSecure()
    const [cart,refetch] = useCart();
    const totalPrice = cart.reduce((total, item) => total + item.price, 0);   

    const handleDelete = id => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) { 

                axiosSecure.delete(`/carts/${id}`)
                    .then(res => {
                        if (res.data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                            refetch();
                        }
                    })
            }
        });
    }

    return (
        <div>
            <SectionTitle heading={"WANNA ADD MORE?"} subHeading={"My Cart"}></SectionTitle>
            <div className="shadow-lg px-4 py-3 mt-8">
                <div className=" flex justify-between mb-8">
                <h2 className="text-2xl uppercase font-bold">total orders:{cart.length}</h2>
                <p className="text-2xl uppercase font-bold">total price:${totalPrice}</p>   
            {cart.length ? <Link to="/dashboard/payment">
                    <button className="btn bg-[#D1A054] uppercase ">Pay</button>
                </Link>:
                <button disabled className="btn btn-primary uppercase">Pay</button>
                }

            </div>
            <div className="overflow-x-auto">
                <table className="table">  
                    {/* head */}
                    <thead className="bg-[#D1A054] rounded-e-full  text-white uppercase">
                        <tr>
                            <th>
                                #
                            </th>
                            <th>
                                ITEM IMAGE
                            </th>
                            <th>ITEM NAME</th>
                            <th>PRICE</th>
                            <th>ACTION</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            cart.map((item, index) =>
                                <tr key={item._id}>
                                    <th>
                                        <label>
                                            {index + 1}
                                        </label>
                                    </th>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar">
                                                <div className="mask mask-squircle h-12 w-12">
                                                    <img
                                                        src={item.image}
                                                        alt="Avatar Tailwind CSS Component" />
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        {item.name}
                                    </td>
                                    <td>${item.price}</td>
                                    <th>
                                        <button onClick={() => handleDelete(item._id)} className="btn btn-ghost text-2xl text-red-600"><MdDelete></MdDelete></button>
                                    </th>
                                </tr>)
                        }
                    </tbody>
                </table>
            </div>
            </div>
        </div>


    );
};

export default Cart;