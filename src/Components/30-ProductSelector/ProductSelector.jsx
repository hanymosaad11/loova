import React, { useState } from "react";
import "./ProductSelector.css";

const ProductSelector = () => {
  const products = [
    {
      id: 1,
      colors: [
        { name: "red", code: "#b0302e", image: "/img/manD2.png" },
        { name: "black", code: "#000000", image: "/img/manD3.png" },
        { name: "yellow", code: "#f7a300", image: "/img/manD4.png" },
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
    },
    {
      id: 2,
      colors: [
        { name: "red", code: "#b0302e", image: "/img/manD2.png" },
        { name: "black", code: "#000000", image: "/img/manD3.png" },
        { name: "yellow", code: "#f7a300", image: "/img/manD1.png" },
      ],
      sizes: ["XS", "S", "M", "L", "XL"],
    },
  ];

  // الحالة الخاصة بكل منتج (لون + مقاس)
  const [selectedOptions, setSelectedOptions] = useState(
    products.map(() => ({
      colorIndex: 0,
      size: "XS",
    }))
  );

  const handleColorSelect = (productIndex, colorIndex) => {
    const newOptions = [...selectedOptions];
    newOptions[productIndex].colorIndex = colorIndex;
    setSelectedOptions(newOptions);
  };

  const handleSizeSelect = (productIndex, size) => {
    const newOptions = [...selectedOptions];
    newOptions[productIndex].size = size;
    setSelectedOptions(newOptions);
  };

  const handleAddToCart = () => {
    alert("Added to cart!");
  };

  return (
    <div className="product-selector">
      <h2 className="title">OVERSIZED SHIRT JACKET</h2>

      {products.map((product, productIndex) => {
        const { colorIndex, size } = selectedOptions[productIndex];
        const selectedColor = product.colors[colorIndex];

        return (
          <div key={product.id} className="product-item">
            {/* صورة المنتج */}
            <img
              src={selectedColor.image}
              alt="product"
              className="product-image"
            />

            {/* خيارات المنتج */}
            <div className="product-options">
              <div className="option-group">
                <p className="option-label">SELECT COLOR</p>
                <div className="color-options">
                  {product.colors.map((color, index) => (
                    <button
                      key={index}
                      className={`color-circle ${
                        colorIndex === index ? "active" : ""
                      }`}
                      style={{ backgroundColor: color.code }}
                      onClick={() => handleColorSelect(productIndex, index)}
                    ></button>
                  ))}
                </div>
              </div>

              <div className="option-group">
                <p className="option-label">CHOOSE SIZE</p>
                <div className="size-options">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      className={`size-btn ${size === s ? "active" : ""}`}
                      onClick={() => handleSizeSelect(productIndex, s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <button className="add-to-cart-btn" onClick={handleAddToCart}>
        ADD TO CART
      </button>
    </div>
  );
};

export default ProductSelector;
