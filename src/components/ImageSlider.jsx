import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

const ImageSlider = () => {
  const slides = [
    {
      img: "/images/atul-pandey-0f3bZHXZSz8-unsplash.jpg",
      title: "Feed a Hungry Soul Today",
      caption: "An estimated 190 million Indians go to bed hungry every night.",
    },
    {
      img: "/images/zeyn-afuang-9xp0AWvlGC4-unsplash.jpg",
      title: "Empower Through Education",
      caption:
        "Your support can bring books, hope, and smiles to slum children.",
    },
    {
      img: "/images/yannis-h-uaPaEM7MiQQ-unsplash.jpg",
      title: "Together, We Can Make a Difference",
      caption:
        "Join hands to build a future full of care, dignity, and equality.",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4500,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: false,
    fade: true, // Smooth fading transition
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="relative">
            {/* ✅ Lazy load image */}
          <LazyLoadImage
  src={slide.img}
  alt={slide.title}
  effect="blur"
  className="w-full h-screen object-cover object-center"
/>

            {/* ✅ Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>

            {/* ✅ Text content */}
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 md:px-20">
              <h2 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-2xl mb-6">
                {slide.title}
              </h2>
              <p className="text-lg md:text-2xl text-gray-200 font-medium max-w-3xl leading-relaxed">
                {slide.caption}
              </p>
              <button className="mt-10 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-10 rounded-full text-lg shadow-xl transition-transform transform hover:scale-105">
                Donate Now
              </button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageSlider;
