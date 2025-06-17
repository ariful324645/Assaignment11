import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.2, 
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

const ExtraSection1 = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("/extra1.json")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((error) => console.error("Error fetching JSON:", error));
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-4 mt-10">
      <h2 className="text-3xl font-bold text-center mb-3">
        Volunteer Opportunities
      </h2>
      <p className="text-center mb-8">
        Ready to make a difference? Join exciting volunteer projects across
        Bangladesh and be a force for good! 
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {posts.length === 0 && <p>Loading...</p>}
        {posts.map((post, i) => (
          <motion.div
            key={post.id}
            className="card bg-base-100 shadow-sm"
            custom={i}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <figure className="px-10 pt-10">
              <img
                src={post.thumbnail}
                alt={post.title}
                className="rounded-full w-[120px] h-[120px] object-cover"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h3 className="card-title">{post.title}</h3>
              <p>{post.description}</p>
              <div className="card-actions">
                <button className="btn btn-primary">Join Now</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExtraSection1;
