import React from 'react'
import Hero from '../Common/Hero';
import GenderCollectionSection from '../Products/GenderCollectionSection';
import NewArrivals from '../Products/NewArrivals';
import ProductDetails from '../Products/ProductDetails';
import ProductGrid from '../Products/ProductGrid';
import FeaturedCollection from '../Products/FeaturedCollection';
import FeaturesSection from '../Products/FeaturesSection';
const placeholderProducts = [
  {
    _id: 1,
    name: "Racer Hoodie Jacket",
    price: 100,
    images: [ {url :"https://www.personsoul.com/cdn/shop/files/PERSON10.18_0286.webp?v=1737120759&width=1946"}]
  },
  {
    _id: 2,
    name: "Hoodie",
    price: 250,
    images: [ {url : "https://www.personsoul.com/cdn/shop/files/CamouflageTotemCottonHoodiewhitebackgroundfemalehalfbodyfrontview_2.webp?v=1737118251&width=1280"}]
  },
  {
    _id: 3,
    name: "Knitted fabric Hoodie",
    price: 360,
    images: [ {url :"https://th.bing.com/th/id/R.87bc12b6c714b754b9f5b2fee2eda600?rik=17TloLTMNNlBeg&riu=http%3a%2f%2fhilander-online.com%2fcdn%2fshop%2ffiles%2fbatch__011_2_789f8f95-da9a-4fa2-b7c3-73a7e9df901a.jpg%3fv%3d1737025072&ehk=Ozq1N1lD1bmnP5okr2EVU009mq4LQdOuSdfYwESSU24%3d&risl=&pid=ImgRaw&r=0"}]
  },
  {
    _id: 4,
    name: "Printed Hoodie",
    price: 100,
    images: [ {url :"https://www.personsoul.com/cdn/shop/files/0912person_2985.webp?v=1765262825&width=1280"}]
  },
  {
    _id: 5,
    name: "Scarlet Denim Jacket",
    price: 250,
    images: [ {url : "https://th.bing.com/th/id/R.01c32c0bc7a78dc38d2b98504dfd7c55?rik=inmrqxox48y%2byw&riu=http%3a%2f%2fwww.personsoul.com%2fcdn%2fshop%2ffiles%2fe3cd7bf308e03718310c978bf314066.webp%3fv%3d1737116356&ehk=P87Hh3HGry1hf4aJbKbrqXmbqDrmTskoW2bT3%2fnLkV0%3d&risl=&pid=ImgRaw&r=0"}]
  },
  {
    _id: 6,
    name: "Leather Patchwork Cotton Jacket",
    price: 360,
    images: [ {url :"https://th.bing.com/th/id/R.f417a2a775ffc7ba14b859f5ddd6f861?rik=rmvgwhFzGW4WlA&riu=http%3a%2f%2fwww.personsoul.com%2fcdn%2fshop%2ffiles%2fLeatherPatchworkCottonJacketwhitebackgroundfemalemodelhalfbodyfrontview.webp%3fv%3d1737119532&ehk=d%2bi4liHuZ%2fLwSdcLddTCpeXrjMf6W5Zmwp88YOR9Cp4%3d&risl=&pid=ImgRaw&r=0"}]
  },
  {
    _id: 7,
    name: "PERSONSOUL Tops",
    price: 100,
    images: [ {url :"https://www.personsoul.com/cdn/shop/files/7.31person_11640.webp?v=1757568467&width=1280"}]
  },
  {
    _id: 8,
    name: "Denim Hooded Jacket",
    price: 250,
    images: [ {url : "https://i.pinimg.com/736x/ca/cd/26/cacd268921bbc9bb790bdc139a76dacf.jpg"}]
  },
]
const Home = () => {
  return (
    <div>
      <Hero/>
      <GenderCollectionSection />
      <NewArrivals />

      {/* Best Seller Sections */}
      <h2 className='text-3xl text-center mb-4 font-bold'>Best Seller</h2>
      <ProductDetails />
      <div className='conntainer mx-auto'>
        <h2 className='text-3xl text-center font-bold mb-4'>Top Wears for Women</h2>
        <ProductGrid products={placeholderProducts} />
      </div>
      <FeaturedCollection />
      <FeaturesSection />
    </div>
  )
}

export default Home;