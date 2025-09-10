import { Plus } from 'lucide-react';
import {} from 'react';

const most = 
[
  { "title": "Philadelphia with cucumber", "price": 4200, "img": "https://cezugwu.github.io/sushi/4.jpg" },
  { "title": "Spicy tuna roll", "price": 3800, "img": "https://cezugwu.github.io/sushi/3.jpg" },
  { "title": "California roll", "price": 4000, "img": "https://cezugwu.github.io/sushi/6.jpg" },
  { "title": "Dragon roll", "price": 4500, "img": "https://cezugwu.github.io/sushi/4.jpg" },
  { "title": "Salmon avocado roll", "price": 3900, "img": "https://cezugwu.github.io/sushi/3.jpg" },
  { "title": "Shrimp tempura roll", "price": 4600, "img": "https://cezugwu.github.io/sushi/6.jpg" },
  { "title": "Eel cucumber roll", "price": 4700, "img": "https://cezugwu.github.io/sushi/4.jpg" },
  { "title": "Rainbow roll", "price": 5000, "img": "https://cezugwu.github.io/sushi/3.jpg" },
  { "title": "Veggie roll", "price": 3500, "img": "https://cezugwu.github.io/sushi/6.jpg" },
  { "title": "Crispy crab roll", "price": 4300, "img": "https://cezugwu.github.io/sushi/4.jpg" }
]


const Wanted = () => {
    return(
        <div className='px-4 mt-20'>
            <div className='uppercase my-4 text-[23px] tracking-[1px] font-medium'>Most Wanted</div>
            <div className='h-fit flex flex-col lg:flex-row gap-4'>
                <div className='lg:sticky top-[100px] h-[500px] md:h-[400px] w-[100%] lg:w-[45%] lg:h-[84vh] border rounded-4xl border-slate-200
                flex flex-col md:flex-row lg:flex-col'>
                    <img src="https://cezugwu.github.io/sushi/3.jpg" className='md:w-[60%] lg:w-[100%] h-[80%] md:h-full lg:h-[80%] object-cover rounded-t-4xl md:rounded-b-4xl lg:rounded-b-none' />
                    <div className='w-full h-[20%] md:h-full lg:h-[20%] flex flex-col justify-center uppercase my-4 space-y-4 px-4'>
                        <div className='text-[17px] tracking-[1.5px] font-semibold'>CHECK OUT OUR MOST POPULAR PRODUCTS</div>
                        <div className='w-fit px-3 py-2 rounded-4xl font-bold text-[0.85em] bg-slate-200 text-pink-600 cursor-pointer select-none
                        hover:bg-pink-600 hover:text-slate-200 duration-[800ms] '>Order now</div>
                    </div>
                </div>
                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-4 w-[100%] lg:w-[55%]'>
                    {most.map((item, index) => 
                    <div key={index} className='w-full rounded-2xl border border-slate-700 group hover:border-white duration-[800ms] relative cursor-pointer select-none'>
                        <img src={item.img} className='w-full aspect-[3/3] object-cover rounded-t-2xl border-b border-slate-500 group-hover:border-white duration-[800ms]'/>
                        <div className='px-2 space-y-4 font-medium text-[0.9em]  py-4'>
                            <div>{item.title}</div>
                            <div>${item.price}</div>
                        </div>
                        <Plus strokeWidth={3} className='bg-slate-200 text-black rounded-full w-[31px] h-[31px] p-[5px] absolute right-2 bottom-2 opacity-0 group-hover:opacity-100 duration-[500ms] hover:bg-pink-600 hover:text-slate-200 cursor-pointer select-none' />
                    </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Wanted;