import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [favoritesCount, setFavoritesCount] = useState(0);
  const navigate = useNavigate();

  // Function to check login status
  const checkLoginStatus = () => {
    const loggedInStatus = localStorage.getItem('isLoggedIn');
    setIsLoggedIn(loggedInStatus === 'true');
  };

  // Function to get favorites count
  const getFavoritesCount = () => {
    const savedFavorites = localStorage.getItem('recipeFavorites');
    const favorites = savedFavorites ? JSON.parse(savedFavorites) : [];
    setFavoritesCount(favorites.length);
  };

  // Check if user is logged in and get favorites count on component mount
  useEffect(() => {
    checkLoginStatus();
    getFavoritesCount();
    
    // Add event listener for auth changes
    const handleAuthChange = () => {
      checkLoginStatus();
    };
    
    // Add event listener for favorites changes
    const handleFavoritesChange = () => {
      getFavoritesCount();
    };
    
    window.addEventListener('authChange', handleAuthChange);
    window.addEventListener('favoritesChange', handleFavoritesChange);
    
    // Clean up event listeners on unmount
    return () => {
      window.removeEventListener('authChange', handleAuthChange);
      window.removeEventListener('favoritesChange', handleFavoritesChange);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/recipes?search=${query}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    setIsLoggedIn(false);
    // Dispatch a custom event to notify other components of the logout
    window.dispatchEvent(new Event('authChange'));
    navigate('/');
  };

  return (
    <header className="navbar" style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "10px 20px",
      backgroundColor: "#ff703cd3",
      color: "white",
      flexWrap: "wrap"
    }}>
      {/* Brand / App Name with Logo */}
      <div className="logo">
        <Link to="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "inherit" }}>
          <img 
            src="public/RecipeLogo.webp"     
            alt="RecipeShare" 
            style={{ height: "50px", verticalAlign: "middle" }}
          />
          <span style={{ marginLeft: "8px", fontWeight: "bold", color: "#fff" }}>
            RecipeShare
          </span>
        </Link>
      </div>
    
      {/* Updated Search Bar */}
      <div className="search-container">
        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-box">
            <input
              type="text"
              placeholder="Search Recipes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e53935" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </button>
          </div>
        </form>
      </div>
    
      {/* Navigation Links */}
      <nav className="nav-links" style={{
        display: "flex",
        alignItems: "center",
        gap: "20px"
      }}>
        <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: "500" }}>Home</Link>
        <Link to="/about" style={{ color: "white", textDecoration: "none", fontWeight: "500" }}>About</Link>
        <Link to="/recipes" style={{ color: "white", textDecoration: "none", fontWeight: "500" }}>Recipes</Link>
        
        {/* Favorites Link with Count Badge */}
        <Link 
          to="/favorites" 
          style={{ 
            color: "white", 
            textDecoration: "none", 
            fontWeight: "500",
            position: "relative",
            display: "flex",
            alignItems: "center"
          }}
        >
          Favorites
          {favoritesCount > 0 && (
            <span 
              style={{
                backgroundColor: "#fff",
                color: "#FF6F3C",
                borderRadius: "50%",
                width: "20px",
                height: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                fontWeight: "bold",
                marginLeft: "5px"
              }}
            >
              {favoritesCount}
            </span>
          )}
        </Link>
        
        <Link to="/feedback" style={{ color: "white", textDecoration: "none", fontWeight: "500" }}>Feedback</Link>
        {isLoggedIn ? (
          <button 
            onClick={handleLogout}
            style={{
              backgroundColor: "#fff",
              color: "#FF6F3C",
              border: "none",
              borderRadius: "20px",
              padding: "8px 16px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#f5f5f5";
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "#fff";
              e.target.style.transform = "scale(1)";
            }}
          >
            Logout
          </button>
        ) : (
          <Link 
            to="/login" 
            style={{
              backgroundColor: "#fff",
              color: "#FF6F3C",
              textDecoration: "none",
              borderRadius: "20px",
              padding: "8px 16px",
              fontWeight: "bold",
              display: "inline-block",
              transition: "all 0.3s ease",
              boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "#f5f5f5";
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "#fff";
              e.target.style.transform = "scale(1)";
            }}
          >
            Login
          </Link>
        )}
      </nav>
      
      {/* Styles for the search bar only */}
      <style jsx>{`
        .search-container {
          flex: 1;
          max-width: 500px;
          margin: 0 20px;
        }
        
        .search-form {
          width: 100%;
        }
        
        .search-box {
          position: relative;
          display: flex;
          align-items: center;
          background-color: #fff;
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
        }
        
        .search-input {
          width: 100%;
          padding: 10px 15px;
          border: none;
          outline: none;
          font-size: 16px;
          color: #333;
        }
        
        .search-input::placeholder {
          color: #999;
        }
        
        .search-button {
          position: absolute;
          right: 0;
          background: transparent;
          border: none;
          padding: 10px 15px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .search-button:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }
        
        @media (max-width: 768px) {
          .search-container {
            order: 3;
            width: 100%;
            margin: 15px 0 0;
            max-width: none;
          }
          
          .navbar {
            flex-wrap: wrap;
          }
          
          .nav-links {
            order: 2;
            width: 100%;
            justify-content: center;
            margin-top: 15px;
          }
        }
      `}</style>
    </header>
  );
}