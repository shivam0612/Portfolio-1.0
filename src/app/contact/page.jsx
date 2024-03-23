"use client";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from 'emailjs-com';
emailjs.init('Kfig_2y7YCLLkhLeU');

const ContactPage = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const text = "Say Hello";

  const form = useRef();
  console.log(process.env.NEXT_PUBLIC_SERVICE_ID);
  const sendEmail = (e) => {
    e.preventDefault();
    setError(false);
    setSuccess(false);

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_SERVICE_ID,
        process.env.NEXT_PUBLIC_TEMPLATE_ID,
        form.current,
        process.env.NEXT_PUBLIC_PUBLIC_KEY
      )
      .then(
        () => {
          setSuccess(true);
          form.current.reset();

          const user_email = form.current.user_email.value; // Assuming 'user_email' is the name attribute of the email input field
          const template_params = {
            user_email: user_email,
          };

          emailjs
            .send(
              process.env.NEXT_PUBLIC_SERVICE_ID,
              process.env.NEXT_PUBLIC_AUTO_REPLY_KEY, // Use your auto-reply template ID here
              template_params,
              process.env.NEXT_PUBLIC_PUBLIC_KEY
            )
            .then(() => {
              console.log("Auto-reply email sent successfully!");
            })
            .catch((error) => {
              console.error("Error sending auto-reply email:", error);
            });
        },
        () => {
          setError(true);
        }
      );
  };

  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1 }}
    >
      <div className="h-full flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 px-6  lg:px-20 xl:px-48 p-5">
        {/* TEXT CONTAINER */}
        <div className="h-1/2 lg:h-full lg:w-1/2 lg:mb-5 flex items-center justify-center md:text-6xl pb-4 text-2xl">
          <div>
            {text.split("").map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.1,
                }}
              >
                {letter}
              </motion.span>
            ))}
            😊
          </div>
        </div>
        {/* FORM CONTAINER */}
        <form
          onSubmit={sendEmail}
          ref={form}
          className=" lg:h-full lg:w-1/9 bg-red-50 rounded-xl text-xl flex flex-col gap-2 justify-center p-20"
        >
          <span>Dear Shivam Patel,</span>
          <textarea
            rows={5}
            className="rounded bg-transparent border-b-2 border-b-black outline-none resize-none"
            name="user_message"
          />
          <span className="mt-4">My mail address is:</span>
          <input
            name="user_email"
            type="email"
            className="rounded bg-transparent border-b-2 border-b-black outline-none"
          />
          <button className="bg-purple-200 rounded font-semibold text-gray-600 p-4 hover:bg-gradient-to-tr mt-3 shadow xl:mt-9">
            Send
          </button>
          {success && (
            <span className="text-green-600 font-semibold">
              Your message has been sent successfully!
            </span>
          )}
          {error && (
            <span className="text-red-600 font-semibold">
              Something went wrong!
            </span>
          )}
        </form>
      </div>
    </motion.div>
  );
};

export default ContactPage;
