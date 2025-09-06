import {} from 'react';
import Logo from './ui/Logo';
import { Facebook, Instagram } from 'lucide-react';

const shop = ['Menu', 'Muramoney', 'Sign in', 'Create account'];
const help = ['About us', 'Contact us', 'Blog', 'Privacy policy'];


const Footer = () => {
    return(
        <div className='px-4'>
            <div className='border border-slate-700 my-20'></div>
            <div className='flex flex-col md:flex-row gap-2'>
                <div className='md:w-[50%] w-full'>
                    <div className='flex font-asimovian font-bold text-5xl tracking-[4px] gap-1'>
                        <div>NOUR</div>
                        <div className='drop'>
                            <div className='relative top-6'>
                                <div className='w-6 h-6 bg-white absolute top-[-23px] rounded-full animate-bounce'></div>
                                <div className='w-5 h-3 bg-pink-500 absolute top-0'></div>
                                <div className='w-2 h-7 bg-pink-500 absolute top-0 left-4'></div>
                                <div className='w-3 h-12 bg-pink-500 absolute top-0'></div>
                            </div>
                        </div>
                        <div className='pl-6'>SHA</div>
                    </div>
                    <div className='flex gap-5 my-8'>
                        <Instagram className='w-8 h-8' />
                        <Facebook className='w-8 h-8' />
                    </div>
                </div>

                <div className='grid grid-cols-2 md:w-[50%] w-full'>
                    <div>
                        <div className='mb-6 font-semibold'>Shop</div>
                        <div className='space-y-3'>
                            {shop.map((item, index) => <div key={index} className='hover:text-pink-800 cursor-pointer font-medium w-fit transform transition duration-300'>{item}</div>)}
                        </div>
                    </div>
                    <div>
                        <div className='mb-6 font-semibold'>Help</div>
                        <div className='space-y-3'>
                            {help.map((item, index) => <div key={index} className='hover:text-pink-800 cursor-pointer font-medium w-fit transform transition duration-300'>{item}</div>)}
                        </div>
                    </div>
                </div>
            </div>
            <div className='space-y-2 my-6 font-semibold'>
                <div>DELIVERY AND PICK UP EVERY DAY</div>
                <div>10:00 AM - 02:00 AM</div>
                <div className='hover:text-pink-800 cursor-pointer w-fit transform transition duration-300'>+374 11 388888</div>
            </div>
            <div className='hover:text-pink-800 cursor-pointer font-semibold w-fit transform transition duration-300'>
                HERATSI 16 <br />
                YEREVAN 0025
            </div>
            <div className='border border-slate-700 my-6'></div>
            <div className='space-y-2'>
                <div>Copyright © 2025 Murakami City</div>
                <div>Created by <span className='hover:text-pink-800 cursor-pointer font-semibold w-fit transform transition duration-300'>Concept Studio</span></div>
            </div>
        </div>
    );
}

export default Footer;