import { Link } from "react-router-dom";
import Cover from "../../../Shared/Cover/Cover";
import MenuItem from "../../../Shared/MenuItem/MenuItem";

const MenuCategory = ({items, title, img}) => {
    return (
         <div className=" py-8">
           { title && <Cover img={img} title={title}></Cover>}
            <div className="grid md:grid-cols-2 gap-4 mb-6 mt-6">
                {
                    items.map(item=><MenuItem key={item._id} item={item}></MenuItem>)
                }
            </div>
             <div className="text-center">
               <Link to={`/order/${title}`}>
                <button className="btn btn-outline btn-secondary uppercase border-0 border-b-2 ">Order now</button>
               </Link>
             </div>
         </div>
    );
};

export default MenuCategory;