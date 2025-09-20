import featuredImage from '../../../assets/category/vegetable.jpg'
import SectionTitle from '../../../components/SectionTitle/SectionTitle';
import './Featured.css'
const Featured = () => {
    return (
        <section className='featured  bg-fixed py-8 mb-8'>
            <SectionTitle subHeading={"---Check it out---"} heading={"FROM OUR MENU"}></SectionTitle>
            <div className='md:flex  gap-4 items-center  justify-between'>
                <div className='md:pl-12 ml-4 mr-4'>
                    <img src={featuredImage} alt="" />
                </div>
                <div className='text-white md: ml-10 pb-6'>
                    <p>March 20, 2027</p>
                    <h2 className="text-xl font-bold uppercase ">where can i get some?</h2>
                    <p>Vegetables are essential for a healthy diet, rich in vitamins, minerals, and fiber.
                        Eating vegetables regularly helps reduce the risk of chronic diseases.
                        Fresh, seasonal vegetables offer the best flavor and nutritional value.
                    </p>
                    <button className="btn btn-outline btn-secondary uppercase border-0 border-b-2">Order now</button>
                </div>

            </div>
        </section>
    );
};

export default Featured;