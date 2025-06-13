// Footer.jsx
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-violet-900 text-gray-200 pt-10 mt-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex  gap-2">
            <img
              className="w-[40px] h-[40px] rounded-full "
              src="https://i.ibb.co/39n8VpTs/volunteer.webp"
              alt=""
            />
            <h2 className="text-3xl font-bold text-white mb-4">
              Volunteer Hub
            </h2>
          </div>

          <p className="text-sm">
            Empowering communities through meaningful volunteer connections.
            Join us and be the change.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="" className="hover:text-white">
                Volunteers
              </a>
            </li>
            <li>
              <a href="" className="hover:text-white">
                Opportunities
              </a>
            </li>
            <li>
              <a href="" className="hover:text-white">
                About Us
              </a>
            </li>
            <li>
              <a href="" className="hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt /> 123 Volunteer St, Dhaka, BD
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt /> +880 123 456 789
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope /> help@volunteerhub.com
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4 text-lg">
            <a
              href="https://web.facebook.com/?_rdc=1&_rdr#"
              target="blank"
              className="hover:text-white"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://x.com/i/flow/login?lang=en"
              target="blank"
              className="hover:text-white"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.instagram.com/"
              target="blank"
              className="hover:text-white"
            >
              <FaInstagram />
            </a>
          </div>
          <p className="text-sm mt-4">Stay connected with our mission.</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-2 pb-8 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Volunteer Hub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
