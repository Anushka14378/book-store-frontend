import { useContext } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Hero = () => {
  const { navigate } = useContext(AppContext);

  return (
    <div
      className="my-16 flex flex-col md:flex-row items-center justify-between
      gap-8 bg-gradient-to-b from-cyan-100/90"
    >
      {/* Left Side */}
      <div className="relative">
        <img src={assets.hero_girl} alt="Hero Girl" />

        <div className="hidden md:block absolute top-20 -right-40">
          <img src={assets.hero_book} alt="Hero Book" />
        </div>
      </div>

      {/* Right Side */}
      <div>
        <h1 className="text-2xl md:text-5xl font-bold text-gray-800">
          Discover Your Next <br />
          <span className="text-primary">Favorite Book</span>
        </h1>

        <div className="my-10 flex flex-col md:flex-row gap-5 md:gap-10">
          <button
            onClick={() => {
              navigate("/books");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="bg-primary text-white rounded-full px-10 py-2 cursor-pointer"
          >
            Shop Now
          </button>

          <button
            onClick={() => {
              navigate("/books");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="bg-white text-primary border border-primary rounded-full px-10 py-2 cursor-pointer"
          >
            Explore
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;