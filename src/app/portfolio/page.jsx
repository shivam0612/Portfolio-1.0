"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

// const items = [
//   {
//     id: 1,
//     color: "from-red-300 to-blue-300",
//     title: "React Commerce",
//     desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ab id ad nesciunt quo aut corporis modi? Voluptate, quos sunt dolorum facilis, id eum sequi placeat accusantium saepe eos laborum.",
//     img: "https://images.pexels.com/photos/18073372/pexels-photo-18073372/free-photo-of-young-man-sitting-in-a-car-on-a-night-street.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load",
//     link: "https://lama.dev",
//   },
//   {
//     id: 2,
//     color: "from-blue-300 to-violet-300",
//     title: "Next.js Medium Blog",
//     desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ab id ad nesciunt quo aut corporis modi? Voluptate, quos sunt dolorum facilis, id eum sequi placeat accusantium saepe eos laborum.",
//     img: "https://images.pexels.com/photos/18023772/pexels-photo-18023772/free-photo-of-close-up-of-a-person-holding-a-wristwatch.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load",
//     link: "https://lama.dev",
//   },
//   {
//     id: 3,
//     color: "from-violet-300 to-purple-300",
//     title: "Vanilla Book App",
//     desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ab id ad nesciunt quo aut corporis modi? Voluptate, quos sunt dolorum facilis, id eum sequi placeat accusantium saepe eos laborum.",
//     img: "https://images.pexels.com/photos/6894528/pexels-photo-6894528.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load",
//     link: "https://lama.dev",
//   },
//   {
//     id: 4,
//     color: "from-purple-300 to-red-300",
//     title: "Spotify Music App",
//     desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ab id ad nesciunt quo aut corporis modi? Voluptate, quos sunt dolorum facilis, id eum sequi placeat accusantium saepe eos laborum.",
//     img: "https://images.pexels.com/photos/18540208/pexels-photo-18540208/free-photo-of-wood-landscape-water-hill.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
//     link: "https://lama.dev",
//   },
// ];

const items = [
  {
    id: 1,
    color: "from-red-300 to-blue-300",
    title: "Magic Entertainment Portal",
    desc: "Employed MERN stack technology with Redis cache for project development, offering diverse services like online board games, personalized music/videos, and ancient artifact exploration,with centralized subscription system, chat functionality, and various APIs for efficient database management.",
    img: "https://images.pexels.com/photos/18073372/pexels-photo-18073372/free-photo-of-young-man-sitting-in-a-car-on-a-night-street.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load",
    link: "https://github.com/shivam0612/Magic-Entertainment.git",
  },
  {
    id: 2,
    color: "from-blue-300 to-violet-300",
    title: "Student Management System",
    desc: "The Student Management System is a comprehensive project developed using cross-platform technologies, combining Asp.net (C#) for web development and Android for mobile applications.",
    img: "https://images.pexels.com/photos/18023772/pexels-photo-18023772/free-photo-of-close-up-of-a-person-holding-a-wristwatch.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load",
    link: "https://github.com/shivam0612/Student-Management-System.git",
  },
  {
    id: 3,
    color: "from-violet-300 to-purple-300",
    title: "Image Captioning",
    desc: "Developed in Python using ML libraries, the project utilizes the VGG16 CNN for feature extraction from both grayscale and colored images, enabling captioning for both types of images.",
    img: "https://images.pexels.com/photos/6894528/pexels-photo-6894528.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load",
    link: "https://github.com/shivam0612/Image_Captioning.git",
  },
  {
    id: 4,
    color: "from-purple-300 to-red-300",
    title: "Lambton College Clone",
    desc: "An HTML, CSS, and JS-based website offering static information about Lambton College, including details about its mission, career opportunities, contact information, and provided services",
    img: "/P-LC.png",
    link: "https://github.com/shivam0612/LambtonCollege_Clone.git",
  },
  {
    id: 5,
    color: "from-red-300 to-blue-300",
    title: "Amazona",
    desc: "Developed an Amazona project with MERN Stack, Redux, Bootstrap, PayPal Sandbox for secure payment transactions, replicating dynamic e-commerce functionality.",
    img: "/P-Amazona.png",
    link: "https://github.com/shivam0612/Amazona---Amazon-Clone.git",
  },
  {
    id: 6,
    color: "from-blue-300 to-violet-300",
    title: "Quiz App",
    desc: "Developed a Node.js application with Handlebars for frontend optimization, featuring a sophisticated quiz app with MongoDB database, Bootstrap for responsive design, social media sharing, and a user-friendly dashboard for managing and retaking quizzes.",
    img: "/P-QA.png",
    link: "https://github.com/shivam0612/QuizApp.git",
  },
  {
    id: 7,
    color: "from-violet-300 to-purple-300",
    title: "Daily Sleep Tracker",
    desc: "Developed a sleep tracking project in Node.js with Handlebars, allowing users to input data and visualize sleep patterns over a period using real-time MongoDB Charts.",
    img: "/P-DST.png",
    link: "https://github.com/shivam0612/DailySleepTracker.git",
  },
  {
    id: 8,
    color: "from-purple-300 to-red-300",
    title: "Online Word Counter",
    desc: "The project is focused on creating a word counter application using HTML, CSS, Bootstrap, and JavaScript.",
    img: ('/P-OWC.png'),
    link: "https://github.com/shivam0612/Online-Word-Counter.git",
  },
  {
    id: 9,
    color: "from-red-300 to-blue-300",
    title: "Emotion Detection",
    desc: "Used Python with OpenCV, NumPy, scikit-learn, TensorFlow, and Keras to develop an Emotion Detection system, processing a diverse dataset of emotions",
    img: "https://images.pexels.com/photos/18540208/pexels-photo-18540208/free-photo-of-wood-landscape-water-hill.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    link: "https://github.com/shivam0612/Emotion-Detection.git",
  },
  {
    id: 10,
    color: "from-blue-300 to-violet-300",
    title: "Mask Detection",
    desc: "Developed a Mask Detection system using Python with OpenCV, NumPy, scikit-learn, TensorFlow, and Keras, processing images and classifying them based on the presence of a mask.",
    img: "https://images.pexels.com/photos/18540208/pexels-photo-18540208/free-photo-of-wood-landscape-water-hill.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    link: "https://github.com/shivam0612/Mask-Detection.git",
  },
  {
    id: 11,
    color: "from-violet-300 to-purple-300",
    title: "My Portfolio",
    desc: "Developed a portfolio project in Next.js with Tailwind CSS and Framer Motion for smooth animations and transitions.",
    img: "/P-PF.png",
    link: "https://github.com/shivam0612/my-portfolio.git",
  },
  // {
  //   id: 12,
  //   color: "from-purple-300 to-red-300",
  //   title: "",
  //   desc: "",
  //   img: "https://images.pexels.com/photos/18540208/pexels-photo-18540208/free-photo-of-wood-landscape-water-hill.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  //   link: "",
  // },
];


