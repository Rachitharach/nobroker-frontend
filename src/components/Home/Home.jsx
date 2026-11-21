import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";
import Services from "../Services/Services";

function Home() {
    const [activeTab, setActiveTab] = useState("Buy");
    const [city, setCity] = useState("Bangalore");
    const [location, setLocation] = useState("");
    const [selectedOption, setSelectedOption] = useState("Full House");

    // Rent uses one BHK value; Buy supports multiple BHK values.
    const [bhkType, setBhkType] = useState("");
    const [selectedBhk, setSelectedBhk] = useState([]);
    const [bhkDropdownOpen, setBhkDropdownOpen] = useState(false);

    const [propertyStatus, setPropertyStatus] = useState("");
    const [commercialPropertyType, setCommercialPropertyType] = useState("");
    const [newBuilderProjects, setNewBuilderProjects] = useState(false);

    const [tenantType, setTenantType] = useState("");
    const [flatmateTenantTypes, setFlatmateTenantTypes] = useState([]);
    const [roomType, setRoomType] = useState("");

    const navigate = useNavigate();

    const tabContent = {
        Buy: {
            banner: ["Home Interiors", "45-Days Guarantee"],
            options: ["Full House", "Land/Plot"],
            selects: ["Property Status"],
            checkbox: "New Builder Projects",
        },
        Rent: {
            banner: ["Rental Agreement", "Next Day Delivery"],
            options: ["Full House", "PG/Hostel", "Flatmates"],
            selects: ["BHK Type"],
            checkbox: "",
        },
        Commercial: {
            banner: ["Rental Agreement", "Next Day Delivery"],
            options: ["Rent", "Buy"],
            selects: ["Property Type"],
            checkbox: "",
        },
    };

    const current = tabContent[activeTab];

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setSelectedOption(tab === "Commercial" ? "Rent" : "Full House");

        setBhkType("");
        setSelectedBhk([]);
        setBhkDropdownOpen(false);
        setPropertyStatus("");
        setCommercialPropertyType("");
        setNewBuilderProjects(false);

        setTenantType("");
        setFlatmateTenantTypes([]);
        setRoomType("");
    };

    const handleBhkChange = (bhk) => {
        setSelectedBhk((previous) =>
            previous.includes(bhk)
                ? previous.filter((item) => item !== bhk)
                : [...previous, bhk]
        );
    };


        const handleSearch = () => {
            const params = new URLSearchParams();

            // Basic search details
            params.set("city", city);
            params.set("type", activeTab);

            if (location.trim()) {
                params.set("location", location.trim());
            }

            // BUY SEARCH
            if (activeTab === "Buy") {
                params.set("adType", "Buy");

                if (selectedOption === "Full House") {
                    params.set("category", "Residential");
                    params.set("listingType", "Resale");

                    selectedBhk.forEach((bhk) => {
                        params.append("bhkType", bhk);
                    });

                    if (propertyStatus) {
                        params.set("propertyStatus", propertyStatus);
                    }

                    if (newBuilderProjects) {
                        params.set("newBuilderProjects", "true");
                    }
                }

                if (selectedOption === "Land/Plot") {
                    params.set("category", "Land/Plot");
                    params.set("listingType", "Resale");
                    params.set("propertyType", "Land/Plot");
                }
            }

            // RENT SEARCH
            if (activeTab === "Rent") {
                params.set("adType", "Rent");
                params.set("category", "Residential");

                if (selectedOption === "Full House") {
                    params.set("listingType", "Rent");

                    selectedBhk.forEach((bhk) => {
                        params.append("bhkType", bhk);
                    });
                }

                // PG / HOSTEL
                if (selectedOption === "PG/Hostel") {
                    params.set("listingType", "PG/Hostel");
                    params.set("propertyType", "PG/Hostel");

                    if (tenantType) {
                        params.set("tenantType", tenantType);
                        params.set("pgType", tenantType);
                    }

                    if (roomType) {
                        params.set("roomType", roomType);
                    }
                }

                // FLATMATES
                if (selectedOption === "Flatmates") {
                    params.set("listingType", "Flatmates");
                    params.set("propertyType", "Flatmates");

                    flatmateTenantTypes.forEach((tenant) => {
                        params.append("tenantType", tenant);
                    });

                    if (roomType) {
                        params.set("roomType", roomType);
                    }
                }
            }

            // COMMERCIAL SEARCH
            if (activeTab === "Commercial") {
                params.set("category", "Commercial");
                params.set("adType", selectedOption);
                params.set("listingType",
                    selectedOption === "Buy" ? "Resale" : "Rent"
                );

                if (commercialPropertyType) {
                    params.set("propertyType", commercialPropertyType);
                }
            }

            console.log("Search filters:", Object.fromEntries(params.entries()));

            navigate(`/properties?${params.toString()}`);
        };


    return (
        <>
            <main className="home">
                <h1>World's Largest NoBrokerage Property Site</h1>

                <div className="guarantee">
                    <img
                        src={
                            activeTab === "Buy"
                                ? "https://assets.nobroker.in/nob-common/HomeInteriorHome.svg"
                                : "https://assets.nobroker.in/nob-common/HomeInteriorDeliveryHome.svg"
                        }
                        alt="announcement"
                        className="guarantee-icon"
                    />
                    <span className="guarantee-text">{current.banner[0]}</span>
                    <span className="guarantee-divider">|</span>
                    <img
                        src="https://assets.nobroker.in/nob-common/HomeInteriorDeliveryHome.svg"
                        alt="delivery"
                        className="guarantee-icon"
                    />
                    <span className="guarantee-text">{current.banner[1]}</span>
                </div>

                <div className="property-search">
                    <div className="property-tabs">
                        {["Buy", "Rent", "Commercial"].map((tab) => (
                            <button
                                key={tab}
                                type="button"
                                className={activeTab === tab ? "active" : ""}
                                onClick={() => handleTabChange(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="search-row">
                        <select
                            className="city-select"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        >
                            {[
                                "Bangalore",
                                "Mumbai",
                                "Delhi",
                                "Pune",
                                "Chennai",
                                "Gurgaon",
                                "Hyderabad",
                                "Noida",
                            ].map((cityName) => (
                                <option key={cityName} value={cityName}>
                                    {cityName}
                                </option>
                            ))}
                        </select>

                        <input
                            type="text"
                            placeholder="Search a locality, society or landmark"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />

                        <button
                            type="button"
                            className="search-btn"
                            onClick={handleSearch}
                        >
                            <span>⌕</span> Search
                        </button>
                    </div>

                    <div className="filter-row">
                        {current.options.map((option) => (
                            <label key={option} className="radio-option">
                                <input
                                    type="radio"
                                    name="propertyOption"
                                    value={option}
                                    checked={selectedOption === option}
                                    onChange={() => {
                                        setSelectedOption(option);

                                        setSelectedBhk([]);
                                        setBhkDropdownOpen(false);
                                        setPropertyStatus("");
                                        setNewBuilderProjects(false);

                                        setTenantType("");
                                        setFlatmateTenantTypes([]);
                                        setRoomType("");
                                    
                                    }}
                                />
                                {option}
                            </label>
                        ))}

                    {(activeTab === "Buy" || activeTab === "Rent") &&
                        selectedOption === "Full House" && (
                                <div className="bhk-multiselect">
                                    <button
                                        type="button"
                                        className="bhk-dropdown-button"
                                        onClick={() =>
                                            setBhkDropdownOpen((previous) => !previous)
                                        }
                                        aria-expanded={bhkDropdownOpen}
                                    >
                                        <span className="bhk-selected-values">
                                            {selectedBhk.length > 0
                                                ? selectedBhk.map((bhk) => (
                                                    <span className="bhk-chip" key={bhk}>
                                                        {bhk}
                                                    </span>
                                                ))
                                                : "BHK Type"}
                                        </span>
                                        <span className="bhk-chevron">⌄</span>
                                    </button>

                                    {bhkDropdownOpen && (
                                        <div className="bhk-dropdown-menu">
                                            {[
                                                "1 RK",
                                                "1 BHK",
                                                "2 BHK",
                                                "3 BHK",
                                                "4 BHK",
                                                "4+ BHK",
                                            ].map((bhk) => (
                                                <label
                                                    key={bhk}
                                                    className="bhk-dropdown-option"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedBhk.includes(bhk)}
                                                        onChange={() => handleBhkChange(bhk)}
                                                    />
                                                    <span>{bhk}</span>
                                                </label>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                    {current.selects.map((selectName) => {
                        // Rent uses the checkbox dropdown instead of a single BHK dropdown.
                        if (activeTab === "Rent" && selectName === "BHK Type") {
                            return null;
                        }

                        if (
                            activeTab === "Buy" &&
                            selectName === "Property Status" &&
                            selectedOption !== "Full House"
                        ) {
                            return null;
                        }

                            return (
                                <select
                                    key={selectName}
                                    value={
                                        selectName === "BHK Type"
                                            ? bhkType
                                            : selectName === "Property Status"
                                            ? propertyStatus
                                            : commercialPropertyType
                                    }
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (selectName === "BHK Type") {
                                            setBhkType(value);
                                        } else if (selectName === "Property Status") {
                                            setPropertyStatus(value);
                                        } else {
                                            setCommercialPropertyType(value);
                                        }
                                    }}
                                >
                                    <option value="">{selectName}</option>

                                    {selectName === "BHK Type" &&
                                        ["1 RK", "1 BHK", "2 BHK", "3 BHK", "4+ BHK"].map(
                                            (bhk) => (
                                                <option key={bhk} value={bhk}>
                                                    {bhk}
                                                </option>
                                            )
                                        )}

                                    {selectName === "Property Status" &&
                                        ["Ready to Move", "Under Construction"].map(
                                            (status) => (
                                                <option key={status} value={status}>
                                                    {status}
                                                </option>
                                            )
                                        )}

                                    {selectName === "Property Type" &&
                                        ["Office Space", "Shop", "Showroom"].map(
                                            (propertyType) => (
                                                <option key={propertyType} value={propertyType}>
                                                    {propertyType}
                                                </option>
                                            )
                                        )}
                                </select>
                            );
                        })}

                        {activeTab === "Buy" &&
                            selectedOption === "Full House" && (
                                <label className="builder-option">
                                    <input
                                        type="checkbox"
                                        checked={newBuilderProjects}
                                        onChange={(e) =>
                                            setNewBuilderProjects(e.target.checked)
                                        }
                                    />
                                    New Builder Projects
                                </label>
                            )}
                          
                            {/* PG/Hostel filters */}
                            {activeTab === "Rent" && selectedOption === "PG/Hostel" && (
                                <>
                                    <select
                                        value={tenantType}
                                        onChange={(e) => setTenantType(e.target.value)}
                                    >
                                        <option value="">Tenant Type</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Anyone">Anyone</option>
                                    </select>

                                    <select
                                        value={roomType}
                                        onChange={(e) => setRoomType(e.target.value)}
                                    >
                                        <option value="">Room Type</option>
                                        <option value="Single Room">Single Room</option>
                                        <option value="Double Sharing">Double Sharing</option>
                                        <option value="Triple Sharing">Triple Sharing</option>
                                        <option value="Four Sharing">Four Sharing</option>
                                    </select>
                                </>
                            )}

                            {/* Flatmates filters */}
                            {activeTab === "Rent" && selectedOption === "Flatmates" && (
                                <>
                                    <div className="tenant-checkboxes">
                                        <span>Tenant Type</span>

                                        {["Male", "Female"].map((tenant) => (
                                            <label key={tenant}>
                                                <input
                                                    type="checkbox"
                                                    checked={flatmateTenantTypes.includes(tenant)}
                                                    onChange={(e) => {
                                                        setFlatmateTenantTypes((previous) =>
                                                            e.target.checked
                                                                ? [...previous, tenant]
                                                                : previous.filter(
                                                                    (item) => item !== tenant
                                                                )
                                                        );
                                                    }}
                                                />
                                                {tenant}
                                            </label>
                                        ))}
                                    </div>

                                    <select
                                        value={roomType}
                                        onChange={(e) => setRoomType(e.target.value)}
                                    >
                                        <option value="">Room Type</option>
                                        <option value="Single Room">Single Room</option>
                                        <option value="Shared Room">Shared Room</option>
                                    </select>
                                </>
                            )}

                    </div>
                </div>

                <div className="owner-section">
                    <div className="owner-title">
                        <span></span>
                        <p>Are you a Property Owner?</p>
                        <span></span>
                    </div>
                    <Link to="/post-property" className="post-btn">
                        Post Free Property Ad
                    </Link>
                </div>
            </main>

            <Services />
        </>
    );
}

export default Home;
