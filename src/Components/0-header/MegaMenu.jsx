import React from "react";
import "./MegaMenu.css";

const MegaMenu = () => {
  const menuData = {
    men: {
      title: "Men",
      categories: [
        {
          name: "T-SHIRTS",
          items: ["T-SHIRTS", "T-SHIRTS", "T-SHIRTS"],
        },
        {
          name: "FASHION TRENDS",
          items: ["FASHION TRENDS", "FASHION TRENDS"],
        },
      ],
    },
    women: {
      title: "Women",
      categories: [
        {
          name: "T-SHIRTS",
          items: ["T-SHIRTS", "T-SHIRTS", "T-SHIRTS"],
        },
        {
          name: "FASHION TRENDS",
          items: ["FASHION TRENDS", "FASHION TRENDS"],
        },
      ],
    },
  };

  const promoData = {
    title: "FLASH SALE",
    discount: "UP TO 70%",
    buttonText: "SHOP NOW",
    image:
      "/img/megaman.jpg",
  };

  return (
    <div className="mega-menu">
      <div className="mega-menu-container">
        {/* Left Side - Categories */}
        <div className="mega-menu-categories">
          {/* Men Section */}
          <div className="category-section">
            <h3 className="category-title">{menuData.men.title}</h3>
            <div className="category-lists">
              {menuData.men.categories.map((category, idx) => (
                <div key={idx} className="category-list">
                  {category.items.map((item, itemIdx) => (
                    <a key={itemIdx} href="#" className="category-item">
                      {item}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Women Section */}
          <div className="category-section">
            <h3 className="category-title">{menuData.women.title}</h3>
            <div className="category-lists">
              {menuData.women.categories.map((category, idx) => (
                <div key={idx} className="category-list">
                  {category.items.map((item, itemIdx) => (
                    <a key={itemIdx} href="#" className="category-item">
                      {item}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Promo Banner */}
        <div className="mega-menu-promo">
          <div className="promo-content">
            <div className="promo-overlay"></div>
            <img
              src={promoData.image}
              alt="Flash Sale"
              className="promo-image"
            />
            <div className="promo-text">
              <h2 className="promo-title">{promoData.title}</h2>
              <p className="promo-discount">{promoData.discount}</p>
              <button className="promo-button">{promoData.buttonText}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;
