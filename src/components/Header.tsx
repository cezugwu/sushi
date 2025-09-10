import { useEffect, useRef, useState } from 'react';
import Logo from './ui/Logo';
import { ShoppingBasket, Handbag, User, Phone } from 'lucide-react';


const lang = [
    'hy', 'kd'
]

const Header = () => {
    const movingRef = useRef<HTMLDivElement | null>(null);
    const [windowW, setWindowW] = useState(() => window.innerWidth)
    const [scrollY, setScrollY] = useState(0)

    useEffect(() => {
        if (movingRef.current) {
            setScrollY(movingRef.current.scrollWidth);
        }
        const handleResize = () => setWindowW(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []) 

    return(
        <>
            <style>
            {`
                .moving {
                    transform: translateX(110%);
                    animation: moving 30s linear infinite -8s;
                }

                @keyframes moving {
                    to {
                        transform: translateX(-${windowW + 20}px);
                    }
                }

                .rotate {
                    animation: rotate 5s linear infinite;
                }

                @keyframes rotate {
                    0% {transform: rotate(-10deg);}
                    10% {transform: rotate(20deg);}
                    90% {transform: rotate(20deg);}
                    100% {transform: rotate(-10deg);}
                }

            `}
            </style>
       
            <div className='fixed top-0 w-full z-50 bg-black'>
                <div className='h-9 w-full bg-linear-65 from-purple-500 to-pink-500'>
                    <div ref={movingRef} className={`${(scrollY + 100) >= windowW && 'moving'} w-full whitespace-nowrap flex gap-1 items-center justify-center fixed right-0 h-9 font-medium`}>
                        <span className="flex-shrink-0">Delivery and pickup everyday 10:00 am - 02:00 am |</span>
                        <Phone className="flex-shrink-0 rotate rotate0" /> 
                        <span className="flex-shrink-0" >+234 90 63097244</span>
                    </div>
                </div> 
                <div className='h-16 flex items-center justify-between px-4'>
                    <div className=''><Logo /></div>
                    <div className='flex'>
                        <div className='flex'>
                            <div className='font-medium flex gap-1'><ShoppingBasket />Shop online</div>
                            <div className='ml-36 fixed border rounded-[10px] w-7 h-7 hover:h-20 transition-all duration-300 delay-200 overflow-hidden'>
                                <div className='w-fit mx-auto'>en</div>
                                <div className='w-fit mx-auto'>
                                    {lang.map((item, index) => (
                                        <div className='hover:cursor-pointer' key={index}>{item}</div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className='ml-20'><User /></div>
                        <div className='ml-8 flex gap-2 items-center'><Handbag /><div className='font-medium'>( 0 )</div></div>
                    </div>
                </div>
            </div>
        </>
    );
}


export default Header;