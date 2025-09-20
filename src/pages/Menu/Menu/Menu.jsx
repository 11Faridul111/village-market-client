import { Helmet } from "react-helmet-async";
import Cover from "../../../Shared/Cover/Cover";
import menuImg from "../../../assets/category/vegetable menu.jpg"
import useMenu from "../../../hooks/useMenu";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import MenuCategory from "../MenuCategory/MenuCategory";
import vegetableImg from "../../../assets/category/vegetable.jpg"
import fruitImg from "../../../assets/category/fruits.jpg"
import fishImg from "../../../assets/category/fish.jpg"
import meatImg from "../../../assets/category/meat.jpg"
import spiceImg from "../../../assets/category/spice.jpg"

const Menu = () => {
    const [menu] = useMenu();
    const vegetable = menu.filter(item=> item.category === 'vegetable');
    const fruit = menu.filter(item=> item.category === 'fruit');
    const offer = menu.filter(item=> item.category === 'offer');
    const fish = menu.filter(item=> item.category === 'fish');
    const meat = menu.filter(item=> item.category === 'meat');
    const spice = menu.filter(item=> item.category === 'spice');
    return (
        <div>
            <Helmet>
                <title>village market | menu</title>
                
            </Helmet>
            <Cover img={menuImg} title={"our menu"}></Cover>
            <SectionTitle subHeading={"Don't miss"} heading={"TODAY'S OFFER"}></SectionTitle>
            <MenuCategory items={offer}></MenuCategory>
            {/* vegetable menu items */}
            <MenuCategory items={vegetable} title={"vegetable"} img={vegetableImg}></MenuCategory>
            <MenuCategory items={fruit} title={"fruit"} img={fruitImg}></MenuCategory>
            <MenuCategory items={fish} title={"fish"} img={fishImg}></MenuCategory>
            <MenuCategory items={meat} title={"meat"} img={meatImg}></MenuCategory>
            <MenuCategory items={spice} title={"spice"} img={spiceImg}></MenuCategory>
        </div>
    );
};

export default Menu;