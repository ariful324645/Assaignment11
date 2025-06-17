import React, { useEffect, useState } from "react";

const Faq = () => {
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    fetch("/faq.json")
      .then((res) => res.json())
      .then((data) => setFaqs(data))
      .catch((error) => console.error("Error fetching JSON:", error));
  }, []);

  return (
    <section className="w-11/12 mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">
        Frequently Asked Questions
      </h2>

      <div className="flex flex-col md:flex-row items-center gap-8">
   
        <div className="w-full md:w-1/2">
          <img
            src="https://img.freepik.com/free-vector/faqs-concept-illustration_114360-5245.jpg"
            alt="FAQ illustration"
            className="w-full h-auto rounded-xl"
          />
        </div>

    
        <div className="w-full md:w-1/2 space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="collapse collapse-arrow bg-base-100 border border-base-300"
            >
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title font-semibold">{faq.question}</div>
              <div className="collapse-content text-sm">{faq.answer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
