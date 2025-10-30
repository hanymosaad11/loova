import React, { useState } from "react";
import "./SizeRecommendation.css";
import { IoChevronDownOutline, IoCloseOutline } from "react-icons/io5";
import { TbRulerMeasure, TbShirt } from "react-icons/tb";
import { LuWeight } from "react-icons/lu";
import { PiUser } from "react-icons/pi";
import { BsBodyText } from "react-icons/bs";

const SizeRecommendation = () => {
  const [formData, setFormData] = useState({
    height: "",
    weight: "",
    age: "",
    abdomen: "",
    chest: "",
  });

  const [openDropdown, setOpenDropdown] = useState("");

  const heightOptions = [
    "150",
    "155",
    "160",
    "165",
    "170",
    "175",
    "180",
    "185",
    "190",
  ];
  const weightOptions = ["50", "55", "60", "65", "70", "75", "80", "85", "90"];
  const ageOptions = ["18", "20", "25", "30", "35", "40", "45", "50"];
  const abdomenOptions = ["Slim", "Average", "Curvy"];
  const chestOptions = ["Small", "Medium", "Large"];

  const handleSelect = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setOpenDropdown("");
  };

  return (
    <div className="sr-container">
      {/* Close Button */}
      <button className="sr-close">
        <IoCloseOutline />
      </button>

      {/* Title */}
      <h2 className="sr-title">Size Recommendation</h2>

      {/* Form */}
      <div className="sr-form">
        {/* Height */}
        <div className="sr-field">
          <label>Height</label>
          <div
            className={`sr-input-wrapper ${
              openDropdown === "height" ? "active" : ""
            }`}
            onClick={() =>
              setOpenDropdown(openDropdown === "height" ? "" : "height")
            }
          >
            <TbRulerMeasure className="sr-icon-left" />
            <span className={`sr-value ${formData.height ? "filled" : ""}`}>
              {formData.height || "Insert text here"}
            </span>
            <span className="sr-unit">cm</span>
            <IoChevronDownOutline
              className={`sr-arrow ${openDropdown === "height" ? "open" : ""}`}
            />
          </div>
          {openDropdown === "height" && (
            <div className="sr-dropdown">
              {heightOptions.map((h) => (
                <div
                  key={h}
                  className={`sr-option ${
                    formData.height === h ? "selected" : ""
                  }`}
                  onClick={() => handleSelect("height", h)}
                >
                  {h} cm
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Weight */}
        <div className="sr-field">
          <label>Weight</label>
          <div
            className={`sr-input-wrapper ${
              openDropdown === "weight" ? "active" : ""
            }`}
            onClick={() =>
              setOpenDropdown(openDropdown === "weight" ? "" : "weight")
            }
          >
            <LuWeight className="sr-icon-left" />
            <span className={`sr-value ${formData.weight ? "filled" : ""}`}>
              {formData.weight || "Insert text here"}
            </span>
            <span className="sr-unit">kg</span>
            <IoChevronDownOutline
              className={`sr-arrow ${openDropdown === "weight" ? "open" : ""}`}
            />
          </div>
          {openDropdown === "weight" && (
            <div className="sr-dropdown">
              {weightOptions.map((w) => (
                <div
                  key={w}
                  className={`sr-option ${
                    formData.weight === w ? "selected" : ""
                  }`}
                  onClick={() => handleSelect("weight", w)}
                >
                  {w} kg
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Age */}
        <div className="sr-field">
          <label>Age</label>
          <div
            className={`sr-input-wrapper ${
              openDropdown === "age" ? "active" : ""
            }`}
            onClick={() => setOpenDropdown(openDropdown === "age" ? "" : "age")}
          >
            <PiUser className="sr-icon-left" />
            <span className={`sr-value ${formData.age ? "filled" : ""}`}>
              {formData.age || "Insert text here"}
            </span>
            <IoChevronDownOutline
              className={`sr-arrow ${openDropdown === "age" ? "open" : ""}`}
            />
          </div>
          {openDropdown === "age" && (
            <div className="sr-dropdown">
              {ageOptions.map((a) => (
                <div
                  key={a}
                  className={`sr-option ${
                    formData.age === a ? "selected" : ""
                  }`}
                  onClick={() => handleSelect("age", a)}
                >
                  {a}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Abdomen */}
        <div className="sr-field">
          <label>Abdomen</label>
          <div
            className={`sr-input-wrapper ${
              openDropdown === "abdomen" ? "active" : ""
            }`}
            onClick={() =>
              setOpenDropdown(openDropdown === "abdomen" ? "" : "abdomen")
            }
          >
            <BsBodyText className="sr-icon-left" />
            <span className={`sr-value ${formData.abdomen ? "filled" : ""}`}>
              {formData.abdomen || "Insert text here"}
            </span>
            <IoChevronDownOutline
              className={`sr-arrow ${openDropdown === "abdomen" ? "open" : ""}`}
            />
          </div>
          {openDropdown === "abdomen" && (
            <div className="sr-dropdown">
              {abdomenOptions.map((a) => (
                <div
                  key={a}
                  className={`sr-option ${
                    formData.abdomen === a ? "selected" : ""
                  }`}
                  onClick={() => handleSelect("abdomen", a)}
                >
                  {a}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Chest */}
        <div className="sr-field">
          <label>Chest</label>
          <div
            className={`sr-input-wrapper ${
              openDropdown === "chest" ? "active" : ""
            }`}
            onClick={() =>
              setOpenDropdown(openDropdown === "chest" ? "" : "chest")
            }
          >
            <TbShirt className="sr-icon-left" />
            <span className={`sr-value ${formData.chest ? "filled" : ""}`}>
              {formData.chest || "Insert text here"}
            </span>
            <IoChevronDownOutline
              className={`sr-arrow ${openDropdown === "chest" ? "open" : ""}`}
            />
          </div>
          {openDropdown === "chest" && (
            <div className="sr-dropdown">
              {chestOptions.map((c) => (
                <div
                  key={c}
                  className={`sr-option ${
                    formData.chest === c ? "selected" : ""
                  }`}
                  onClick={() => handleSelect("chest", c)}
                >
                  {c}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Continue Button */}
        <button className="sr-btn">CONTINUE</button>
      </div>
    </div>
  );
};

export default SizeRecommendation;
