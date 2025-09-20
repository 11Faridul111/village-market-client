import { loadStripe } from "@stripe/stripe-js";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "./CheckoutForm";
import PaymentMethod from "./PaymentMethod";
// import PaymentMethod from "./PaymentMethod";


const Payment = () => {
    const stripePromise = loadStripe(import.meta.env.VITE_Payment);
    return (
        <div>
            <SectionTitle heading={"payment"} subHeading="payment method"></SectionTitle>
           <div>
                <Elements stripe={stripePromise}>
                    <CheckoutForm></CheckoutForm>
                </Elements>
            </div>
            <PaymentMethod></PaymentMethod>
        </div>
    );
};

export default Payment;