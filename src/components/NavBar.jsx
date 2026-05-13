import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../axios";

const Navbar = ({ onSelectCategory }) => {
    const [theme, setTheme] = useState(
        localStorage.getItem("theme") || "light"
    );

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    // 🔍 Search
    const [input, setInput] = useState("");
    const [results, setResults] = useState([]);
    const [showResults, setShowResults] = useState(false);

    const categories = [
        "Laptop",
        "Mobile",
        "Headphone",
        "Electronics",
        "Toys",
        "Fashion",
    ];

    // 🌙 Theme toggle
    const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark";
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
    };

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
    }, [theme]);

    // 🔍 Search API
    const handleSearch = async (value) => {
        console.log(value);
        setInput(value);

        if (value.length > 0) {
            setShowResults(true);
            try {
                const res = await API.get(`/products/search?keyword=${value}`);
                console.log(res.data);
                setResults(res.data);
            } catch (err) {
                console.error(err);
            }
        } else {
            setShowResults(false);
            setResults([]);
        }
    };

    return (
        <header className="fixed top-0 w-full z-50 shadow">

            {/* 🔥 Gradient Top Bar */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white text-sm py-1 text-center">
                🚀 Welcome to Gopal Cart
            </div>

            {/* Main Navbar */}
            <nav className="bg-white dark:bg-gray-900 px-4">
                <div className="max-w-7xl mx-auto flex justify-between items-center h-16">

                    {/* Logo */}
                    <Link to="/" className="text-xl font-bold text-blue-600">
                        GopalCart
                    </Link>

                    {/* Desktop */}
                    <div className="hidden md:flex items-center gap-6">

                        <Link className="nav-link" to="/">Home</Link>
                        <Link className="nav-link" to="/add-product">Add Product</Link>

                        {/* Categories */}
                        <div className="relative">
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className="nav-link"
                            >
                                Categories ▼
                            </button>

                            {dropdownOpen && (
                                <div className="absolute top-10 w-40 bg-white dark:bg-gray-800 shadow rounded">
                                    {categories.map((cat) => (
                                        <p
                                            key={cat}
                                            onClick={() => {
                                                onSelectCategory(cat);
                                                setDropdownOpen(false);
                                            }}
                                            className="px-4 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
                                        >
                                            {cat}
                                        </p>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* 🔍 Search */}
                        <div className="relative">
                            <input
                                value={input}
                                onChange={(e) => handleSearch(e.target.value)}
                                placeholder="Search products..."
                                className="px-3 py-1 rounded border dark:bg-gray-800 dark:text-white"
                            />

                            {showResults && (
                                <div className="absolute top-10 w-64 bg-white dark:bg-gray-800 shadow rounded max-h-60 overflow-auto">
                                    {results.length > 0 ? (
                                        results.map((item) => (
                                            <Link
                                                key={item.id}
                                                to={`/product/${item.id}`}
                                                className="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                                            >
                                                {item.name}
                                            </Link>
                                        ))
                                    ) : (
                                        <p className="p-2 text-sm text-gray-500">
                                            No results found
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Cart */}
                        <Link to="/cart" className="nav-link">
                            🛒 Cart
                        </Link>

                        {/* Theme */}
                        <button
                            onClick={toggleTheme}
                            className="px-2 py-1 border rounded"
                        >
                            {theme === "dark" ? "🌙" : "☀️"}
                        </button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-xl"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        ☰
                    </button>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="md:hidden py-4 space-y-3">

                        <Link to="/" className="block">Home</Link>
                        <Link to="/add-product" className="block">Add Product</Link>

                        {categories.map((cat) => (
                            <p
                                key={cat}
                                onClick={() => onSelectCategory(cat)}
                                className="cursor-pointer"
                            >
                                {cat}
                            </p>
                        ))}

                        <input
                            placeholder="Search..."
                            className="w-full px-3 py-1 border rounded"
                            onChange={(e) => handleSearch(e.target.value)}
                        />

                        <Link to="/cart">Cart</Link>

                        <button onClick={toggleTheme}>
                            Toggle Theme
                        </button>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Navbar;