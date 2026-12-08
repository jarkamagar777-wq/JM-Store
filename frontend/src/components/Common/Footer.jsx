import React from 'react'
import { Link } from 'react-router-dom'
import {TbBrandMeta} from "react-icons/tb"
import {IoLogoInstagram} from "react-icons/io"
import {RiTwitterXLine} from "react-icons/ri"
import {FiPhoneCall} from "react-icons/fi"

const Footer = () => {
  return (
    <footer className='border-t py-12'>
        <div className='container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 lg:px-0'>
            <div>
                <h3 className='text-lg mb-4 text-gray-800'>NewsLetter</h3>
                <p className='text-gray-800 mb-4'>Be the frist to hear about the new products, exculsive offers and online events.</p>
                <p className='text-sm font-medium text-gray-600 mb-6'>Sign up and get 10% off in your first order.</p>
                {/* newletter from */}
                <form action="" className='flex'>
                    <input type="text" className='p-3 w-full text-sm border-t border-l border-gray-300 rounded-l-md focus:outline-none focus:ring-2  focus:ring-gray-500 transition-all border-b rounded' required/>
                    <button type='submit' className='bg-black text-white px-6 py-3 text-sm rounded-r-md hover:text-white hover:bg-gray-800 transition-all'>Subscribe</button>
                </form>
            </div>

            {/* shop Links */}
            <div>
                <h3 className='text-lg text-gray-800 mb-4'>Shop</h3>
                <ul className='space-y-2 text-gray-600'>
                    <li>
                        <Link to="#" className='hover:text-gray-500 transition-colors'>Men's Top wear</Link>
                    </li>
                    <li>
                        <Link to="#" className='hover:text-gray-500 transition-colors'>Women's Top wear</Link>
                    </li>
                    <li>
                        <Link to="#" className='hover:text-gray-500 transition-colors'>Men's Bottom wear</Link>
                    </li>
                    <li>
                        <Link to="#" className='hover:text-gray-500 transition-colors'>Women's Bottom wear</Link>
                    </li>
                </ul>
            </div>
            {/* Support links */}
            <div>
                <h3 className='text-lg text-gray-800 mb-4'>Support</h3>
                <ul className='space-y-2 text-gray-600'>
                    <li>
                        <Link to="#" className='hover:text-gray-500 transition-colors'>Contact us</Link>
                    </li>
                    <li>
                        <Link to="#" className='hover:text-gray-500 transition-colors'>About us</Link>
                    </li>
                    <li>
                        <Link to="#" className='hover:text-gray-500 transition-colors'>Faqs</Link>
                    </li>
                    <li>
                        <Link to="#" className='hover:text-gray-500 transition-colors'>Feature's</Link>
                    </li>
                </ul>
            </div>

            {/* Follow us */}
            <div className=''>
                <h3 className='mb-4 text-lg text-gray-800'>Follow Us</h3>
                <div className='flex items-center mb-6 space-x-4'>
                    <a href="https://facebook.com"
                    target='_blank'
                    rel='noopener noreferrer'
                    className='hover:text-gray-500'>
                        <TbBrandMeta className='w-4 h-4'/>
                    </a>
                    <a href="https://facebook.com"
                    target='_blank'
                    rel='noopener noreferrer'
                    className='hover:text-gray-500'>
                        <IoLogoInstagram className='w-4 h-4'/>
                    </a>
                    <a href="https://facebook.com"
                    target='_blank'
                    rel='noopener noreferrer'
                    className='hover:text-gray-500'>
                        <RiTwitterXLine className='w-4 h-4'/>
                    </a>
                    
                </div>
                <p className='text-gray-500'>Call Us</p>
                <p><FiPhoneCall className='inline-block mr-2'/>
                +977 9845171816</p>

            </div>
        </div>

        {/* Footer Bottom */}
        <div className='mx-auto container mt-12 px-4 lg:px-0 border-t border-gray-200 pt-6'>
            <p className='text-gray-500 text-sm tracking-tighter text-center'>© 2026, TigerShop. All rights reserved</p>
        </div>
    </footer>
  )
}

export default Footer