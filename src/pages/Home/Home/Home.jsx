import { Helmet } from "react-helmet-async";
import Banner from "../Banner/Banner";
import Category from "../Category/Category";
import Contact from "../Contact/Contact";
import Featured from "../Featured/Featured";
import PopularItem from "../PopularItem/PopularItem";


const Home = () => {
    return (
        <div>
            <Helmet>
                <title>village market | Home</title>
            </Helmet>
            <Banner></Banner>
            <Category></Category>
            <PopularItem></PopularItem>
            <Contact></Contact>
            <Featured></Featured>
        </div>
    );
};

export default Home;