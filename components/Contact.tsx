import React, { FunctionComponent } from "react";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter, FaYoutube } from "react-icons/fa6";
import ContactForm from "@/components/ContactForm";

const Contact: FunctionComponent = () => {
  return (
    <div>
      <div className="mb-3 mt-3 text-center">
        <h1
          className="font-bold text-3xl sm:text-4xl md:text-5xl inline-block"
          style={{
            background: "linear-gradient(180deg, #F86531, #C42F35, #13324F)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Contact Us
        </h1>
      </div>
      <hr />
      <div className="m-5 flex justify-center gap-6">
        <a
          className="hover:scale-125 transition ease-in-out"
          href="https://x.com/ecelliitbhu"
          aria-label="E-Cell IIT BHU on X"
          target="_blank"
          rel="noreferrer"
        >
          <FaXTwitter className="text-blue-600 text-3xl hover:text-blue-600/75 cursor-pointer transition ease-in-out" />
        </a>
        <a
          className="hover:scale-125 transition ease-in-out"
          href="https://www.instagram.com/ecelliitbhu/"
          aria-label="E-Cell IIT BHU on Instagram"
          target="_blank"
          rel="noreferrer"
        >
          <FaInstagram className="text-pink-600 text-3xl hover:text-pink-600/75 cursor-pointer transition ease-in-out" />
        </a>
        <a
          className="text-blue-600 hover:text-blue-600/75 hover:scale-125 transition ease-in-out"
          href="https://www.linkedin.com/company/ecelliitbhu/"
          aria-label="E-Cell IIT BHU on LinkedIn"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin className="text-blue-600 text-3xl hover:text-blue-600/75 cursor-pointer transition ease-in-out" />
        </a>
        <a
          className="text-gray-900 hover:text-gray-900/75 transition ease-in-out"
          href="https://www.youtube.com/c/ecelliitbhu"
          aria-label="E-Cell IIT BHU on YouTube"
          target="_blank"
          rel="noreferrer"
        >
          <FaYoutube className="text-red-600 text-3xl hover:text-red-600/75 cursor-pointer dark:text-gray-300 dark:hover:text-gray-300/75 hover:scale-125 transition ease-in-out" />
        </a>
      </div>

      {/* Form */}
      <div className="flex justify-center mt-11 mx-auto max-w-[700px]">
        <ContactForm />
      </div>

      {/* Address */}
      <div className="text-center mx-24 my-7">
        📍
        <p
          className="font-bold text-xl sm:text-2xl md:text-3xl inline-block"
          style={{
            background: "linear-gradient(90deg, #F86531, #C42F35, #13324F)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Address
        </p>
        <p className="text-sm">
          Indian Institute of Technology (Banaras Hindu University), Varanasi,
          India, PIN: 221005
        </p>
      </div>
    </div>
  );
};

export default Contact;
