import React, { useEffect, useRef, useState } from 'react';
import '../Hero.css';
import { Bitcoin, ChevronLeft, ChevronRight, FishSymbol, Phone, TruckElectric } from 'lucide-react';

const Hero = () => {
    const [itemActive, setItemActive] = useState(0);

    useEffect(() => {
        let items = document.querySelectorAll('.list .item');
        items.forEach((item, index) => {
            if (index === itemActive){
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        const timeout = setTimeout(() => {
            setItemActive((prev) => (prev + 1) % 3);
        }, 7000);

        return () => clearTimeout(timeout);
    }, [itemActive]);

    const nextSlide = () => {
        setItemActive((prev) => (prev + 1) % 3)
    };

    const prevSlide = () => {
        setItemActive((prev) => (prev - 1 + 3) % 3)
    };

const [isDown, setIsDown] = useState(false);
    const ref = useRef<HTMLDivElement | null>(null);
    const startX = useRef(0);
    const scrollLeft = useRef(0);

    const mouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        setIsDown(true);
        if (ref.current) {
        startX.current = e.pageX - ref.current.offsetLeft;
        scrollLeft.current = ref.current.scrollLeft;
        }
    };

    const mouseLeave = () => setIsDown(false);
    const mouseUp = () => setIsDown(false);

    const mouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDown) return;
        e.preventDefault();

        if (ref.current) {
        const x = e.pageX - ref.current.offsetLeft;
        const walk = x - startX.current;
        console.log(walk)
        ref.current.scrollLeft = (scrollLeft.current - walk);
        }
    };
    

    return(
        <div className='slider'>
            <div className='list'>
                <div className='item active'>
                    <img src="https://cezugwu.github.io/sushi/3.jpg" alt="" />
                    <div className="content">
                        <h2>The best sushi delivery</h2>
                        <h2>in Yerevan</h2>
                        <button>order now</button>
                    </div>
                </div>
                <div className='item'>
                    <img src="https://cezugwu.github.io/sushi/4.jpg" alt="" />
                    <div className="content">
                        <h2>Enjoy 5% Off! Mon–Fri | 2–5 PM | </h2>
                        <h2>All Menu Items</h2>
                        <button>order now</button>
                    </div>
                </div>
                <div className='item'>
                    <img src="https://cezugwu.github.io/sushi/6.jpg" alt="" />
                    <div className="content">
                        <h2>Freshly rolled,</h2>
                        <h2>freshly delivered.</h2>
                        <button>order now</button>
                    </div>
                </div>
            </div>

            <div className='arrows'>
                <button onClick={prevSlide}><ChevronLeft /></button>
                <button onClick={nextSlide}><ChevronRight /></button>
            </div>

            <div ref={ref} 
            onMouseDown={mouseDown}
            onMouseMove={mouseMove}
            onMouseLeave={mouseLeave}
            onMouseUp={mouseUp}
            className={`${isDown ? 'cursor-grabbing' : 'cursor-grab'} sliders`}>
                <div className="items"><FishSymbol />Always fresh</div>
                <div className="items"><TruckElectric />fast delivery</div>
                <div className="items"><Bitcoin />secure payment</div>
                <div className="items"><Phone />support center</div>
            </div>

        </div>
    );
}

export default Hero;