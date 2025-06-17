import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Helmet } from "react-helmet";
import "../index.css"; // Make sure this path is correct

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
      image:
        "https://i.ibb.co/JF8RhMVW/medium-shot-people-working-together.jpg",
      title: "Flexible Volunteering Opportunities",
      description: "Pick the cause, set your schedule, and start helping.",
      location: "Chattogram, Bangladesh",
      info: "100+ causes waiting for support",
    },
    {
      image:
        "https://i.ibb.co/vCfycSg0/volunteering-organization-holding-books-donations.jpg",
      title: "Volunteer to Build Skills",
      description:
        "Gain experience while making a difference—great for students and professionals.",
      location: "Sylhet, Bangladesh",
      info: "Resume-building volunteer work",
    },
  ];

  return (
    <div className="w-11/12 mx-auto mt-14">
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
            <div
              className="relative w-full  h-[600px] rounded-xl overflow-hidden shadow-lg bg-center bg-cover bg-no-repeat"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

              {/* Text Content */}
              <div className="absolute inset-0 flex flex-col justify-center items-start px-10 text-white max-w-xl animate-fade-in">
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
