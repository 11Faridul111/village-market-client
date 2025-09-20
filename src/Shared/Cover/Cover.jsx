import { Parallax } from "react-parallax";


const Cover = ({img, title}) => {
    return (
          <Parallax
        blur={{ min: -50, max: 50 }}
        bgImage={img}
        bgImageAlt="the menu"
        strength={-200}
    >
           <div
  className="hero h-[600px]"
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold uppercase">{title}</h1>
      <p className="mb-5">
       Vegetables are rich in vitamins, minerals, and dietary fiber, which help keep the body healthy. Eating a variety of colorful vegetables supports a strong immune system and reduces the risk of chronic diseases.
      </p>
    </div>
  </div>
</div>
    </Parallax>

    
    );
};

export default Cover;