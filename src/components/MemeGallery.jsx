import React from "react";
import Slider from "react-slick";
import "./MemeGallery.css";
import img1 from "../assets/memes/img1.jpg";
import img2 from "../assets/memes/img2.jpg";
import img3 from "../assets/memes/img3.jpg";
import img4 from "../assets/memes/img4.jpg";
import img5 from "../assets/memes/img5.jpg";
import img6 from "../assets/memes/img6.jpg";
import img8 from '../assets/memes/img7.jpg'
import img9 from '../assets/memes/img8.jpg'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const MemeGallery = () => {
  const memes = [
    { id: 1, image: img1, caption: 'Pokiri: "Scene peaks ki vachindi!"' },
    { id: 2, image: img2, caption: 'Pushpa: "Birthday? Thaggede le!"' },
    { id: 3, image: img3, caption: 'Pushpa: "Birthday? Thaggede le!"' },
    { id: 4, image: img5, caption: 'Pushpa: "Birthday? Thaggede le!"' },
    { id: 5, image: img6, caption: 'Pushpa: "Birthday? Thaggede le!"' },
    { id: 6, image: img4, caption: 'Pushpa: "Birthday? Thaggede le!"' },
    { id: 7, image: img9, caption: 'Pushpa: "Birthday? Thaggede le!"' },
    { id: 8, image: img8, caption: 'Pushpa: "Birthday? Thaggede le!"' },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div>
      <div className="meme-gallery">
      <div style={{ width:'800px'}}>
        <Slider {...settings}>
          {memes.map((meme) => (
            <div key={meme.id} className="meme-slide">
              <img src={meme.image} alt={meme.caption} />
              {/* <p>{meme.caption}</p> */}
            </div>
          ))}
        </Slider>
      </div>
      </div>
    </div>
  );
};

export default MemeGallery;
