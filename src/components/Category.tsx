import { useEffect, useRef, useState } from 'react';

const category = [
  { title: "Sushi", image: "https://cezugwu.github.io/sushi/9.png" },
  { title: "Salami", image: "https://cezugwu.github.io/sushi/9.png" },
  { title: "Poke Bowl", image: "https://cezugwu.github.io/sushi/9.png" },
  { title: "Sandwich", image: "https://cezugwu.github.io/sushi/9.png" },
  { title: "Burger", image: "https://cezugwu.github.io/sushi/9.png" },
  { title: "Pizza", image: "https://cezugwu.github.io/sushi/9.png" },
  { title: "Tacos", image: "https://cezugwu.github.io/sushi/9.png" },
  { title: "Ramen", image: "https://cezugwu.github.io/sushi/9.png" },
  { title: "Salad", image: "https://cezugwu.github.io/sushi/9.png" },
  { title: "Smoothie", image: "https://cezugwu.github.io/sushi/9.png" }
];

const Category = () => {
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

    const scroll = () => {
        if (ref.current) {
            if (window.scrollY > (ref.current.offsetTop-window.innerHeight)) {    
                const x = (window.scrollY - (ref.current.offsetTop-window.innerHeight))/2
                ref.current.scrollLeft = (x)
            }
        }
    } 

    useEffect(() =>  {
        window.addEventListener('scroll', scroll);
        return () => window.removeEventListener('scroll', scroll);
    }, [])

    return(
        <div className='mt-10'>
            <div className='uppercase text-[1.5em] tracking-[1px] font-medium py-4 px-4'>Our Categories</div>
            <div ref={ref}
            onMouseDown={mouseDown}
            onMouseMove={mouseMove}
            onMouseLeave={mouseLeave}
            onMouseUp={mouseUp}
            className={`w-full overflow-auto mt-4 cursor-grab select-none scrollbar-hide ${
                isDown ? 'cursor-grabbing' : ''
            }`}
            >
            <div className="flex gap-2 w-fit">
                {category.map(
                (item, index) =>
                    <div key={index} className="relative bg-transparent w-[320px] h-[170px] border border-slate-700 rounded-3xl overflow-hidden hover:border-slate-100 duration-300">
                        <div className='absolute -z-10 top-2 left-4 uppercase text-slate-300'>{item.title}</div>
                        <img src={item.image} className='w-40 h-40 object-cover absolute -z-10 right-2' />
                    </div>
                )}
            </div>
            </div>
            <div className='px-4'>
                <div className='relative overflow-hidden mt-20'>
                    <img src="https://cezugwu.github.io/sushi/3.jpg" className='w-full h-[400px] md:h-[300px] object-cover rounded-2xl brightness-50' />
                    <div className='absolute top-1/2 -translate-y-1/2 md:left-1/2 px-4 text-[1.15em] font-semibold tracking-[1px] space-y-4'>
                        <div>ORDER, LEVEL US YOUR STATUS & GET MURAMONEY AS CASHBACK</div>
                        <div className='w-fit px-3 py-2 rounded-4xl font-bold text-[0.85em] bg-slate-200 text-pink-600 cursor-pointer select-none
                        hover:bg-pink-600 hover:text-slate-200 duration-[800ms] '>Order now</div>
                    </div>
                </div>
            </div>
        </div>
    );
}


export default Category;