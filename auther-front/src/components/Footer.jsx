import logo from "../assets/athar_logo.png";
import ieeeLogo from "../assets/ieee_inu_logo.png";

import {
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

function Footer() {
  const socialLinks = [
    {
      icon: <FaLinkedinIn />,
      url: "https://www.linkedin.com/company/athar-team/",
    },
    {
      icon: <FaInstagram />,
      url: "https://www.instagram.com/atharjo_",
    },
    {
      icon: <FaYoutube />,
      url: "https://www.youtube.com/@athar_jo",
    },
  ];

  return (
    <footer
      id="contact"
      className="
        bg-[#0a2e3b]
        text-white
        pt-24
        pb-10
        px-6
      "
    >
      <div
        className="
          max-w-6xl
          mx-auto
          flex
          justify-start
        "
      >
        {/* Info */}
        <div
          className="
            flex
            flex-col
            gap-8
            reveal
            text-left
          "
        >
          <div
            className="
              flex
              items-center
              gap-3
              justify-start
            "
          >
            <img
              src={logo}
              alt="Athar Logo"
              className="h-10"
            />

            <span
              className="
                text-xl
                font-black
              "
            >
              مبادرة أثر التطوعية
            </span>
          </div>

          <ul
            className="
              space-y-4
              text-white/70
            "
          >
            <li>Email: athar.inu@gmail.com</li>

            
          </ul>

          <div
            className="
              flex
              gap-3
              justify-start
            "
          >
            {socialLinks.map((item, i) => (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  w-10
                  h-10
                  rounded-full
                  bg-white/10
                  hover:bg-[#d8a42b]
                  transition
                  duration-300
                  flex
                  items-center
                  justify-center
                  text-lg
                "
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div
        className="
          max-w-6xl
          mx-auto
          border-t
          border-white/10
          mt-14
          pt-6
          text-center
          text-white/40
          text-sm
          reveal
        "
      >
        <div
          className="
            flex
            justify-center
            items-center
            gap-3
          "
        >
          <span>IEEE INU</span>

          

          <span>Developed by</span>
        </div>

        <p className="mt-3">
          All Rights Reserved © 2026 Athar Foundation
        </p>
      </div>
    </footer>
  );
}

export default Footer;