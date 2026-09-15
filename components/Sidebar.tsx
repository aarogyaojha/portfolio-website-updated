"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const MotionImage = motion.create(Image);

const Sidebar = () => {
  const [isActive, setIsActive] = useState(false);

  const toggleSidebar = () => {
    setIsActive(!isActive);
  };

  return (
    <aside className={`sidebar ${isActive ? "active" : ""}`} data-sidebar>
      <div className="sidebar-info">
        <figure className="avatar-box p-0 overflow-hidden">
          <MotionImage
            src="/assets/images/my-avatar.jpg"
            alt="Aarogya Ojha"
            width={80}
            height={80}
            priority
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
            className="cursor-pointer"
            style={{ width: "80px", height: "80px", objectFit: "cover" }}
          />
        </figure>

        <div className="info-content">
          <p className="name" title="Aarogya Ojha">
            Aarogya Ojha
          </p>
          <motion.p
            className="title cursor-default"
            whileHover={{ color: "var(--orange-yellow-crayola)", scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            Full Stack Engineer
          </motion.p>
        </div>

        <button className="info_more-btn" onClick={toggleSidebar}>
          <span>{isActive ? "Hide Contacts" : "Show Contacts"}</span>
          <ion-icon name="chevron-down"></ion-icon>
        </button>
      </div>

      <div className="sidebar-info_more">
        <div className="separator"></div>

        <ul className="contacts-list">
          <li className="contact-item">
            <div className="icon-box">
              <ion-icon name="mail-outline"></ion-icon>
            </div>
            <div className="contact-info">
              <p className="contact-title">Email</p>
              <a href="mailto:arogyaojha251@gmail.com" className="contact-link">
                arogyaojha251@gmail.com
              </a>
            </div>
          </li>



          <li className="contact-item">
            <div className="icon-box">
              <ion-icon name="location-outline"></ion-icon>
            </div>
            <div className="contact-info">
              <p className="contact-title">Location</p>
              <address>Kathmandu, Nepal</address>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <ion-icon name="logo-linkedin"></ion-icon>
            </div>
            <div className="contact-info">
              <p className="contact-title">LinkedIn</p>
              <a
                href="https://www.linkedin.com/in/aarogya-ojha/"
                className="contact-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn Profile
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <ion-icon name="logo-github"></ion-icon>
            </div>
            <div className="contact-info">
              <p className="contact-title">GitHub</p>
              <a
                href="https://github.com/aarogyaojha"
                className="contact-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Profile
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <ion-icon name="logo-rss"></ion-icon>
            </div>
            <div className="contact-info">
              <p className="contact-title">Blog</p>
              <a
                href="https://aarogyaojha.hashnode.dev"
                className="contact-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hashnode
              </a>
            </div>
          </li>
        </ul>

        <div className="separator"></div>
      </div>
    </aside>
  );
};

export default Sidebar;
