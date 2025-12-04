import React from 'react';
import X from "../assets/x.png"
import In from "../assets/in.png"
import F from "../assets/f.png"
import M from "../assets/m.png"


const Footer = () => {
    return (
         <footer className="bg-black px-8 py-12 ">
      
        <div className="grid md:grid-cols-5 gap-7">
          <div>
            <h3 className="text-white font-semibold mb-2">
              CS — Ticket System
            </h3>
            <p className="text-sm text-gray-400">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Company</h4>
            <ul className=" space-y-1 text-sm text-gray-400">
              <li>About Us</li>
              <li>Our Mission</li>
              <li>Contact Saled</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Services</h4>
            <ul className="space-y-1 text-sm text-gray-400">
              <li>Education & Services</li>
              <li>Customer Stories</li>
              <li>Download Apps</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Information</h4>
            <ul className="space-y-1 text-sm text-gray-400">
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Join Us</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Social Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className='flex gap-1'> <img src={X} alt="" />@CS — Ticket System</li>
              <li className='flex gap-1'> <img src={In} alt="" />@CS — Ticket System</li>
              <li className='flex gap-1'><img src={F} alt="" />@CS — Ticket System</li>
              <li className='flex gap-1'><img src={M} alt="" />support@cst.com</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-gray-400 text-sm mt-8">
          © 2025 CS — Ticket System.
          <br className="block md:hidden" /> All rights reserved.
        </div>
        </footer>
    );
};

export default Footer;