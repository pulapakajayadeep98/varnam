// 1. Imports
import { useRef, useState, useEffect } from "react";
import "./App.css";
import { menuData } from "./menuData";

// 2. Loader Component
function Loader({ fadeOut }) {
  return (
    <div className={`loader-container ${fadeOut ? "fade-out" : ""}`}>
      <img
        src="https://i.ibb.co/wFyV98Qj/495850489-17899056420192050-3587570085308188663-n.jpg"
        alt="Logo"
        className="loader-logo spinning"
      />
    </div>
  );
}

// 3. MenuItem Component
function MenuItem({ img, name, desc, price, isVisible }) {
  return (
    <div className={`menu-item ${isVisible ? "visible" : ""}`}>
      <img src={img} alt={name} className="menu-img" />
      <div className="menu-info">
        <h3>{name}</h3>
        <p>{desc}</p>
      </div>
      <div className="menu-price">
        <span>{price}</span>
      </div>
    </div>
  );
}

// 4. MenuApp Component
function MenuApp() {
  const refs = {
    sandwiches: useRef(null),
    croissants: useRef(null),
    pizza: useRef(null),
    pasta: useRef(null),
    hotBrews: useRef(null),
    shakes: useRef(null),
    allDayFavorites: useRef(null),
    indianMeals: useRef(null),
    biryani: useRef(null),
    coldBrews: useRef(null),
    coolers: useRef(null),
    desserts: useRef(null),
  };

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const categoryIcons = {
    sandwiches:
      "https://i.ibb.co/G4NQq7ZB/ai-generated-sandwich-with-ham-cheese-tomatoes-and-lettuce-isolated-on-transparent-background-png.png",
    croissants:
      "https://i.ibb.co/mCmTcRCv/960px-Croissant-Petr-Kratochvil.jpg",
    pizza: "https://i.ibb.co/C5mcdC3b/image-358.png",
    pasta:
      "https://i.ibb.co/zh0J3LCK/pngtree-penne-arrabiata-olive-cooking-holiday-png-image-11852826.png",
    hotBrews:
      "https://i.ibb.co/5hBQGVvF/pngtree-cappuccino-png-image-2455904.jpg",
    shakes:
      "https://i.ibb.co/WWbvXy94/delicious-milkshakes-in-three-flavors-with-fresh-berries-free-png.png",
    allDayFavorites:
      "https://i.ibb.co/TM2XrpBV/crispy-fried-chicken-drumsticks-plate-191095-85595.jpg",
    indianMeals:
      "https://i.ibb.co/99BfTs8H/chithirai-kani-traditional-plate-featuring-a-variety-of-dishes-served-on-a-banana-leaf-with-rice-and.png",
    biryani:
      "https://i.ibb.co/pBT9zRgj/c-HJpdm-F0-ZS9sci9pb-WFn-ZXMvd2-Vic2l0-ZS8y-MDI0-LTEw-L3-Jhd3-Bpe-GVsb2-Zma-WNl-NF90b3-Bfdmlld19v-Zl.jpg",
    coldBrews:
      "https://i.ibb.co/yBBz5rvT/cold-brew-coffee-fresh-milk-600nw-2468727341.jpg",
    coolers:
      "https://i.ibb.co/fdSsf7Bc/pngtree-citrus-cooler-with-lemon-slices-and-mint-garnish-png-image-20187873.png",
    desserts:
      "https://i.ibb.co/Y7T8jsyV/ai-generated-chocolate-mousse-dessert-on-transparent-background-free-png.png",
  };

  const [visibleItems, setVisibleItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // <-- Added search term state

  useEffect(() => {
    const timeouts = [];
    Object.keys(menuData).forEach((category) => {
      menuData[category].forEach((_, index) => {
        const delay =
          (index + Object.keys(menuData).indexOf(category) * 10) * 100;
        const key = `${category}-${index}`;
        timeouts.push(
          setTimeout(() => {
            setVisibleItems((prev) => [...prev, key]);
          }, delay)
        );
      });
    });

    return () => timeouts.forEach(clearTimeout);
  }, []);

  // Helper function to check if item matches the search term
  const matchesSearch = (item) => {
    const lowerTerm = searchTerm.toLowerCase();
    return (
      item.name.toLowerCase().includes(lowerTerm) ||
      item.desc.toLowerCase().includes(lowerTerm)
    );
  };

  return (
    <div className="menu-app">
      {/* Header */}
      <div className="header">
        <img
          src="https://images.unsplash.com/photo-1528605248644-14dd04022da1"
          alt="Restaurant"
          className="restaurant-img"
        />
        <div className="restaurant-title-logo">
          <img
            src="https://i.ibb.co/wFyV98Qj/495850489-17899056420192050-3587570085308188663-n.jpg"
            alt="Logo"
            className="logo"
          />
          <h1 className="restaurant-name">Varnam Art Cafe</h1>
        </div>
        <p className="opening-hours">
          Opening Hours: <span>09:00 AM - 11:00 PM</span>
        </p>
      </div>

      {/* Search Bar */}
      <div className="search-bar-container" style={{ margin: "20px" }}>
        <input
          type="text"
          placeholder="Search menu items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        style={{
  padding: "8px 35px 8px 10px",
  width: "100%",
  fontSize: "16px",
  borderRadius: "25px",  // rounded edges
  border: "1px solid #ccc",
  outline: "none",
  boxSizing: "border-box"
}}

        />
      </div>

      {/* Categories */}
      <div className="categories-wrapper">
        <div className="categories-icon-bar">
          {Object.keys(refs).map((key) => (
            <div
              className="category-item"
              key={key}
              onClick={() => scrollToSection(refs[key])}
            >
              <img src={categoryIcons[key]} alt={key} />
              <span>{key.replace(/([A-Z])/g, " $1")}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Sections */}
      {Object.keys(menuData).map((category) => {
        // Filter items by search term
        const filteredItems = menuData[category].filter(matchesSearch);

        if (filteredItems.length === 0) return null; // Hide category if no match

        return (
          <div key={category}>
            <h2 ref={refs[category]} className="section-title">
              {category.replace(/([A-Z])/g, " $1")}
            </h2>
            {filteredItems.map((item, index) => {
              // Find original index for visibility
              const originalIndex = menuData[category].indexOf(item);
              return (
                <MenuItem
                  key={item.name}
                  img={item.img}
                  name={item.name}
                  desc={item.desc}
                  price={item.price}
                  isVisible={visibleItems.includes(`${category}-${originalIndex}`)}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

// 5. App Component
function App() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 1800); // start fade before unmount

    const fullTimer = setTimeout(() => {
      setLoading(false);
    }, 2200); // unmount after fade

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(fullTimer);
    };
  }, []);

  if (loading) return <Loader fadeOut={fadeOut} />;

  return <MenuApp />;
}

export default App;
