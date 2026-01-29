import React from 'react'
import Hero from '../../Components/Hero';
import Badges from '../../Components/Badges';
import Categories from '../../Components/Categories';
import Partners from '../../Components/Partners';
import Video from '../../Components/VideoSection';
function Home() {
  return (
    <div>
      <Hero />
      <Badges />
      <Categories />
      <Partners />
      <Video />
    </div>
  );
}

export default Home;