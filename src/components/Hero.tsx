import { useEffect, useState } from 'react';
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

    const [x, setX] = useState(10);
    const [isDragging, setIsDragging] = useState(false);
    const [startMouseX, setStartMouseX] = useState(0);
    const [widthX, setWidthX] = useState(0);

    useEffect(() => {
        const item = document.getElementById('more')
        item && setWidthX(item?.scrollWidth)

        const reset = () => {
            setX(10);
        }
        window.addEventListener('resize', reset);
    }, [])

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        setIsDragging(true);
        setStartMouseX(e.clientX - x);
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDragging) return;

        if (widthX > window.innerWidth) {
            let newX = e.clientX - startMouseX;

            const maxDrag = window.innerWidth - widthX-20; 

            if (newX > 0) newX = 10;
            if (newX < maxDrag) newX = maxDrag;

            setX(newX);
        }
    };

    const handleMouseUp = () => setIsDragging(false);

    const handleMouseUpOrLeave = () => {setIsDragging(false);};

    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        setIsDragging(true);
        setStartMouseX(e.touches[0].clientX - x);
    };

    const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
        if (!isDragging) return;
        if (widthX > window.innerWidth) {
            let newX = e.touches[0].clientX - startMouseX;

            const maxDrag = window.innerWidth - widthX-20; 

            if (newX > 0) newX = 10;
            if (newX < maxDrag) newX = maxDrag;

            setX(newX);
        }
    };

    const handleTouchEnd = () => setIsDragging(false);

    return(
        <div className='slider'>
            <div className='list'>
                <div className='item active'>
                    <img src="../src/assets/3.jpg" alt="" />
                    <div className="content">
                        <h2>The best sushi delivery</h2>
                        <h2>in Yerevan</h2>
                        <button>order now</button>
                    </div>
                </div>
                <div className='item'>
                    <img src="../src/assets/4.jpg" alt="" />
                    <div className="content">
                        <h2>Enjoy 5% Off! Mon–Fri | 2–5 PM | </h2>
                        <h2>All Menu Items</h2>
                        <button>order now</button>
                    </div>
                </div>
                <div className='item'>
                    <img src="../src/assets/6.jpg" alt="" />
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

            <div className='more' id='more'   
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUpOrLeave}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={handleTouchEnd}>
                <div className="item"style={{ transform: `translateX(${x}px)` }}><FishSymbol />Always fresh</div>
                <div className="item"style={{ transform: `translateX(${x}px)` }}><TruckElectric />fast delivery</div>
                <div className="item"style={{ transform: `translateX(${x}px)` }}><Bitcoin />secure payment</div>
                <div className="item"style={{ transform: `translateX(${x}px)` }}><Phone />support center</div>
            </div>
        </div>
    );
}

export default Hero;