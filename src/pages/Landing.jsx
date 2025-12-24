import Carousel from "../components/Carousel";
import img3 from "../assets/img3.jpeg"
import img7 from "../assets/img7.jpeg"
import img9 from "../assets/img9.jpeg"

const Landing = () => {
   
  const images = [img3,img7,img9]

  return (
    <div>
      
      <section className="p-10 text-center">
        <h2 className="text-3xl font-bold mb-4">Welcome to ReactStore</h2>
        <p>Buy, manage, and explore products with ease.</p>
      </section>
      <Carousel images={images} />
    </div>
  );
};

export default Landing;
