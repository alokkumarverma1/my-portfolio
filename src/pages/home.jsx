import React from "react";
import Heading from "./reuseable/heading";
import TCard from "./reuseable/technology-card";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import ProjectCard from "./reuseable/projectCard";
import ExperienceCard from "./reuseable/experienceCard";
import Education from "./reuseable/education";
import Cirtificate from "./reuseable/certificate-card";
import ContactUs from "./reuseable/contact-us";
import Footer from "./reuseable/footer";


function Home(){
    return(<>
    
{/* hero section  */}
<div className="herosection h-screen bg-gray-50 w-full flex pt-10 sm:p-0 justify-center items-start sm:items-center">
<div className="center-header bg-white h-120 sm:h-[90%] w-[90%]  rounded-2xl shadow-2xl relative flex sm:justify-center flex-col items-start sm:items-center drop-shadow-black hover:shadow-2xl transition-shadow ">
    <img src="hero.png" className=" h-full w-full rounded-2xl absolute top-0 right-0 " alt="" />
       <div className="first-row h-30 z-50  sm:h-40 w-full flex justify-center items-center text-3xl sm:text-6xl font-bold">
        <h1 className=" font-stretch-semi-expanded"> Hi, I'm Alok</h1>
      </div>
      <div className="secend-row p-3  h-90 z-50  sm:h-70 w-full flex flex-col justify-center items-center text-center sm:pr-30 sm:pl-30">
       <h1>I’m Alok, a passionate Full Stack Java Developer focused on building modern,
       responsive, animated and scalable web applications using React, Java, and Spring Boot.
       I enjoy solving real-world problems through clean code and continuous learning.</h1>

{/* contact icons */}
         <div className="contect-section mt-3 flex justify-center items-center gap-3">
             <div className=" h-11 w-11 z-50 bg-blue-300 text-white hover:text-black shadow-md hover:shadow-xl hover:bg-gray-200  rounded-2xl flex justify-center items-center"><i class="fa-brands fa-linkedin text-2xl"></i></div>
             <div className=" h-11 w-11 z-40 bg-green-200 text-white hover:text-black shadow-md hover:shadow-xl hover:bg-gray-200 rounded-2xl flex justify-center items-center"><i class="fa-brands fa-github text-2xl"></i></div>
             <div className=" h-11 w-11 z-40 bg-orange-300 text-white hover:text-black shadow-md hover:shadow-xl hover:bg-gray-200  rounded-2xl flex justify-center items-center"><p><i class="fa-brands fa-square-instagram text-2xl"></i></p></div>
             <div className=" h-11 w-11 z-40 bg-red-300 shadow-md text-white hover:text-black hover:shadow-xl hover:bg-gray-200  rounded-2xl flex justify-center items-center"><p><i class="fa-solid fa-envelope text-2xl"></i></p></div>
         </div>
         <button className=" rounded-2xl border border-t-green-400 border-b-yellow-500 transition-shadow border-r-red-600 border-l-blue-600  shadow-md hover:shadow-2xl w-40 h-9 mt-5">Hire me..</button>
    </div>
    {/* animation shape */}
    <div className="hero-animation-shape hidden sm:block absolute top-0  w-full h-full overflow-hidden rounded-2xl border border-gray-200">
         <div className="h-50 hero-shape w-40 rounded-2xl bg-green-200 animate-spin absolute shadow-xl -bottom-10 -left-10 " style={{animationDuration:"5s"}}></div>
         <div className="h-50 w-40 hero-shape rounded-2xl bg-orange-300  animate-spin absolute shadow-xl -bottom-10 -right-10 " style={{animationDuration:"5s"}}></div>
         <div className="h-50 w-40 rounded-2xl bg-blue-300 animate-spin absolute shadow-xl  -top-30 left-10 " style={{animationDuration:"5s"}}></div>
         <div className="h-50 w-40 rounded-2xl bg-red-300 animate-spin absolute shadow-xl  -top-30 right-10 " style={{animationDuration:"5s"}}></div>
    </div>
</div>
</div>

{/* body section of home page */}
<div className="body-1 overflow-hidden bg-gray-50 min-h-80  w-full flex justify-around items-center">

<div className="left w-50 h-full flex flex-col justify-center gap-10 items-center">
    <div className="1 h-10 w-60 rounded-2xl shadow-md shadow-red-300 flex justify-center items-center"><p>3 Project</p></div>
    <div className="1 h-10 min-w-50 rounded-2xl shadow-md shadow-yellow-200 ml-20 flex justify-center items-center p-2"><p>6m+ Experience</p></div>
</div>

<div className="middle-shape h-80 w-80 flex justify-center items-center">
    <img src="body-shape2.png" alt="" />
</div>

<div className="left w-50 h-full flex flex-col justify-center gap-10 items-center">
    <div className="1 h-10 w-60 rounded-2xl shadow-md shadow-blue-300 flex justify-center items-center"><p>Full Stack Dev</p></div>
    <div className="1 h-10 min-w-50 rounded-2xl shadow-md shadow-green-200 mr-20 flex justify-center items-center p-2"><p>Problem Solver</p></div>
</div>

</div>

{/* skill section */}
<Heading heading={"Technology"}></Heading>
<div className="technology flex justify-start flex-wrap gap-10 p-10 mb-20">
    
<TCard name={"HTML"} percentage={90} pathColor={"#fdba74"} fulldata={"Strong understanding of semantic HTML and responsive page structures."} />
<TCard name={"CSS"} percentage={85} pathColor={"#93c5fd"} fulldata={"Good knowledge of layouts, flexbox, grid and responsive design."} />
<TCard name={"Tailwind CSS"} percentage={90} pathColor={"#d8b4fe"} fulldata={"Build modern responsive UIs quickly with utility-first styling."} />
<TCard name={"JavaScript"} percentage={65} pathColor={"#fde047"} fulldata={"Comfortable with DOM, ES6 concepts and core JavaScript."} />
<TCard name={"React.js"} percentage={85} pathColor={"#93c5fd"} fulldata={"Build dynamic components and interactive frontend applications."} />
<TCard name={"Redux"} percentage={70} pathColor={"#fca5a5"} fulldata={"Manage application state efficiently with Redux."} />
<TCard name={"GSAP"} percentage={60} pathColor={"#86efac"} fulldata={"Create animations and smooth UI interactions."} />
<TCard name={"Java"} percentage={85} pathColor={"#d8b4fe"} fulldata={"Strong in OOP concepts and problem-solving with Java."} />
<TCard name={"Spring Boot"} percentage={90} pathColor={"#86efac"} fulldata={"Build REST APIs and backend services using Spring Boot."} />
<TCard name={"PostgreSQL"} percentage={65} pathColor={"#93c5fd"} fulldata={"Design and manage relational databases with SQL queries."} />
<TCard name={"Docker"} percentage={60} pathColor={"#fca5a5"} fulldata={"Containerize applications and understand deployment basics."} />
<TCard name={"Postman"} percentage={75} pathColor={"#fdba74"} fulldata={"Test APIs and manage requests efficiently."} />
<TCard name={"GitHub"} percentage={50} pathColor={"#d1d5db"} fulldata={"Version control and collaboration using Git and GitHub."} />

</div>



{/* project section  */}
<Heading heading={"Projects"}></Heading>
<div className="projects flex flex-col mb-20 justify-center items-center gap-10">

<ProjectCard allTech={["react.js" , "redux.jsx","talwindCss" , "gsap" , "spring Boot" ,"postgersql"]} name={"Market Rock"} details={"this project is based on the stock market where users can learn trading, investing, and different market strategies. Users can buy courses, join contests to test their skills, and improve their financial knowledge. This project is built using modern technologies to provide a smooth and interactive learning experience"} color={"#d8b4fe"}></ProjectCard>
<ProjectCard allTech={["react.js" , "redux.jsx","talwindCss" , "gsap" , "spring Boot" ,"postgersql"]} name={"Soper"} details={"this project is based on a microservices architecture and built using modern technologies. It provides complete e-commerce functionalities including product browsing, secure authentication, shopping cart, order management, and a seamless shopping experience"} color={"#fca5a5"}></ProjectCard>
<ProjectCard allTech={["react.js" , "redux.jsx","talwindCss" , "gsap" , "spring Boot" ,"postgersql"]} name={"Meeter"} details={"this is a social media platform built with modern technologies where users can connect with new people, chat in real time, create meaningful interactions, and build friendships through an engaging online experience"} color={"#93c5fd"}></ProjectCard>

</div>



{/* experience */}
<Heading heading={"Experience"}></Heading>
<div className="experience min-h-100 w-full flex flex-wrap gap-10 sm:gap-5 p-5">
<ExperienceCard compnayName={"CodeForSuccess"} time={"feb-2024 to may-2025"} about1={"Completed Full Stack Java Development internship at Code for Success "} about2={"Learned HTML, CSS, JavaScript, React.js, Core Java, and Advanced Java"} about3={"Worked with Spring Framework, JPA, Security, PostgreSQL, Docker, Kafka, and Microservices."} about4={" Built real-world projects like BookMyShow, Hotstar, and E-commerce applications."} color={"#d8b4fe"}></ExperienceCard>
<ExperienceCard compnayName={"Pasiware PVt.ltd"} time={"may -2025 to jul-2025"} about1={"Build intractive and responsive website"} about2={"learn frontend fundamentals like html css talwind ,js and react framework"} about3={"collaborated on real world projects features"} about4={"participate in coding context and win 3 time in trainng time "} color={"#86efac"}></ExperienceCard>

</div>

{/* education section  */}
<Heading heading={"Education"}></Heading>
<div className="education w-full min-h-10 p-5 mb-10 flex justify-start gap-10 sm:gap-5">
<Education colledgeName={"Govt PolyTechnic Mirzapur"} pclass={"Information Technology Engineering"} duraction={"2023-2026"} result={"78%"} color={"#fca5a5"}></Education>
<Education colledgeName={"Balkhandi innter colledge"} pclass={"class 12"} duraction={"2023"} result={"78%"} color={"#fde047"}></Education>
<Education colledgeName={"Balkhandi innter colledge"} pclass={"class 10"} duraction={"2020"} result={"75%"} color={"#93c5fd"}></Education>

</div>


{/* certificate sectio */}
{/* <Heading heading={"Certificates"}></Heading>
<div className="certificate w-full flex flex-col gap-10 sm:gap-10 min-h-100 border p-5">
<Cirtificate></Cirtificate>
<Cirtificate></Cirtificate>
</div> */}

{/* Contact section  */}
<Heading heading={"Contact us"}></Heading>
<div className="contact-section min-h-100 w-full p-5">
 <ContactUs></ContactUs>   


</div>



    {/* footer bottom */}
  <Footer></Footer>
    </>)
}

export default Home;