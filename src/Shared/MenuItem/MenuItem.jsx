
const MenuItem = ({item}) => {
    const {name,image, price,details} = item ;
    return (
        <div className="flex gap-2">
            <img className="w-[100px]" style={{borderRadius:'0px 200px 200px 200px'}} src={image} alt="" />
            <div>
              <h1 className="uppercase font-bold">{name}-----</h1> 
              <p> {details}</p> 
            </div>
            <p className="text-yellow-500">${price}</p>
        </div>
    );
};

export default MenuItem;