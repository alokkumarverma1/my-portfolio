import React from "react";

function Footer() {
  return (
    <>
      <footer className="  py-10 mt-20">

        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center">

          <h1 className="text-2xl font-bold">
            Alok Kumar Verma
          </h1>

          <p className="text-gray-400 mt-2 text-center">
            FullStack java developer 
          </p>

          <div className="flex gap-8 mt-3 text-2xl">

            <a
              href="https://github.com/yourgithub"
              target="_blank"
              rel="noreferrer"
              className="hover:scale-125 hover:text-gray-300 transition duration-300"
            >
              <i className="fa-brands fa-github"></i>
            </a>

            <a
              href="https://linkedin.com/in/yourlinkedin"
              target="_blank"
              rel="noreferrer"
              className="hover:scale-125 hover:text-blue-400 transition duration-300"
            >
              <i className="fa-brands fa-linkedin"></i>
            </a>

            <a
              href="mailto:youremail@gmail.com"
              className="hover:scale-125 hover:text-red-400 transition duration-300"
            >
              <i className="fa-solid fa-envelope"></i>
            </a>

          </div>

          <div className="w-full border-t border-gray-700 mt-8 pt-5">
            <p className="text-center text-gray-500 text-sm">
              © 2026 Alok Kumar Verma | All Rights Reserved
            </p>
          </div>

        </div>

      </footer>
    </>
  );
}

export default Footer;