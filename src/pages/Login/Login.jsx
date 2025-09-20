
import { useContext, useEffect,  useState } from 'react';
import login1 from '../../assets/banner/login.jpg'
import { loadCaptchaEnginge, LoadCanvasTemplate, validateCaptcha } from 'react-simple-captcha';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../providers/AuthProvider';
import Swal from 'sweetalert2';
const Login = () => {
    const{signInUser} =useContext(AuthContext);
    const [disabled, setDisabled] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";
    console.log( 'login location',location.state)
   useEffect(()=>{
    loadCaptchaEnginge(4);
   },[])


    const handleLogin = (event) => {
        event.preventDefault();
        const form = event.target;
        const email = form.email.value;
        const password = form.password.value;
        console.log(email, password);
        signInUser(email,password)
        .then(result=>{
            const user = result.user;
            console.log(user);
            Swal.fire({
            title: 'Success!',
            text: 'Login successfully.',
            icon: 'success',
            confirmButtonText: 'OK'
            });
        navigate(from, { replace: true });
    
        })
    };

    const handleValidatedCaptcha =(e)=>{
        const user_captcha_value =e.target.value;
        console.log(user_captcha_value)
        if(validateCaptcha(user_captcha_value)){
            setDisabled(false)
        }
        else{
            setDisabled(true)
        }
    }
    return (
        <div>
    <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
        <img className='w-[500px]' src={login1} alt="" />
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
        <h1 className="text-5xl font-bold">Login now!</h1>
        <form onSubmit={handleLogin}>
        <fieldset className="fieldset">
        <label className="label">Email</label>
        <input type="email" className="input" name='email' placeholder="Email" />
        <label className="label">Password</label>
        <input type="password" className="input" name='password' placeholder="Password" />
        <div><a className="link link-hover">Forgot password?</a></div>
        <LoadCanvasTemplate />
        <input onBlur={handleValidatedCaptcha} type="text" className="input" name='captcha' 
        placeholder="type captcha" />
       
        <input disabled={disabled} className="btn btn-secondary mt-4" type="submit" value="Login" />
        </fieldset>
        <p className='text-2xl text-red-400'><small>New here?<Link to='/signUp'>Create a new account</Link></small></p>
        </form>
        </div>
        </div>
        </div>
    </div>
        </div>
    );
    }
;

export default Login;
