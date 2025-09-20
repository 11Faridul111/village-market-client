import { useQuery } from "@tanstack/react-query";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const PaymentHistory = () => {
    const {user} =useAuth();
    const axiosSecure = useAxiosSecure();
    const{data:payments = []} =useQuery({
        queryKey:['payments', user?.email],
        queryFn: async()=>{
            const res= await axiosSecure.get(`/payments/${user.email}`)
            return res.data;
        }
    })
    return (
        <div>
            <SectionTitle heading={"payment History"} subHeading={"payment info"}></SectionTitle>
            <div className="shadow-xl mt-8 px-8 py-6">
            <h2 className="text-2xl font-bold uppercase">total payments:{payments.length}</h2>
            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
  <table className="table">
    {/* head */}
    <thead className="bg-[#D1A054] text-white">
      <tr>
        <th>#</th>
        <th>EMAIL</th>
        <th>CATEGORY</th>
        <th>TOTAL PRICE</th>
        <th>PAYMENT DATE</th>
      </tr>
    </thead>
    <tbody>
      {
        payments.map((payment,index)=><tr key={payment._id}>
        <th>{index+1}</th>
        <td>{payment.email}</td>
        <td>{payment.transactionId}</td>
        <td>${payment.price}</td>
        <td>{payment.date}</td>
      </tr>)
      }
      
    </tbody>
  </table>
</div>
</div>
        </div>
    );
};

export default PaymentHistory;