import React, { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const NewArrivals = () => {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const NewArrivals = [
    {
      _id: "1",
      name: "stylish jacket",
      images: [
        {
          url: "https://tse3.mm.bing.net/th/id/OIP.XdTqfM8YFJ-ai6N13dbS2gHaJ3?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
          altText: "stylish Jacket",
        },
      ],
    },
    {
      _id: "2",
      name: "stylish jacket",
      images: [
        {
          url: "https://www.personsoul.com/cdn/shop/files/0912person_1452.webp?v=1767763741&width=1946",
          altText: "stylish Jacket",
        },
      ],
    },
    {
      _id: "3",
      name: "stylish jacket",
      images: [
        {
          url: "https://www.personsoul.com/cdn/shop/files/e3cd7bf308e03718310c978bf314066.webp?v=1737116356&width=1280",
          altText: "stylish Jacket",
        },
      ],
    },
    {
      _id: "4",
      name: "stylish jacket",
      images: [
        {
          url: "https://media-photos.depop.com/b1/383556734/5304846201_dc6334eed7734c7885f315442d0bf12c/P0.jpg",
          altText: "stylish Jacket",
        },
      ],
    },
    {
      _id: "5",
      name: "stylish jacket",
      images: [
        {
          url: "https://tse2.mm.bing.net/th/id/OIP.dl5XNzs2HIbiw3Ml8rOdUAHaJ4?r=0&pid=ImgDet&w=474&h=632&rs=1&o=7&rm=3",
          altText: "stylish Jacket",
        },
      ],
    },
    {
      _id: "6",
      name: "stylish jacket",
      images: [
        {
          url: "https://static.mercdn.net/item/detail/orig/photos/m29798431921_1.jpg?1733033905",
          altText: "stylish Jacket",
        },
      ],
    },
    {
      _id: "7",
      name: "stylish jacket",
      images: [
        {
          url: "https://static.mercdn.net/item/detail/orig/photos/m86232444074_1.jpg?1736736119",
          altText: "stylish Jacket",
        },
      ],
    },
    {
      _id: "8",
      name: "stylish jacket",
      images: [
        {
          url: "https://i.pinimg.com/736x/1c/82/c1/1c82c10c8258a722d4a1f743a32df5c3.jpg",
          altText: "stylish Jacket",
        },
      ],
    },
  ];
  const scroll = (direction) => {
    const scrollAmount = direction === "left" ? -300 : 300;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft)
    setScrollLeft(scrollRef.current.scrollLeft)
  }
  const handleMouseMove = (e) => {
    if(!isDragging) return;
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = x - startX
    scrollRef.current.scrollLeft = scrollLeft - walk
  }
  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  }

  //update scroll buttons
  const updateScrollButtons = () => {
    const container = scrollRef.current;

    if (container) {
      const leftScroll = container.scrollLeft;

      setCanScrollLeft(leftScroll > 0);

      setCanScrollRight(
        leftScroll + container.clientWidth < container.scrollWidth,
      );
    }
  };

  useEffect(() => {
    const container = scrollRef.current;

    if (container) {
      container.addEventListener("scroll", updateScrollButtons);

      updateScrollButtons();

      return () => {
        container.removeEventListener("scroll", updateScrollButtons);
      };
    }
  }, []);
  return (
    <section className="py-16 px-4 lg:px-0">
        <div className="container mx-auto text-center mb-10 relative">
      <h2 className="text-3xl font-bold mb-4">Explore New Arrivals</h2>
      <p className="text-lg text-gray-600 mb-8">
        Discover the latest styles straight off the runway, freshly added to
        keep your wardrobe on the cutting edge of fashion.
      </p>

      {/* Scroll Buttons */}
      <div className="flex justify-end gap-2 mb-4">
        <button
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className={`p-2 rounded border ${canScrollLeft ? "bg-white text-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
        >
          <FiChevronLeft className="text-2xl" />
        </button>

        <button
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className={`p-2 rounded border ${canScrollRight ? "bg-white text-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
        >
          <FiChevronRight className="text-2xl" />
        </button>
      </div>
      {/* Scrollable content */}
      <div
        ref={scrollRef}
        className={`container mx-auto overflow-x-scroll flex space-x-6 relative ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
      >
        {NewArrivals.map((product) => (
          <div
            key={product._id}
            className="min-w-full sm:min-w-[50%] lg:min-w-[30%] relative"
          >
            <img
            draggable="false"
              src={product.images[0]?.url}
              alt={product.images[0]?.altText}
              className="w-full h-125 object-cover rounded-lg"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-md text-white p-4 rounded-b-lg">
              <Link to={`/product/${product._id}`} className="block">
                <h4 className="font-medium">{product.name}</h4>
                <p className="mt-1">${product.price}</p>
              </Link>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default NewArrivals;
