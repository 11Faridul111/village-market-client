import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import slide1 from '../../../assets/category/vegetable.jpg'
import slide2 from '../../../assets/category/fruits.jpg'
import slide3 from '../../../assets/category/meat.jpg'
import slide4 from '../../../assets/category/fish.jpg'
import slide5 from '../../../assets/category/spice.jpg'
import SectionTitle from '../../../components/SectionTitle/SectionTitle';


const Category = () => {
    return (
       <section className='mb-8'>
        <SectionTitle subHeading={"---From 11:00am to 10:00pm---"}
        heading={"ORDER ONLINE"}
        ></SectionTitle>
    <>
      <Swiper
        slidesPerView={3}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
        <img src={slide1} alt="" />
        <h3 className="text-3xl font-bold uppercase text-center text-white -mt-12">vegetables</h3>
        </SwiperSlide>
        <SwiperSlide>
        <img src={slide2} alt="" />
         <h3 className="text-3xl font-bold uppercase text-center text-white -mt-12">fruits</h3>
        </SwiperSlide>
        <SwiperSlide><img src={slide3} alt="" /><h3 className="text-3xl font-bold uppercase text-center text-white -mt-12">meats</h3></SwiperSlide>
        <SwiperSlide><img src={slide4} alt="" /><h3 className="text-3xl font-bold uppercase text-center text-white -mt-12">fishes</h3></SwiperSlide>
        <SwiperSlide><img src={slide5} alt="" /><h3 className="text-3xl font-bold uppercase text-center text-white -mt-12">spices</h3></SwiperSlide>
      </Swiper>
    </>
       </section>
    );
};

export default Category;