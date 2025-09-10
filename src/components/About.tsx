import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';


const content = [
    {title:'Where do you deliver?', body:`Murakami City delivers not only in Yerevan, but also to nearby cities and villages, including Masis, Echmiadzin, Artashat, Nor Kharberd, Ashtarak, Abovyan, Arinj, Charentsavan, Proshyan, Jrarat, Kanakeravan, Nor Hachn, Voghjaberd, and Parakar Village.`},
    {title:'How long does delivery take?', body:`Delivery time is usually 30–60 minutes in Yerevan. For nearby cities (like Masis, Abovyan, Echmiadzin, Artashat, etc.), delivery can take a little longer, depending on the distance and order size.`},
    {title:'What are your delivery hours?', body:`We deliver every day from 10:00 AM to 02:00 AM, so you can enjoy sushi at lunch, dinner, or late at night.`}
]

const content0 = [
    {title:'Do you have vegetarian or vegan sushi options?', body:`Yes, our menu includes a variety of vegetarian rolls, salads, and bowls.`},
    {title:'How fresh is the sushi prepared?', body:`Every order is freshly prepared right after you place it, using high-quality ingredients.`},
    {title:'Do you offer spicy sushi rolls?', body:`Yes! We have several rolls with spicy tuna, salmon, and other flavors for spice lovers.`},
    {title:'Do you use raw fish in your sushi?', body:`Yes, we serve both raw and cooked sushi. If you prefer cooked-only options, you’ll find choices like tempura rolls, chicken dishes, and hot bowls.`},
]

const menuOption = ['All', 'Delivery', 'Menu & Food']
const About = () => {
    const refs = useRef<(HTMLDivElement | null)[]>([]);
    const [x, setX] = useState<number[]>([]);
    const [open, setOpen] = useState<boolean[]>([]);
    const refs0 = useRef<(HTMLDivElement | null)[]>([]);
    const [x0, setX0] = useState<number[]>([]);
    const [open0, setOpen0] = useState<boolean[]>([]);
    const [menu, setMenu] = useState('All')


    useEffect(() => {
        if(refs.current) {
            const heights = refs.current.map((el) => (el ? el.scrollHeight : 0));
            setX(heights);
        }
        if(refs0.current) {
            const heights = refs0.current.map((el) => (el ? el.scrollHeight : 0));
            setX0(heights);
        }
    }, []);

    const toggleOpen = (index: number) => {
        setOpen0((prev) => {const newOpen = prev.map(() => false);return newOpen;})
        setOpen((prev) => {
            const newOpen = prev.map(() => false);
            if (!prev[index]) {newOpen[index] = true;}
            return newOpen;
        });
    };

    const toggleOpen0 = (index: number) => {
        setOpen((prev) => {const newOpen = prev.map(() => false); return newOpen;});
        setOpen0((prev) => {
            const newOpen = prev.map(() => false);
            if (!prev[index]) {newOpen[index] = true;}
            return newOpen;
        });
    };
    

    return(
        <div className='flex flex-col md:flex-row gap-4 px-4 mt-20'>
            <div className='w-full md:w-[50%] space-y-4'>
                <div className='text-[1.8em] tracking-[2px] font-medium'>FAQ</div>
                <div>If the answer isn't here, contact us and we'll get back to you soon</div>
                <div className='w-fit px-4 py-2 my-6 mb-4 rounded-4xl font-medium text-[0.95em] bg-slate-200 text-pink-600 cursor-pointer select-none
                hover:bg-pink-600 hover:text-slate-200 duration-[800ms] '>Get in touch</div>
            </div>

            <div className='w-full md:w-[50%] mt-3'>
                <div className='flex gap-4'>
                    {
                    menuOption.map((item, index) => 
                    <div onClick={() => setMenu(item)}
                    key={index} className={`w-fit border border-slate-600 px-4 py-1 rounded-[20px] hover:border-slate-100 font-semibold transition transform duration-300 cursor-pointer
                    ${menu===item ? 'bg-white text-black border-none' : ''}`}>{item}</div>
                    )}
                </div>

                <div className='mt-5'>
                    {
                        (menu === 'Delivery' || menu === 'All') && 
                        <>
                            <div className='font-medium my-5'>Delivery</div>
                            <div className='space-y-4'>
                            {
                                content.map((item, index) => 
                                    <div key={index} ref={(el) => {refs.current[index] = el as HTMLDivElement | null;}}
                                    className="relative border border-slate-600 rounded-[10px] w-[100%] h-12 px-4 transition-all duration-[800ms] delay-100 overflow-hidden group hover:border-slate-200"
                                    style={{ height: open[index] ? `${x[index]}px` : '' }}
                                    onClick={() => toggleOpen(index)}>
                                        <div className='w-full h-12 flex items-center justify-between'>
                                            <div>{item.title}</div>
                                            <ChevronDown className='transform transition-all duration-[800ms] opacity-0 group-hover:opacity-100' 
                                            style={{ rotate: open[index] ? `${180}deg` : '' }}/>
                                        </div>
                                        <div className='pb-4'>{item.body}</div>
                                    </div>
                                )
                            }
                            </div>
                        </>
                    }
                    
                    {
                    (menu === 'Menu & Food' || menu === 'All') &&
                    <>
                        <div className='font-medium my-5'>Menu & Food</div>
                        <div className='space-y-4'>
                        {
                            content0.map((item, index) => 
                                <div key={index} ref={(el) => {refs0.current[index] = el as HTMLDivElement | null;}}
                                className="relative border border-slate-600 rounded-[10px] w-[100%] h-12 px-4 transition-all duration-[800ms] delay-100 overflow-hidden group hover:border-slate-200"
                                style={{ height: open0[index] ? `${x0[index]}px` : '' }}
                                onClick={() => toggleOpen0(index)}>
                                    <div className='w-full h-12 flex items-center justify-between'>
                                        <div>{item.title}</div>
                                        <ChevronDown className='transform transition-all duration-[800ms] opacity-0 group-hover:opacity-100' 
                                        style={{ rotate: open0[index] ? `${180}deg` : '' }}/>
                                    </div>
                                    <div className='pb-4'>{item.body}</div>
                                </div>
                            )
                        }
                        </div>
                    </>
                    }
                </div>
            </div>
        </div>
    );
}

export default About;