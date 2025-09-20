import { Link, useNavigate } from 'react-router-dom';
import signUp1 from '../../assets/banner/login.jpg'
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { IoIosEye, IoIosEyeOff } from "react-icons/io";
import { Helmet } from 'react-helmet-async';
import { useContext } from 'react';
import { AuthContext } from '../../providers/AuthProvider';
import Swal from 'sweetalert2';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import SocialLogin from '../../components/SocialLogin/SocialLogin';

const SignUp = () => {
  const axiosPublic =useAxiosPublic();
  const [showPassWord, setShowPassword] = useState(false)
  const { register, formState: { errors }, handleSubmit, reset } = useForm();
  const { createUser, updateUserProfile } = useContext(AuthContext);
  const navigate = useNavigate();

  const onSubmit = (data) => {
    createUser(data.email, data.password)
      .then(result => {
        const loggedUser = result.user;
        console.log(loggedUser)
        updateUserProfile(data.name, data.photoURL)
          .then(() => {
            const userInfo ={
              name:data.name,
              email:data.email
            }
            axiosPublic.post('/users',userInfo)
            .then(res=>{
              if(res.data.insertedId){
                console.log('user id added successfully')
            reset();
            Swal.fire({
              position: "top-end",
              icon: "success",
              title: "User created successfully.",
              showConfirmButton: false,
              timer: 1500
            });
            navigate('/');
              }
            })
            
          })
          .catch(error => console.log(error))
      })
  }
  return (
    <div>
      <Helmet>
        <title>village market | SignUp </title>
      </Helmet>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="text-center lg:text-left">
            <img className='w-[620px]' src={signUp1} alt="" />

          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <h1 className="text-5xl font-bold text-center py-2">Sign Up now!</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="card-body">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Name</span>
                </label>
                <input type="text" {...register("name", { required: true })} name="name" placeholder="name" className="input input-bordered" />
                {errors.name && <span className="text-red-600">Name is required.</span>}
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Photo URL</span>
                </label>
                <input type="text" {...register("photo", { required: true })} placeholder="Photo URL" className="input input-bordered" />
                {errors.photo && <span className="text-red-600">photo is required.</span>}
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input type="email" {...register("email", { required: true })} name="email" placeholder="email" className="input input-bordered" />
                {errors.email && <span className="text-red-600">Email is required.</span>}
              </div>
              <div className="form-control relative">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <input type={showPassWord ? " " : "password"} {...register("password", {
                  required: true,
                  minLength: 6,
                  maxLength: 20,
                  pattern: /(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-])/
                })} name="password" placeholder="password" className="input input-bordered" />
                <span className="absolute top-8 text-2xl right-6" onClick={() => setShowPassword(!showPassWord)}>{
                  showPassWord ? <IoIosEyeOff></IoIosEyeOff> : <IoIosEye></IoIosEye>
                }</span>
                {errors.password?.type === "required" && (
                  <p className="text-red-500">Password is required</p>
                )}
                {errors.password?.type === "minLength" && (
                  <p className="text-red-500">Password must be 6 character</p>
                )}
                {errors.password?.type === "pattern" && (
                  <p className="text-red-500">Password is at least one letter, one number and one special character:</p>
                )}
                <br />
                <label className="label">
                  <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
                </label>
              </div>
              <div className="form-control mt-6">
                <input className="btn btn-primary w-full uppercase" type="submit" value="Sign Up" />
              </div>

              <p className="text-xl text-center p-4">click here?<Link to='/login'>Please login</Link></p>
              <SocialLogin></SocialLogin>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;