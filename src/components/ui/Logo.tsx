import {} from 'react';


const Logo = () => {
    return(
        <div className='flex font-asimovian font-bold text-3xl gap-1'>
            <div className='hidden md:block'>NOUR</div>
            <div className='drop'>
                <div className='relative md:top-6'>
                    <div className='w-4 h-4 bg-white absolute top-[-15px] rounded-full animate-bounce'></div>
                    <div className='w-4 h-2 bg-pink-500 absolute top-0'></div>
                    <div className='w-1 h-6 bg-pink-500 absolute top-0 left-3'></div>
                    <div className='w-2 h-8 bg-pink-500 absolute top-0'></div>
                </div>
            </div>
            <div className='pl-4 hidden md:block'>SHA</div>
        </div>
    );
}

export default Logo;