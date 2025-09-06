import { } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Wanted from './components/Wanted';
import Category from './components/Category';
import About from './components/About';
import Footer from './components/Footer';


const App = () => {
  

  return (
    <>
      <div className="mb-[20px]">
        <Header />
        <Hero />
        <Wanted />
        <Category />
        <About />
        <Footer />

        <div className='mt-20'>
          <div className='sliders'>
            <div className="items items1"></div>
            <div className="items items2"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
