import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useCart from "../../../hooks/useCart";

const PaymentMethod = () => {
    const {user} =useAuth();
    const [cart] = useCart();
    const axiosSecure = useAxiosSecure();
    const totalPrice = cart.reduce((total, item) => total + item.price, 0);

    const handleCreatePayment = async ()=>{
         const payment = {
          email: user.email,
          price: totalPrice,
          transactionId: "",
          date: new Date(),
          cartIds: cart.map(item => item._id),
          menuItemIds: cart.map(item => item.menuId),
          status: 'pending'
        };
  
      const res = await axiosSecure.post('/create-ssl-payment',payment)   
        console.log("payment info",res);
        if(res.data?.gatewayUrl){
          window.location.replace(res.data?.gatewayUrl)
        }
    }
    
    return (
        <div>
            <h2 className="text-center text-3xl font-bold">SSLCOMMERZ</h2>
            <div>
               

    </div>
    <div className="card bg-base-100 w-full  shrink-0 shadow-2xl">
      <div className="card-body">
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input  defaultValue={user?.email}  type="email" className="input w-full" />
          <button onClick={handleCreatePayment}  className="btn btn-neutral mt-4 w-full">Please Order</button>
        </fieldset>
      </div>
    </div>
  </div>

            
        
    );
};

export default PaymentMethod;