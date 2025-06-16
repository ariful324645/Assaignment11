// Hero.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Helmet } from "react-helmet";

const Hero = () => {
  const slides = [
    {
      image:
        "https://i.ibb.co/R5Q33Ys/environment-volunteer-concept-with-persons-holding-boxes-donations.jpg",
      title: "Empower Your Community",
      description:
        "Join hands with others to create real impact where it's needed most.",
      location: "Dhaka, Bangladesh",
      info: "Over 5,000 volunteers active",
    },
    {
      image: "https://i.ibb.co/ztD7zBD/full-shot-people-collecting-garbage.jpg",
      title: "Flexible Volunteering Opportunities",
      description: "Pick the cause, set your schedule, and start helping.",
      location: "Chattogram, Bangladesh",
      info: "100+ causes waiting for support",
    },
    {
      image:
        "https://i.ibb.co/DDJq9Zn8/2302-q893-006-s-m009-c10-volunteering-flat-infographic.jpg",
      title: "Volunteer to Build Skills",
      description:
        "Gain experience while making a difference—great for students and professionals.",
      location: "Sylhet, Bangladesh",
      info: "Resume-building volunteer work",
    },
  ];

  return (
    <div className="w-11/12  mx-auto mt-16">
      <Helmet>
        <meta charSet="utf-8" />
        <title>Home</title>
        <link rel="canonical" href="http://mysite.com/example" />
      </Helmet>
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={30}
        slidesPerView={1}
        loop
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-[500px] rounded-xl overflow-hidden shadow-lg">
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover z-0"
              />

              {/* ✅ Fixed: Added bg-black */}
              <div className="absolute inset-0 "></div>

              <div className="relative z-20 flex flex-col justify-center items-start h-full text-left px-10 text-white max-w-xl">
                <h2 className="text-4xl font-bold mb-3">{slide.title}</h2>
                <p className="text-lg mb-2">{slide.description}</p>
                <p className="text-sm text-gray-300 mb-1">
                  <strong>Location:</strong> {slide.location}
                </p>
                <p className="text-sm text-yellow-400">{slide.info}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Hero;