const PortfolioPage = () => {
  const ref = useRef();

  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-92%"]);

  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1 }}
    >
      <div className="h-[600vh] relative" ref={ref}>
          <div className="w-screen h-[calc(100vh-6rem)] flex items-center justify-center text-8xl text-center">
          My Works
        </div>
        <div className="sticky top-0 flex h-screen gap-4 items-center overflow-hidden">
          <motion.div style={{ x }} className="flex">
          <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-r from-violet-300 to-purple-300" />
          <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-r from-purple-300 to-red-300" />
            {items.map((item) => (
              <div
                className={`h-screen w-screen flex items-center justify-center bg-gradient-to-r ${item.color}`}
                key={item.id}
              >
<div className="flex flex-col items-center justify-center text-white">
  <h1 className="text-lg font-bold md:text-4xl lg:text-5xl xl:text-6xl text-center mb-3">
    {item.title}
  </h1>

  <div className="relative items-center justify-center w-80 h-40 md:w-96 md:h-64 lg:w-[500px] lg:h-[350px] xl:w-[600px] xl:h-[300px] mt-3">
    <Image
      className="rounded-2xl shadow-md shadow-black items-center"
      src={item.img}
      alt=""
      fill
    />
  </div>
  <p className="w-80 md:w96 lg:w-[500px] lg:text-lg xl:w-[800px] mt-4 text-center">
    {item.desc}
  </p>
  <Link
    href={item.link}
    className="flex h-1 text-center justify-center"
  >
    <button
      className="text-sm md:p-4 md:text-md lg:p-8 lg:text-lg bg-white text-gray-600 font-semibold m-4 rounded flex items-center justify-center hover:bg-gray-200"
      style={{ margin: "10px 0" }}
    >
      {" "}
      {/* Added margin style here */}
      Goto Project
    </button>
  </Link>
</div>
              </div>
            ))}          </motion.div>
        </div>
      </div>
      <div className="w-screen h-screen flex flex-col gap-16 items-center justify-center text-center">
        <h1 className="text-8xl">Do you have a project?</h1>
        <div className="relative">
        <motion.svg
            animate={{ rotate: 360 }}
            transition={{ duration: 8, ease: "linear", repeat: Infinity }}
            viewBox="0 0 300 300"
            className="w-64 h-64 md:w-[500px] md:h-[500px] "
          >
            <defs>
              <path
                id="circlePath"
                d="M 150, 150 m -60, 0 a 60,60 0 0,1 120,0 a 60,60 0 0,1 -120,0 "
              />
            </defs>
            <text fill="#000">
              <textPath xlinkHref="#circlePath" className="text-xl">
                Cloud Engineer & Full-Stack Developer
              </textPath>
            </text>
          </motion.svg>
          <Link
            href="/contact"
            // target="_blank"
            // rel="noopener noreferrer"
            className="font-bold w-16 h-16 md:w-28 md:h-28 absolute top-0 left-0 right-0 bottom-0 m-auto bg-black text-white rounded-full flex items-center justify-center"
          >
            Lets Work
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioPage;