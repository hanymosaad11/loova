import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../21-CartContext/CartContext";
import { useNavigate } from "react-router-dom";
import MegaMenu from "./MegaMenu";
/* =========================
   MUI Components
========================= */
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

/* =========================
   MUI Icons
========================= */
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ExpandMore from "@mui/icons-material/ExpandMore";
import SearchIcon from "@mui/icons-material/Search";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import MenuIcon from "@mui/icons-material/Menu";

import "./Header.css";
import SearchModal from "./SearchModal";

const options = ["English", "Arabic"];

export default function Header() {
  const [showModal, setShowModal] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleClickListItem = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuItemClick = (event, index) => {
    setSelectedIndex(index);
    handleClose();
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSearch = (query) => {
    console.log("Searching for:", query);
  };

  return (
    <header className="header">
      {/* =========================
          Top Banner
      ========================== */}
      <div className="header-top-banner">
        <div className="header-scroll-text">
          <span>FLASH SALE UP TO 70%</span>
          <span>FLASH SALE UP TO 70%</span>
          <span>FLASH SALE UP TO 70%</span>
          <span>FLASH SALE UP TO 70%</span>
        </div>
      </div>

      {/* =========================
          Navbar
      ========================== */}
      <nav className="header-navbar">
        <div className="container header-navbar-inner">
          {/* ===== Menu Button (Mobile) ===== */}
          <button
            className="header-menu-btn"
            onClick={() => setShowModal(true)}
          >
            <IconButton style={{ color: "white" }}>
              <MenuIcon />
            </IconButton>
          </button>

          {/* ===== Logo ===== */}
          <div className="header-logo">
            <img src="/img/logo.svg" alt="Logo" />
          </div>

          {/* ===== Navigation Links ===== */}
          <ul className="header-nav-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li className="has-mega">
              <Link to="/categories">Categories</Link>
              {/* خلي الميجا منيو خارج حدود الكونتينر */}
              <div className="mega-menu-wrapper">
                <MegaMenu />
              </div>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <Link to="/blog">Blog</Link>
            </li>
          </ul>

          {/* ===== Right Side Navbar ===== */}
          <div className="header-navbar-left">
            {/* Language Switch */}
            <List
              component="nav"
              aria-label="Language switch"
              sx={{ p: 0, m: 0 }}
            >
              <ListItem
                id="lock-button"
                aria-haspopup="listbox"
                aria-controls="lock-menu"
                aria-expanded={open ? "true" : undefined}
                onClick={handleClickListItem}
                sx={{ "&:hover": { cursor: "pointer" }, px: 1 }}
              >
                <ListItemText
                  sx={{
                    ".MuiTypography-root": {
                      fontSize: "11px",
                      color: "#fff",
                      minWidth: "40px",
                    },
                  }}
                  secondary={options[selectedIndex]}
                />
                <ExpandMore sx={{ fontSize: "16px", color: "#fff" }} />
              </ListItem>
            </List>

            <Menu
              id="lock-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              MenuListProps={{
                "aria-labelledby": "lock-button",
                role: "listbox",
              }}
            >
              {options.map((option, index) => (
                <MenuItem
                  key={option}
                  selected={index === selectedIndex}
                  onClick={(event) => handleMenuItemClick(event, index)}
                  sx={{ fontSize: "11px", p: "3px 10px", minHeight: "10px" }}
                >
                  {option}
                </MenuItem>
              ))}
            </Menu>

            {/* Navbar Icons */}
            <IconButton
              className="header-nav-icon"
              component={Link}
              to="/profile"
            >
              <PersonOutlineIcon />
            </IconButton>

            <IconButton
              className="header-nav-icon"
              onClick={() => setShowSearch(true)}
            >
              <SearchIcon />
            </IconButton>

            <IconButton className="header-nav-icon">
              <AutorenewIcon />
            </IconButton>

            <IconButton className="header-nav-icon">
              <FavoriteBorderIcon />
            </IconButton>

            <IconButton className="header-nav-icon" component={Link} to="/cart">
              <Badge
                badgeContent={cartItems.length}
                color="error"
                overlap="circular"
                showZero
              >
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </div>
        </div>
      </nav>

      {/* =========================
          Search Modal
      ========================== */}
      <SearchModal
        open={showSearch}
        onClose={() => setShowSearch(false)}
        onSearch={handleSearch}
      />

      {/* =========================
          Mobile Menu Modal
      ========================== */}
      {showModal && (
        <div
          className="mobile-menu-overlay"
          onClick={() => setShowModal(false)}
        >
          <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowModal(false)}>
              ✕
            </button>

            <div className="header-logo">
              <img src="/img/logo.svg" alt="Logo" />
            </div>

            <ul className="header-nav-links mobile-nav-links">
              <li>
                <Link to="/" onClick={() => setShowModal(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/categories" onClick={() => setShowModal(false)}>
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/products" onClick={() => setShowModal(false)}>
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" onClick={() => setShowModal(false)}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={() => setShowModal(false)}>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/blog" onClick={() => setShowModal(false)}>
                  Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
