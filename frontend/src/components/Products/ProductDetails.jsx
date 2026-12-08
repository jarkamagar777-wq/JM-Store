import  { useEffect, useState } from "react";
import { toast } from "sonner";
import ProductGrid from "./ProductGrid";
const selectedProduct = {
  name: "stylish Jacket",
  price: 120,
  originalPrice: 150,
  description: "This is a stylish jacket perfect for any ocassion",
  brand: "FashionBrand ",
  material: "leather",
  sizes: ["S", "M", "L", "XL"],
  colors: ["Red", "Black"],
  images: [
    {
      url: "https://www.personsoul.com/cdn/shop/files/PERSON10.18_0489.webp?v=1737116356&width=1946",
      altText: "Stylish Jacket 1",
    },

    {
      url: "https://th.bing.com/th/id/R.72a85bcd807200989afece1c1ee4498c?rik=%2bI10YU7CGRYydA&riu=http%3a%2f%2fwww.personsoul.com%2fcdn%2fshop%2ffiles%2fPERSON10.18_0192-2.webp%3fv%3d1737120759&ehk=mFYioRKI2MgJhA%2fvjTPfjj4NlZIgUV7MkNam%2bFLhKOE%3d&risl=&pid=ImgRaw&r=0",
      altText: "Stylish Jacket 2",
    },
  ],
};

const similarProducts = [
  {
    _id: 1,
    name: "Brown Leather Jacket",
    price: 100,
    images: [ {url :"https://i.pinimg.com/736x/53/3d/76/533d768ae170353f9d4b67f7acbdf5e4.jpg"}]
  },
  {
    _id: 2,
    name: "Faux leather Jacket",
    price: 250,
    images: [ {url : "https://tse2.mm.bing.net/th/id/OIP.Amvjtu8-HkbHayq-Ca-QDgHaMm?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"}]
  },
  {
    _id: 3,
    name: "Faux Black Leather Jacket",
    price: 360,
    images: [ {url :"https://th.bing.com/th/id/R.7c56cb01eeffb803e712a01894b45284?rik=dVysKzGCsPUXfg&riu=http%3a%2f%2fwww.outfittrends.com%2fwp-content%2fuploads%2f2016%2f08%2fleather-jackets-men11.jpg&ehk=nGlJTZfBp164y6qFtAGoZB7vHX0riKsCVif3Sr6nvao%3d&risl=&pid=ImgRaw&r=0"}]
  },
  {
    _id: 4,
    name: "Crop Leather Jacket",
    price: 420,
    images: [ {url :"https://i.pinimg.com/originals/9a/c1/19/9ac119f9b95755359fa3e787eb516795.jpg"}]
  }
]
const ProductDetails = () => {
  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity]= useState(1);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  useEffect(()=> {
    if(selectedProduct?.images?.length > 0) {
      setMainImage(selectedProduct.images[0].url)
    }
  }, [selectedProduct])
  const handleQuantityChange = (action) => {
    if(action === "plus") setQuantity((prev) => prev + 1);
    if(action === "minus" && quantity > 1) setQuantity((prev) => prev - 1);
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast.error("Please select a size and color before adding to cart.", {
        duration: 1000
      });
      return
    }
    setIsButtonDisabled(true)

    setTimeout(() => {
      toast.success("Product added to cart successfully!", {
        duration: 1000
      });
      setIsButtonDisabled(false)
      
    }, 2000);
  }
  return (
    <div className="p-6">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg">
        <div className="flex flex-col md:flex-row">
          {/* left thumbnail */}
          <div className="hidden md:flex flex-col space-y-4 mr-6 ">
            {selectedProduct.images.map((image, index) => (
              <img
                key={index}
                src={image.url}
                alt={image.altText}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${mainImage === image.url ? "border-black" : "border-gray-300"}`}
                onClick={()=> setMainImage(image.url)}
              />
            ))}
          </div>
          {/* Main Image */}
          <div className="md:w-1/2">
            <div className="mb-4">
              <img
                src={mainImage}
                alt="Main Product"
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>
          </div>
          {/* mobile Thumbnail */}
          <div className="md:hidden flex overflow-x-auto space-x-4 mb-4">
            {selectedProduct.images.map((image, index) => (
              <img
                key={index}
                src={image.url}
                alt={image.altText}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${mainImage=== image.url ? "border-black" : "border-gray-300"}`}
                onClick={()=> setMainImage(image.url)}
              />
            ))}
          </div>

          {/* rigth side */}
          <div className="md:w-1/2 md:ml-10">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2">
              {selectedProduct.name}
            </h1>
            <p className="text-lg text-gray-600 mb-1 line-through">
              {selectedProduct.originalPrice &&
                `${selectedProduct.originalPrice}`}
            </p>
            <p className="text-xl text-gray-500 mb-2">
              ${selectedProduct.price}
            </p>
            <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
            <div className="mb-4">
              <p className="text-gray-700">Color:</p>
              <div className="flex gap-2 mt-2">
                {selectedProduct.colors.map((color) => (
                  <button
                    key={color}
                    onClick={()=>setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border ${selectedColor === color ? "border-3 border-black" : "border-gray-300"}`}
                    style={{
                      background: color.toLocaleLowerCase(),
                      filter: "brightness(0.5)",
                    }}
                  ></button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <p className="text-gray-700">Size:</p>
              <div className="flex gap-2 mt-2">
                {selectedProduct.sizes.map((size) => (
                  <button key={size} onClick={()=> setSelectedSize(size)} className={`px-4 py-2 rounded border ${selectedSize === size ? "bg-black text-white" : ""}`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-gray-700">Quantity:</p>
              <div className="flex items-center space-x-4 mt-2">
                <button onClick={()=> handleQuantityChange("minus")} className="px-2 py-1 bg-gray-200 rounded text-lg">
                  -
                </button>
                <span className="text-lg">{quantity}</span>
                <button onClick={()=> handleQuantityChange("plus")} className="px-2 py-1 bg-gray-200 rounded text-lg">
                  +
                </button>
              </div>
            </div>

            <button onClick={handleAddToCart} disabled={isButtonDisabled} className=
            {`bg-black text-white py-2 px-6 w-full rounded mb-4 ${isButtonDisabled ? "cursor-not-allowed opacity-50" : "hover:bg-gray-900"}`}>
              {isButtonDisabled ? "Adding to cart..." : "Add to cart"}
            </button>

            <div className="mt-10 text-gray-700">
              <h3 className="text-xl font-bold mb-4">Charcteristics:</h3>
              <table className="w-full text-left text-sm text-gray-600">
                <tbody>
                  <tr>
                    <td className="py-1">Brand</td>
                    <td className="py-1">{selectedProduct.brand}</td>
                    </tr>
                    <tr>
                    <td className="py-1">Material</td>
                    <td className="py-1">{selectedProduct.material}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>


        <div className="mt-20">
          <h2 className="text-2xl text-center font-medium mb-4">
            You may aslo like
          </h2>
          <ProductGrid products={similarProducts} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
