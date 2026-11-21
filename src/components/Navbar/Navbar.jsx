
import React, { useState, useEffect } from "react";
import "./Navbar.css";

import {
    Menu,
    CreditCard,
    X,
    ChevronDown,
    Heart
} from "lucide-react";

import {
    Link,
    useNavigate,
    useLocation
} from "react-router-dom";

import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';

function Navbar() {
    const navigate = useNavigate();

    const [loggedInUser, setLoggedInUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("user")) || null;
        } catch {
            return null;
        }
    });
    const [profileOpen, setProfileOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [commercialOpen, setCommercialOpen] = useState(false);
    const [contactOpen, setContactOpen] = useState(false);

    const [myListingOpen, setMyListingOpen] = useState(false);

    const [showPlanDropdown, setShowPlanDropdown] = useState(false);
    
    const location = useLocation();

    const showFavoriteIcon = location.pathname !== "/";

    const [favoriteCount, setFavoriteCount] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites") || "[]").length;
});

useEffect(() => {
    const updateFavorites = () => {
        const saved = JSON.parse(
            localStorage.getItem("favorites") || "[]"
        );

                setFavoriteCount(saved.length);
            };

            window.addEventListener("favorites-updated", updateFavorites);

            return () => {
                window.removeEventListener("favorites-updated", updateFavorites);
            };
        }, []);

    useEffect(() => {
        function updateUser() {
            try {
                setLoggedInUser(JSON.parse(localStorage.getItem("user")) || null);
            } catch {
                setLoggedInUser(null);
            }
        }

        window.addEventListener("auth-change", updateUser);
        window.addEventListener("storage", updateUser);

        return () => {
            window.removeEventListener("auth-change", updateUser);
            window.removeEventListener("storage", updateUser);
        };
    }, []);

    function handleSignOut() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setLoggedInUser(null);
        setProfileOpen(false);
        navigate("/");
    }

    const [showCommercialPlanDropdown, setShowCommercialPlanDropdown] = useState(false);
    const [showDashboardDropdown, setShowDashboardDropdown] = useState(false);


    return (
        <nav className="navbar">

            {/* Logo */}
            <Link to="/" className="logo">
                <div className="logo-icon"><img src="https://assets.nobroker.in/static/img/logos/nb_logo_new_trans.svg">
                </img></div>
                {/* <span>
                    NO<span>BROKER</span>
                </span> */}
            </Link>

            {/* Right side */}
            <div className="nav-right">




                {/* Pay Tuition Fee */}
                <Link to="/pay-tuition-fee" className="tuition-btn" target="_blank">
                    <CreditCard size={16} />
                    <span className="divider"></span>
                    <span>Pay Tuition Fee</span>
                </Link>

                <Link to="/post-property" className="post-btn">
                   For Property Owners
                </Link>



                {loggedInUser ? (
                    <div className="profile-area">
                       

                        <div className="profile-container">
                            <button
                                type="button"
                                id="profile-icon"
                                className="profile-trigger"
                                onClick={() => setProfileOpen((open) => !open)}
                                aria-expanded={profileOpen}
                            >
                                <img
                                    src="https://assets.nobroker.in/nb-new/public/MaterialIcons/accountCircle.svg"
                                    alt="Profile"
                                    className="profile-avatar"
                                />
                                <span className="profile-name">
                                    {loggedInUser.name || "User"}
                                </span>
                                <ChevronDown
                                    size={13}
                                    className={profileOpen ? "profile-chevron open" : "profile-chevron"}
                                />
                            </button>

                            {profileOpen && (
                                <div id="profile-menu-dropdown" className="profile-dropdown">
                                    <Link to="/profile" onClick={() => setProfileOpen(false)}>
                                        Profile
                                    </Link>
                                    <button type="button" onClick={() => setProfileOpen(false)}>
                                        My Chats
                                    </button>
                                    <div className="profile-plan-dropdown">
                                        <button
                                            type="button"
                                            onClick={() => setShowPlanDropdown((prev) => !prev)}
                                        >
                                            My Plans
                                            <span>{showPlanDropdown ? "▲" : "▼"}</span>
                                        </button>

                                        {showPlanDropdown && (
                                            <div className="plan-dropdown-menu">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setShowPlanDropdown(false);
                                                        navigate("/tenant-plans");
                                                    }}
                                                >
                                                    For Tenants
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setShowPlanDropdown(false);
                                                        navigate("/buyer-plans");
                                                    }}
                                                >
                                                    For Buyers
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setShowPlanDropdown(false);
                                                        navigate("/owner-plans");
                                                    }}
                                                >
                                                    For Owners
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setShowPlanDropdown(false);
                                                        navigate("/seller-plans");
                                                    }}
                                                >
                                                    For Sellers
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    <div className="profile-plan-dropdown">
                                        <button
                                            type="button"
                                            onClick={() => setShowCommercialPlanDropdown((prev) => !prev)}

                                        >
                                            My Commercial Plan
                                            <span>{showCommercialPlanDropdown ? "▲" : "▼"}</span>
                                        </button>

                                        {showCommercialPlanDropdown && (
                                            <div className="plan-dropdown-menu">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setShowCommercialPlanDropdown(false);
                                                        navigate("/commercial-tenant-plans");
                                                    }}
                                                >
                                                    For Tenants
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setShowCommercialPlanDropdown(false);
                                                        navigate("/owner-plans");
                                                    }}
                                                >
                                                    For Owners
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setShowCommercialPlanDropdown(false);
                                                        navigate("/buyer-plans");
                                                    }}
                                                >
                                                    For Buyers
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setShowCommercialPlanDropdown(false);
                                                        navigate("/seller-plans");
                                                    }}
                                                >
                                                    For Sellers
                                                </button>
                                            </div>
                                        )}
                                    </div>
                     <div className="profile-plan-dropdown">
                                        <button
                                            type="button"
                                            onClick={() => setShowDashboardDropdown((prev) => !prev)}
                                        >
                                            My Dashboard
                                            <span>{showDashboardDropdown ? "▲" : "▼"}</span>
                                        </button>

                                        {showDashboardDropdown && (
                                            <div className="plan-dropdown-menu">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setShowDashboardDropdown(false);
                                                        navigate("/timeline");
                                                    }}
                                                >
                                                    Timeline
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setShowDashboardDropdown(false);
                                                        navigate("/shortlist");
                                                    }}
                                                >
                                                    Shortlist
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setShowDashboardDropdown(false);
                                                        navigate("/property-visits");
                                                    }}
                                                >
                                                    Property Visits
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    <div className="my-listing-dropdown">
                                        <button
                                            type="button"
                                            onClick={() => setMyListingOpen(!myListingOpen)}
                                        >
                                            My Listing
                                            <span>{myListingOpen ?  "▲" : "▼"}</span>
                                        </button>

                                        {myListingOpen && (
                                            <div className="my-listing-submenu">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setMyListingOpen(false);
                                                        navigate("/post-property");
                                                    }}
                                                >
                                                    My Properties
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setProfileOpen(false);
                                                        setMyListingOpen(false);
                                                        navigate("/interested-properties");
                                                    }}
                                                >
                                                    Interested in Your Properties
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    <Link to="/rental-agreement" className="rental-agreement-link"  onClick={() => setProfileOpen(false)}>
                                        My Rental Agreements
                                    </Link>
                                    <button type="button" onClick={handleSignOut}>
                                        Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <>
                        <Link to="/login" className="divider">Sign up</Link>
                        <span className="divide"></span>
                        <Link to="/login">Log in</Link>
                    </>
                )}

                <span className="divide"></span>

                                {showFavoriteIcon && (
                    <Link to="/shortlist" className="navbar-favorite">
                        <Heart size={15} />

                    </Link>
                )}

               

                {/* Menu button */}
                <button
                    className="menu-btn"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X size={18} /> : <Menu size={18} />}
                    <span>Menu</span>
                </button>

            </div>

           
        {/* Menu panel */}
        {menuOpen && (
            <>
        <div
            className="menu-backdrop"
            onClick={() => setMenuOpen(false)}
        ></div>

        <div className="menu-dropdown">
            <div className="menu-items">

                <Link to="/post-property" onClick={() => setMenuOpen(false)}>
                    Post Your Property
                </Link>

                <Link to="/rental-agreement" onClick={() => setMenuOpen(false)}>
                    Rental Agreement
                </Link>

                <Link to="/painting-cleaning" onClick={() => setMenuOpen(false)}>
                    Painting &amp; Cleaning
                </Link>

                <Link to="/packers-and-movers" onClick={() => setMenuOpen(false)}>
                    Packers and Movers
                </Link>

                <Link to="/refer-and-earn" onClick={() => setMenuOpen(false)}>
                    Refer &amp; Earn
                </Link>

                <Link to="/rent-receipts" onClick={() => setMenuOpen(false)}>
                    Rent Receipts
                </Link>

                {/* Commercial Plans */}
                <div className="menu-expandable">
                    <button
                        onClick={() => setCommercialOpen(!commercialOpen)}
                    >
                        <span>Commercial Plans</span>

                        <ChevronDown
                            size={17}
                            className={commercialOpen ? "rotate-arrow" : ""}
                        />
                    </button>

                    {commercialOpen && (
                        <div className="submenu">
                            <Link to="/tenant-plans" onClick={() => setMenuOpen(false)}>
                                Tenant Plans
                            </Link>

                            <Link to="/owner-plans" target="_blank"  onClick={() => setMenuOpen(false)}>
                                Owner Plans
                            </Link>

                            <Link to="/buyer-plans" target="_blank" onClick={() => setMenuOpen(false)}>
                                Buyer Plans
                            </Link>

                            <Link to="/seller-plans" onClick={() => setMenuOpen(false)}>
                                Seller Plans
                            </Link>
                        </div>
                    )}
                </div>

                <Link to="/careers" onClick={() => setMenuOpen(false)}>
                    Careers
                </Link>

                <Link to="/corporate-enquiry" onClick={() => setMenuOpen(false)}>
                    Corporate Enquiry
                </Link>

                <Link to="/blog" onClick={() => setMenuOpen(false)}>
                    Blog
                </Link>

                <Link to="/support" onClick={() => setMenuOpen(false)}>
                    NoBroker Support
                </Link>

                {/* Contact Us */}
                <div className="menu-expandable">
                    <button
                        onClick={() => setContactOpen(!contactOpen)}
                    >
                        <span>Contact Us</span>

                        <ChevronDown
                            size={17}
                            className={contactOpen ? "rotate-arrow" : ""}
                        />
                    </button>

                    {contactOpen && (
                        <div className="contact-details">
                            <p>Email</p>

                            <a href="mailto:assist@nobroker.in?Subject=Hello">
                                assist@nobroker.in
                            </a>

                            <div className="social-links">

                                <a
                                    href="https://www.facebook.com/nobrokercom/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="facebook"
                                    aria-label="Facebook"
                                >
                                    f
                                </a>

                                <a
                                    href="https://x.com/nobrokercom"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="twitter"
                                    aria-label="Twitter"
                                >
                                    𝕏
                                </a>

                                <a
                                    href="https://www.google.com/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="google"
                                    aria-label="Google"
                                >
                                    G
                                </a>

                            </div>
                        </div>
                    )}
                </div>

            </div>
        </div>
    </>
)}


        </nav>
    );
}

export default Navbar;
