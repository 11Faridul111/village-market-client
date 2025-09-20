import { useForm } from "react-hook-form";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";
const image_hosting_key = import.meta.env.VITE_IMAGE_HOSTING_KEY;
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`;
const UpdateItem = () => {
    const {name,category,details,price, image,_id}=useLoaderData();
    const { register, handleSubmit,reset } = useForm();
    const axiosPublic = useAxiosPublic();
    const axiosSecure = useAxiosSecure();
    const onSubmit = async (data) => {
        const imageFile = { image: data.image[0] }
        const res = await axiosPublic.post(image_hosting_api, imageFile, {
            headers: {
                'content-type': 'multipart/form-data'
            }
        });
        if (res.data.success) {
            const menuItem = {
                name: data.name,
                category: data.category,
                price: parseFloat(data.price),
                details: data.details,
                image: res.data.data.display_url

            }
            const menuRes = await axiosSecure.patch(`/menu/${_id}`, menuItem);
            console.log(menuRes.data)
            if (menuRes.data.modifiedCount >0) {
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
        // console.log(res.data)
    }
    return (
        <div>
            <SectionTitle heading={"update item"} subHeading={"refresh info"}></SectionTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Recipe name*</legend>
                    <input type="text"
                        defaultValue={name}
                        {...register("name", { required: true })}
                        className="input "
                        placeholder="name" />
                </fieldset>
                <div className="flex gap-6">
                    <div>
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Category</legend>
                            <select defaultValue={category} {...register("category", { required: true })}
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
                            defaultValue={price}
                                {...register("price", { required: true })}
                                className="input w-full"
                                placeholder="Recipe name" />
                        </fieldset>
                    </div>
                </div>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Recipe Details*</legend>
                    <textarea defaultValue={details} {...register("details",{required:true})} className="textarea h-24" placeholder="Bio"></textarea>
                </fieldset>
                <input  {...register("image", { required: true })} type="file" className="file-input file-input-secondary" />
                <br />
                <button className="btn bg-[#B58130] mt-4 text-white">update value items</button>
            </form>
        </div>
    );
};

export default UpdateItem;