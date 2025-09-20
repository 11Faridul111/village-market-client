import { useForm } from "react-hook-form";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import { FaUtensils } from "react-icons/fa";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const image_hosting_key = import.meta.env.VITE_IMAGE_HOSTING_KEY;
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`;

const AddItems = () => {
    const { register, handleSubmit,reset } = useForm();
    const axiosPublic = useAxiosPublic();
    const axiosSecure = useAxiosSecure();
    const onSubmit = async (data) => {
        console.log(data);
        const imageFile = { image: data.image[0] }
        const res = await axiosPublic.post(image_hosting_api, imageFile, {
            headers: {
                'content-type': 'multipart/form-data'
            }
        });
        console.log(res.data)
        if (res.data.success) {
            const menuItem = {
                name: data.name,
                category: data.category,
                price: parseFloat(data.price),
                details: data.details,
                image: res.data.data.display_url

            }
            const menuRes = await axiosSecure.post('/menu', menuItem);
            console.log(menuRes.data)
            if (menuRes.data.insertedId) {
                reset();
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: `${data.name} added to the menu`,
                    showConfirmButton: false,
                    timer: 1500
                });
            }

        }
        console.log(res.data)
    }
    return (
        <div>
            <SectionTitle heading={"ADD AN ITEM"} subHeading={"---What's new?---"}></SectionTitle>

            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Items Name*</legend>
                    <input type="text"
                        {...register("name", { required: true })}
                        className="input "
                        placeholder="name" />
                </fieldset>
                <div className="flex gap-6">
                    <div>
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Category</legend>
                            <select defaultValue="default" {...register("category", { required: true })}
                                className="select select-bordered w-full ">
                                <option disabled value="default">Select a Category</option>
                                <option value="vegetable">vegetable</option>
                                <option value="fruit">fruit</option>
                                <option value="fish">fish</option>
                                <option value="meat">meat</option>
                                <option value="spice">spice</option>
                            </select>
                        </fieldset>
                    </div>
                    <div>
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">price*</legend>
                            <input type="number"
                                {...register("price", { required: true })}
                                className="input w-full"
                                placeholder="price" />
                        </fieldset>
                    </div>
                </div>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend"> Details*</legend>
                    <textarea {...register("details",{required:true})} className="textarea h-24" placeholder="Bio"></textarea>
                </fieldset>
                <input {...register("image", { required: true })} type="file" className="file-input file-input-secondary" />
                <br />
                <button className="btn bg-[#B58130] mt-4 text-white">Add Items <FaUtensils></FaUtensils></button>
            </form>

        </div>
    );
};

export default AddItems;