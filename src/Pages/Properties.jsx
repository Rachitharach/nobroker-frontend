import { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from '../components/Navbar/Navbar'
import api from "../api/axios";
import "./Properties.css";
import ExploreOutlinedIcon from '@mui/icons-material/ExploreOutlined';


const API_URL = "/api/properties/search";

// Gets a value even if the backend uses a different field name
function getProperty(property, ...keys) {
    for (const key of keys) {
        if (property?.[key] !== undefined && property?.[key] !== null) {
            return property[key];
        }
    }

    return "";
}


function getSavedFavorites() {
    const saved = localStorage.getItem("favorites");

    return saved ? JSON.parse(saved) : [];
}

function getFavoriteId(property) {
    return String(
        property?._favoriteId ||
        property?._id ||
        property?.id ||
        property?.pk ||
        property?.title
    );
}

function Properties() {
    const routerLocation = useLocation();
    const { search } = routerLocation;
    const navigate = useNavigate();
    const [imageIndexes, setImageIndexes] = useState({});
    const query = new URLSearchParams(search);

    // Read filters from the URL
    const city = query.get("city") || "Bangalore";
    const location = query.get("location") || "";
    const type = query.get("type") || "Buy";

    const adType =
        type === "Commercial" ? query.get("adType") || "Rent" : type;

    const propertyType = query.get("propertyType") || "";
    const isLandPlot =
        type === "Buy" && /land|plot/i.test(propertyType);

    const isRentFullHouse = type === "Rent" && (!propertyType || /full house/i.test(propertyType));
    const isRentPg = type === "Rent" && /pg|hostel/i.test(propertyType);
    const isRentFlatmates = type === "Rent" && /flatmate/i.test(propertyType);
    const isCommercialRent = type === "Commercial" && adType === "Rent";
    const isCommercialBuy = type === "Commercial" && adType === "Buy";

    const bhkTypes = query
        .getAll("bhkType")
        .flatMap((value) => value.split(","))
        .map((value) => value.trim())
        .filter(Boolean);

    const propertyStatus = query.get("propertyStatus") || "";

    const newBuilderProjects =
        query.get("newBuilderProjects") === "true";

    // Component state
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [sortBy, setSortBy] = useState("relevance");
    const [favorites, setFavorites] = useState(() =>
    getSavedFavorites().map((property) =>
        typeof property === "object"
            ? getFavoriteId(property)
            : String(property)
    )
);

    const processedUnlockRef = useRef(null);

    // Editable filter values in the sidebar
    const [draftCity, setDraftCity] = useState(city);
    const [draftLocation, setDraftLocation] = useState(location);
    const [draftType, setDraftType] = useState(type);
    const [draftAdType, setDraftAdType] = useState(adType);
    const [draftPropertyType, setDraftPropertyType] = useState(propertyType);
    const [draftBhkTypes, setDraftBhkTypes] = useState(bhkTypes);
    const [draftPropertyStatus, setDraftPropertyStatus] = useState(propertyStatus);
    const [draftNewBuilderProjects, setDraftNewBuilderProjects] = useState(newBuilderProjects);

    //subscription
    const [showSubscriptionPlans, setShowSubscriptionPlans] = useState(false);

    const [selectedPropertyId, setSelectedPropertyId] = useState(null);
    const [ownerDetails, setOwnerDetails] = useState(null);

    useEffect(() => {
    const timer = setInterval(() => {
        setImageIndexes((prev) => {
            const next = { ...prev };

            properties.forEach((property) => {
                    const id = String(property._id || property.id);
                    const count = property.images?.filter((img) => img?.url).length || 0;

                    if (count > 1) {
                        next[id] = ((prev[id] || 0) + 1) % count;
                    }
                });

                return next;
            });
        }, 3000);

        return () => clearInterval(timer);
    }, [properties]);
    

    const plans = [
        {
            id: "power",
            name: "Power Plan",
            price: 1899,
            subtitle: "Choose your dream home from lots of options!",
            color: "#009688",
            features: [
                ["Number of Contacts", "up to 3"],
                ["Legal Assistance", true],
                ["Loan Assistance", true],
                ["On-Demand Support", true],
            ],
        },
        {
            id: "expert",
            name: "Property Expert Plan",
            price: 1999,
            subtitle:
                "Get FREE Loan Assistance + 100% Cashback on plan amount* + Property Expert",
            color: "#006889",
            featured: true,
            expert: true,
            features: [
                ["Number of Contacts", "up to 5"],
                ["Legal Assistance", true],
                ["FREE Loan Assistance", true],
                ["FREE Interior Design Consultation", true],
            ],
        },
        {
            id: "moneyback",
            name: "Property Expert MoneyBack Plan",
            price: 4999,
            subtitle: "Get Guaranteed property or 100% Refund",
            color: "#f45b5b",
            expert: true,
            features: [
                ["Number of Contacts", "up to 7"],
                ["Legal Assistance", true],
                ["FREE Loan Assistance", true],
                ["FREE Interior Design Consultation", true],
            ],
        },
    ];


    const [searchLocations, setSearchLocations] = useState(
    location ? location.split(",").map((item) => item.trim()).filter(Boolean) : []
    );
    const [locationInput, setLocationInput] = useState("");
    const [searchMode, setSearchMode] = useState("Location");
    const [viewMode, setViewMode] = useState("List");

            function subscribe(plan) {
                navigate("/payment", {
                    state: {
                        planId: plan.id,
                        planName: plan.name,
                        price: plan.price,
                        propertyId: selectedPropertyId,
                        returnTo: routerLocation.pathname + routerLocation.search,
                    },
                });
            }


    // Keep the sidebar in sync when the URL changes (for example, Back button)
   
// Keep the sidebar and search bar in sync when the URL changes
useEffect(() => {
    setDraftCity(city);
    setDraftLocation(location);
    setDraftType(type);
    setDraftAdType(adType);
    setDraftPropertyType(propertyType);
    setDraftBhkTypes(bhkTypes);
    setDraftPropertyStatus(propertyStatus);
    setDraftNewBuilderProjects(newBuilderProjects);

    setSearchLocations(
        location
            ? location.split(",").map((item) => item.trim()).filter(Boolean)
            : []
    );
}, [search]);
    function applyFilters() {
        const params = new URLSearchParams();
        params.set("city", draftCity);
        if (draftLocation.trim()) params.set("location", draftLocation.trim());
        params.set("type", draftType);

        if (draftType === "Commercial") {
            params.set("adType", draftAdType);
            if (draftPropertyType) params.set("propertyType", draftPropertyType);
        } else if (draftPropertyType && !(draftType === "Rent" && draftPropertyType === "Full House")) {
            params.set("propertyType", draftPropertyType);
        }

        if (draftType !== "Commercial") {
            draftBhkTypes.forEach((bhk) => params.append("bhkType", bhk));
        }

        if (draftType === "Buy" && draftPropertyStatus) {
            params.set("propertyStatus", draftPropertyStatus);
        }
        if (draftType === "Buy" && draftNewBuilderProjects) {
            params.set("newBuilderProjects", "true");
        }

        navigate(`/properties?${params.toString()}`);
    }

    function resetFilters() {
        setDraftCity(city);
        setDraftLocation("");
        setDraftType(type);
        setDraftAdType(adType);
        setDraftPropertyType(isLandPlot ? propertyType : "");
        setDraftBhkTypes([]);
        setDraftPropertyStatus("");
        setDraftNewBuilderProjects(false);
        setDraftPriceRange([0, 100000000]);
        setDraftFurnishing([]);
        setDraftPropertyCategories([]);
        setExtraFilters({});
        setRentFullPriceRange([0, 500000]);
        setRentPgPriceRange([0, 100000]);
        setRentFlatmatePriceRange([0, 100000]);
        setCommercialRentPriceRange([0, 10000000]);
        setCommercialBuyPriceRange([0, 1000000000]);
        setCommercialAreaRange([0, 100000]);

        const params = new URLSearchParams();
        params.set("city", city);
        params.set("type", type);
        if (type === "Commercial") params.set("adType", adType);
        if (isLandPlot) params.set("propertyType", propertyType);
        navigate(`/properties?${params.toString()}`);
    }

    function toggleDraftBhk(option) {
        setDraftBhkTypes((previous) =>
            previous.includes(option)
                ? previous.filter((item) => item !== option)
                : [...previous, option]
        );
    }

    // Get properties from the backend
    useEffect(() => {
        setLoading(true);
        setError("");

        api.post(API_URL, {
            type,
            adType,
            city,
            location,
            // Fetch the broad result set for this city/locality/type.
            // Sidebar selections are applied immediately on the client below.
            propertyType: "",
            bhkTypes: [],
            propertyStatus: "",
            newBuilderProjects: false,
        })
            .then((response) => {
                const data = response.data;

                // Check whether the backend returned an error
                if (data?.success === false) {
                    throw new Error(
                        data.message || "Could not load properties."
                    );
                }

                // Support different response formats
                const list = Array.isArray(data)
                    ? data
                    : data?.properties || data?.results;

                if (!Array.isArray(list)) {
                    throw new Error(
                        "Unexpected response from the server."
                    );
                }

                setProperties(list);
            })
            .catch((error) => {
                console.error("Property search failed:", error);

                setError(
                    error.response?.data?.message ||
                    error.message ||
                    "Could not load properties."
                );

                setProperties([]);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [search]);

    const heading =
        type === "Commercial"
            ? `${adType} Commercial Properties`
            : `Properties for ${type}`;

// Add or remove a property from favorites
function toggleFavorite(property, id, listingType, listingAdType) {
    const savedFavorites = getSavedFavorites();

    const existingIndex = savedFavorites.findIndex(
        (item) => getFavoriteId(item) === String(id)
    );

    let updatedFavorites;

    if (existingIndex !== -1) {
        // Remove property from favorites
        updatedFavorites = savedFavorites.filter(
            (_, index) => index !== existingIndex
        );
    } else {
        // Save complete property details
        updatedFavorites = [
            ...savedFavorites,
            {
                ...property,
                _favoriteId: String(id),
                _listingType: listingType,
                _adType: listingAdType
            }
        ];
    }

    localStorage.setItem(
        "favorites",
        JSON.stringify(updatedFavorites)
    );

    setFavorites(
        updatedFavorites.map((item) => getFavoriteId(item))
    );

    // Update Navbar favorite count
    window.dispatchEvent(new Event("favorites-updated"));
}

    const [showPremiumFilters, setShowPremiumFilters] = useState(false);

const [draftPriceRange, setDraftPriceRange] = useState([
    Number(query.get("minPrice") || 0),
    Number(query.get("maxPrice") || 100000000)
]);

const [draftFurnishing, setDraftFurnishing] = useState([]);

const [draftPropertyCategories, setDraftPropertyCategories] = useState([]);

// Rent and commercial sidebar controls
const [rentFullPriceRange, setRentFullPriceRange] = useState([0, 500000]);
const [rentPgPriceRange, setRentPgPriceRange] = useState([0, 100000]);
const [rentFlatmatePriceRange, setRentFlatmatePriceRange] = useState([0, 100000]);
const [commercialRentPriceRange, setCommercialRentPriceRange] = useState([0, 10000000]);
const [commercialBuyPriceRange, setCommercialBuyPriceRange] = useState([0, 1000000000]);
const [commercialAreaRange, setCommercialAreaRange] = useState([0, 100000]);
const [extraFilters, setExtraFilters] = useState({});

const toggleExtraFilter = (group, value) => {
    setExtraFilters((previous) => {
        const current = previous[group] || [];
        return {
            ...previous,
            [group]: current.includes(value)
                ? current.filter((item) => item !== value)
                : [...current, value],
        };
    });
};

const setExtraRadio = (group, value) => {
    setExtraFilters((previous) => ({
        ...previous,
        [group]: previous[group] === value ? null : value,
    }));
};

const extraChecked = (group, value) =>
    (extraFilters[group] || []).includes(value);

const extraRadioChecked = (group, value) =>
    extraFilters[group] === value;

const renderExtraChecks = (group, options, columns = 1) => (
    <div className="extra-filter-options" style={{ "--option-columns": columns }}>
        {options.map((option) => (
            <label className="square-check" key={option}>
                <input
                    type="checkbox"
                    checked={extraChecked(group, option)}
                    onChange={() => toggleExtraFilter(group, option)}
                />
                <span className="custom-checkbox"></span>
                <span>{option}</span>
            </label>
        ))}
    </div>
);

const renderExtraRadios = (group, options, columns = 2) => (
    <div
        className="extra-filter-options radio-options"
        style={{ "--option-columns": columns }}
    >
        {options.map((option) => (
            <label className="round-check" key={option}>
                <input
                    type="radio"
                    name={group}
                    checked={extraRadioChecked(group, option)}
                    onClick={() => setExtraRadio(group, option)}
                    onChange={() => {}}
                />
                <span className="custom-radio"></span>
                <span>{option}</span>
            </label>
        ))}
    </div>
);

const renderExtraButtons = (group, options, columns = 2) => (
    <div className="extra-filter-buttons" style={{ "--option-columns": columns }}>
        {options.map((option) => (
            <button
                type="button"
                key={option}
                className={extraChecked(group, option) ? "selected" : ""}
                onClick={() => toggleExtraFilter(group, option)}
            >
                {option}
            </button>
        ))}
    </div>
);

// Land/Plot sidebar filters
const [draftPlotAreaRange, setDraftPlotAreaRange] = useState([0, 100000]);
const [showOnlyPhotos, setShowOnlyPhotos] = useState(false);
const [showOnlyBoundaryWall, setShowOnlyBoundaryWall] = useState(false);
const [removeSeenProperties, setRemoveSeenProperties] = useState(false);
const [draftFacing, setDraftFacing] = useState("");
const [draftPlotOptions, setDraftPlotOptions] = useState([]);
const [draftOwnership, setDraftOwnership] = useState([]);
const [draftAmenities, setDraftAmenities] = useState([]);

const toggleListValue = (setter, value) => {
    setter((previous) =>
        previous.includes(value)
            ? previous.filter((item) => item !== value)
            : [...previous, value]
    );
};

const toggleFurnishing = (value) => {
    setDraftFurnishing((previous) =>
        previous.includes(value)
            ? previous.filter((item) => item !== value)
            : [...previous, value]
    );
};

const togglePropertyCategory = (value) => {
    setDraftPropertyCategories((previous) =>
        previous.includes(value)
            ? previous.filter((item) => item !== value)
            : [...previous, value]
    );
};

// Apply every sidebar selection immediately without requiring an Apply button.
// Match sidebar filters with the actual MongoDB Property model
const filteredProperties = properties.filter((property) => {
    const price = Number(property.price || 0);

    const bhk = String(property.bhkType || "")
        .trim()
        .toLowerCase();

    const status = String(property.propertyStatus || "")
        .trim()
        .toLowerCase();

    const furnishing = String(property.furnishing || "")
        .trim()
        .toLowerCase();

    const apartmentType = String(property.apartmentType || "")
        .trim()
        .toLowerCase();

    const propertyTypeValue = String(property.propertyType || "")
        .trim()
        .toLowerCase();

    const commercialType = String(property.commercialType || "")
        .trim()
        .toLowerCase();

    const builderValue = property.newBuilderProjects === true;

    const area = Number(property.area || 0);
    const plotArea = Number(property.plotArea || 0);

    const matchesAny = (selected, actualValues) => {
        if (!selected || selected.length === 0) return true;

        return selected.some((value) =>
            actualValues.some((actual) =>
                actual.includes(String(value).toLowerCase())
            )
        );
    };

    // 1. BHK filter
    if (
        draftBhkTypes.length > 0 &&
        !draftBhkTypes.some(
            (value) => value.trim().toLowerCase() === bhk
        )
    ) {
        return false;
    }

    // 2. Buy price range
    if (type === "Buy" && !isLandPlot) {
        if (
            price < draftPriceRange[0] ||
            price > draftPriceRange[1]
        ) {
            return false;
        }
    }

    // 3. Land / Plot price and plot area
    if (isLandPlot) {
        if (
            price < draftPriceRange[0] ||
            price > draftPriceRange[1]
        ) {
            return false;
        }

        if (
            plotArea < draftPlotAreaRange[0] ||
            plotArea > draftPlotAreaRange[1]
        ) {
            return false;
        }
    }

    // 4. Rent price ranges
    if (isRentFullHouse && price > rentFullPriceRange[1]) {
        return false;
    }

    if (isRentPg && price > rentPgPriceRange[1]) {
        return false;
    }

    if (isRentFlatmates && price > rentFlatmatePriceRange[1]) {
        return false;
    }

    // 5. Commercial price range
    if (isCommercialRent && price > commercialRentPriceRange[1]) {
        return false;
    }

    if (isCommercialBuy && price > commercialBuyPriceRange[1]) {
        return false;
    }

    // 6. Commercial built-up area
    if (
        type === "Commercial" &&
        area > commercialAreaRange[1]
    ) {
        return false;
    }

    // 7. Buy property status
    const selectedStatus = extraFilters.buyStatus;

    if (
        selectedStatus &&
        status !== selectedStatus.toLowerCase()
    ) {
        return false;
    }

    // 8. New builder projects
    if (draftNewBuilderProjects && !builderValue) {
        return false;
    }

    // 9. Buy furnishing
    if (
        !matchesAny(
            extraFilters.buyFurnishing,
            [furnishing]
        )
    ) {
        return false;
    }

    // 10. Buy property type
    if (
        !matchesAny(
            extraFilters.buyPropertyType,
            [apartmentType, propertyTypeValue]
        )
    ) {
        return false;
    }

    // 11. Rent furnishing
    if (
        isRentFullHouse &&
        !matchesAny(
            extraFilters.rentFurnishing,
            [furnishing]
        )
    ) {
        return false;
    }

    // 12. Rent property type
    if (
        isRentFullHouse &&
        !matchesAny(
            extraFilters.rentPropertyType,
            [apartmentType, propertyTypeValue]
        )
    ) {
        return false;
    }

    // 13. Commercial property type
    if (
        type === "Commercial" &&
        !matchesAny(
            extraFilters.commercialPropertyType,
            [commercialType, propertyTypeValue]
        )
    ) {
        return false;
    }

    // 14. Commercial furnishing
    if (
        type === "Commercial" &&
        !matchesAny(
            extraFilters.commercialFurnishing,
            [furnishing]
        )
    ) {
        return false;
    }

    return true;
});

const sortedProperties = [...filteredProperties];

if (sortBy === "price-low") {
    sortedProperties.sort((a, b) =>
        Number(getProperty(a, "price", "amount") || 0) - Number(getProperty(b, "price", "amount") || 0)
    );
} else if (sortBy === "price-high") {
    sortedProperties.sort((a, b) =>
        Number(getProperty(b, "price", "amount") || 0) - Number(getProperty(a, "price", "amount") || 0)
    );
} else if (sortBy === "newest") {
    sortedProperties.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
}

// Display listings in vertical groups so the right-side links repeat
// alongside each continuing section of property cards.
// const propertyGroups = [];
// for (let i = 0; i < sortedProperties.length; i += 5) {
//     propertyGroups.push(sortedProperties.slice(i, i + 5));
// }

const quickLinkAreas = [
        location || "Whitefield",
        "Kadugodi",
        "Sarjapur Road",
        "Electronic City",
        "Marathahalli",
        "Brookefield",
    ];

function renderQuickLinksSidebar(groupIndex) {
    return (
        <aside
            className="quick-links-sidebar"
            aria-label={`Quick links and new projects, section ${groupIndex + 1}`}
        >
            <section className="quick-links-panel">
                <h3>Quick links</h3>
                <div className="quick-links-divider" />
                <h4>People also searched for</h4>
                <ul>
                    {quickLinkAreas.map((area) => (
                        <li key={`quick-${groupIndex}-${area}`}>
                            <Link to={quickSearchUrl(area)}>
                                {type === "Commercial"
                                    ? `Commercial properties in ${area} for ${adType === "Rent" ? "rent" : "sale"}`
                                    : `Flats in ${area} for ${type === "Rent" ? "rent" : "sale"}`}
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="quick-links-panel new-projects-panel">
                <h3>New Projects</h3>
                <ul>
         
                    {newProjectAreas.map((area) => (
                        <li key={`projects-${groupIndex}-${area}`}>
                            <Link to={quickSearchUrl(area, "Buy", true)}>
                                New Projects in {area}
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
            <div className="quick-links-ad">
                <img
                    src="https://assets.nobroker.in/nob-common/Desktop%20top%20right%20side%20vertical%20cards%20476%20%20819%20px%201-1-49kb%20(1).jpeg"
                    alt="Your Home. Beautifully Designed. NoBroker Interiors"
                />
            </div>
        </aside>
    );
}



 

function handleGetOwnerDetails(propertyOrId) {
    const property =
        typeof propertyOrId === "object"
            ? propertyOrId
            : properties.find(
                (item) =>
                    String(item._id || item.id) === String(propertyOrId)
            );

    const propertyId =
        typeof propertyOrId === "object"
            ? propertyOrId._id || propertyOrId.id
            : propertyOrId;

    if (!propertyId || !property) {
        alert("Property details not found.");
        return;
    }

    // First check the user's subscription
    api.get("/api/payment/my-plan")
        .then((planResponse) => {

            const remainingContacts =
                planResponse.data.remainingContacts || 0;

            if (remainingContacts > 0) {

                // Backend checks whether already unlocked.
                // If new, it deducts one contact.
                return api.get(
                    `/api/properties/${propertyId}/owner-details`
                ).then((response) => {

                    console.log("OWNER API RESPONSE:", response.data);

                    setOwnerDetails(response.data);

                    navigate("/owner-details", {
                        state: {
                            property: property,
                            ownerDetails: response.data.owner,
                            remainingContacts:
                                response.data.remainingContacts
                        }
                    });
                });

            } else {
                setSelectedPropertyId(propertyId);
                setShowSubscriptionPlans(true);
            }
        })
        .catch((error) => {
            console.error("Owner details error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to fetch owner details."
            );
        });
}




  
useEffect(() => {
    const propertyId = routerLocation.state?.unlockPropertyId;

    if (!propertyId || loading) {
        return;
    }

    // Prevent the same payment redirect from triggering twice
    if (processedUnlockRef.current === String(propertyId)) {
        return;
    }

    processedUnlockRef.current = String(propertyId);

    handleGetOwnerDetails(propertyId);

    navigate(
        routerLocation.pathname + routerLocation.search,
        {
            replace: true,
            state: null,
        }
    );

}, [routerLocation.state, loading]);




    const newProjectAreas = [
        location || "Whitefield",
        "Sarjapur Road",
        "Electronic City",
        "Thanisandra",
        "Hennur Road",
    ];

    function quickSearchUrl(area, searchType = type, isNewProject = false) {
        const params = new URLSearchParams();
        params.set("city", city);
        params.set("location", area);
        params.set("type", searchType);
        if (searchType === "Commercial") params.set("adType", adType);
        if (isNewProject) params.set("newBuilderProjects", "true");
        return `/properties?${params.toString()}`;
    }


    function addSearchLocation() {
    const value = locationInput.trim();

    if (!value) return;

    if (!searchLocations.some(
        (item) => item.toLowerCase() === value.toLowerCase()
    )) {
        setSearchLocations((previous) => [...previous, value]);
    }

    setLocationInput("");
}

function removeSearchLocation(value) {
    setSearchLocations((previous) =>
        previous.filter((item) => item !== value)
    );
}

function handleLocationSearch() {
    const typedLocation = locationInput.trim();

    let selectedLocation = typedLocation || searchLocations[0] || "";

    if (!selectedLocation) {
        const params = new URLSearchParams(search);
        params.delete("location");
        navigate(`/properties?${params.toString()}`);
        return;
    }

    const params = new URLSearchParams(search);

    params.set("city", city);
    params.set("location", selectedLocation);

    setSearchLocations([selectedLocation]);
    setLocationInput("");

    navigate(`/properties?${params.toString()}`);
}






    return (
        <>
        <div className="properties-page">
           <Navbar/>
           <div className="property-search-bar">
            <div className="property-search-left">
                <div className="search-location-box">
                    {searchLocations.map((item) => (
                        <span className="search-location-chip" key={item}>
                            {item}
                            <button
                                type="button"
                                onClick={() => removeSearchLocation(item)}
                                aria-label={`Remove ${item}`}
                            >
                                ×
                            </button>
                        </span>
                    ))}

                    <input
                        type="text"
                        placeholder="Add more..."
                        value={locationInput}
                        onChange={(e) => setLocationInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === ",") {
                                e.preventDefault();
                                addSearchLocation();
                            }
                        }}
                    />
                </div>

                <div className="search-mode-toggle">
                    <button
                        type="button"
                        className={searchMode === "Location" ? "active" : ""}
                        onClick={() => setSearchMode("Location")}
                    >
                        Location
                    </button>

                    <button
                        type="button"
                        className={searchMode === "Metro" ? "active" : ""}
                        onClick={() => setSearchMode("Metro")}
                    >
                        Metro
                    </button>
                </div>

                <button
                    type="button"
                    className="property-search-button"
                    onClick={handleLocationSearch}
                >
                    Search
                </button>
            </div>

    <div className="property-view-toggle">
        <button
            type="button"
            className={viewMode === "List" ? "active" : ""}
            onClick={() => setViewMode("List")}
        >
            ☷ List
        </button>

        <button
            type="button"
            className={viewMode === "Map" ? "active" : ""}
            onClick={() => setViewMode("Map")}
        >
            ♧ Map
        </button>
    </div>
</div>

            {/* <nav className="main-nav">
                    <Link
                        className={type === "Buy" ? "active" : ""}
                        to={`/properties?city=${encodeURIComponent(city)}&location=${encodeURIComponent(location)}&type=Buy`}
                    >
                        Buy
                    </Link>

                    <Link
                        className={type === "Rent" ? "active" : ""}
                        to={`/properties?city=${encodeURIComponent(city)}&location=${encodeURIComponent(location)}&type=Rent`}
                    >
                        Rent
                    </Link>

                    <Link
                        className={type === "Commercial" ? "active" : ""}
                        to={`/properties?city=${encodeURIComponent(city)}&location=${encodeURIComponent(location)}&type=Commercial`}
                    >
                        Commercial
                    </Link>
                </nav> */}

            <main className="listing-container">
                {/* <div className="search-summary">
                    <span>📍 {city}</span>

                    {location && <span>📌 {location}</span>}

                    <span>⌂ {type}</span>

                    {propertyType && <span>▦ {propertyType}</span>}

                    {bhkTypes.length > 0 && (
                        <span>{bhkTypes.join(", ")}</span>
                    )}
                </div> */}



                <div className="listing-layout">
  
<aside className={`filter-sidebar ${isLandPlot ? "land-plot-sidebar" : ""} ${type === "Rent" ? "rent-sidebar" : ""} ${type === "Commercial" ? "commercial-sidebar" : ""}`}>
    {!isLandPlot && (
        <div className="filter-tabs">
            <button type="button" className={`filter-tab ${!showPremiumFilters ? "active" : ""}`} onClick={() => setShowPremiumFilters(false)}>
                Filters
                <span className="filter-count">{draftBhkTypes.length + Number(draftNewBuilderProjects) + draftFurnishing.length + draftPropertyCategories.length}</span>
            </button>
            <button type="button" className={`filter-tab ${showPremiumFilters ? "active" : ""}`} onClick={() => setShowPremiumFilters(true)}>
                Premium Filters
                <span className="new-badge">New</span>
            </button>
        </div>
    )}

    {isLandPlot ? (
        /* Existing Buy - Land/Plot filters */
        <div className="filter-content land-plot-filter-content">
            <div className="land-plot-heading">
                <strong>Filters</strong>
                <button type="button" className="filter-reset-action" onClick={resetFilters}>⟳ Reset</button>
            </div>
            <section className="replica-filter-group price-group">
                <div className="price-heading">
                    <h4>Price Range</h4>
                    <span>₹ {draftPriceRange[0].toLocaleString("en-IN")} to ₹ {draftPriceRange[1] === 100000000 ? "10 Cr" : draftPriceRange[1].toLocaleString("en-IN")}</span>
                </div>
                <div className="double-slider">
                    <div className="slider-track"></div>
                    <div className="slider-selected" style={{ left: `${draftPriceRange[0] / 100000000 * 100}%`, right: `${100 - draftPriceRange[1] / 100000000 * 100}%` }}></div>
                    <input aria-label="Minimum price" type="range" min="0" max="100000000" step="50000" value={draftPriceRange[0]} onChange={(event) => setDraftPriceRange((previous) => [Math.min(Number(event.target.value), previous[1] - 50000), previous[1]])} />
                    <input aria-label="Maximum price" type="range" min="0" max="100000000" step="50000" value={draftPriceRange[1]} onChange={(event) => setDraftPriceRange((previous) => [previous[0], Math.max(Number(event.target.value), previous[0] + 50000)])} />
                </div>
            </section>
            <section className="replica-filter-group land-plot-area-group">
                <div className="price-heading">
                    <h4>Plot Area (sq. ft.)</h4>
                    <span>{draftPlotAreaRange[0].toLocaleString("en-IN")} to {draftPlotAreaRange[1] === 100000 ? "1,00,000" : draftPlotAreaRange[1].toLocaleString("en-IN")} sq.ft.</span>
                </div>
                <div className="double-slider">
                    <div className="slider-track"></div>
                    <div className="slider-selected" style={{ left: `${draftPlotAreaRange[0] / 1000}%`, right: `${100 - draftPlotAreaRange[1] / 1000}%` }}></div>
                    <input aria-label="Minimum plot area" type="range" min="0" max="100000" step="100" value={draftPlotAreaRange[0]} onChange={(event) => setDraftPlotAreaRange((previous) => [Math.min(Number(event.target.value), previous[1] - 100), previous[1]])} />
                    <input aria-label="Maximum plot area" type="range" min="0" max="100000" step="100" value={draftPlotAreaRange[1]} onChange={(event) => setDraftPlotAreaRange((previous) => [previous[0], Math.max(Number(event.target.value), previous[0] + 100)])} />
                </div>
            </section>
            <section className="replica-filter-group land-plot-group">
                <h4>Show Only</h4>
                <div className="land-plot-choice-row">
                    <button type="button" className={showOnlyPhotos ? "selected" : ""} onClick={() => setShowOnlyPhotos((value) => !value)}>With Photos</button>
                    <button type="button" className={showOnlyBoundaryWall ? "selected" : ""} onClick={() => setShowOnlyBoundaryWall((value) => !value)}>Having boundary wall</button>
                </div>
                <label className="square-check land-plot-check">
                    <input type="checkbox" checked={removeSeenProperties} onChange={(event) => setRemoveSeenProperties(event.target.checked)} />
                    <span className="custom-checkbox"></span><span>Remove Seen Properties</span><span className="new-badge-inline">New</span>
                </label>
            </section>
            <section className="replica-filter-group land-plot-group">
                <h4>Facing</h4>
                <select className="land-plot-select" value={draftFacing} onChange={(event) => setDraftFacing(event.target.value)}>
                    <option value="">Select</option>
                    {["North", "South", "East", "West", "North-East", "North-West", "South-East", "South-West"].map((value) => <option key={value}>{value}</option>)}
                </select>
                {renderExtraChecks("plotOptions", ["Gated Community", "Corner Plot"], 2)}
            </section>
            <section className="replica-filter-group land-plot-group">
                <h4>Ownership</h4>
                {renderExtraChecks("ownership", ["Freehold", "Co-operative Society", "Leasehold", "Power of Attorney"], 2)}
            </section>
            <section className="replica-filter-group land-plot-group">
                <h4>Amenities</h4>
                {renderExtraChecks("plotAmenities", ["Swimming Pool", "Children's Play Area", "Club House", "Park"])}
            </section>
        </div>
    ) : !showPremiumFilters && isRentFullHouse ? (
        <div className="filter-content rent-filter-content">
            <div className="filter-reset-row"><button type="button" className="filter-reset-action" onClick={resetFilters}>↶ Reset</button></div>
            <section className="replica-filter-group">
                <h4>BHK Type</h4>
                <div className="bhk-button-grid">
                    {["1 RK", "1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK"].map((option) => (
                        <button type="button" key={option} className={`bhk-button ${draftBhkTypes.includes(option) ? "selected" : ""}`} onClick={() => toggleDraftBhk(option)}>{option}</button>
                    ))}
                </div>
            </section>
            <section className="replica-filter-group">
                <div className="price-heading"><h4>Rent Range</h4><span>₹ {rentFullPriceRange[0].toLocaleString("en-IN")} to ₹ {rentFullPriceRange[1] === 500000 ? "5 Lacs" : rentFullPriceRange[1].toLocaleString("en-IN")}</span></div>
                <div className="single-range"><input aria-label="Rent range" type="range" min="0" max="500000" step="5000" value={rentFullPriceRange[1]} onChange={(event) => setRentFullPriceRange([rentFullPriceRange[0], Number(event.target.value)])} /></div>
            </section>
            <section className="replica-filter-group">
                <h4>Visit properties within next 2 days <span className="new-badge-inline">New</span></h4>
                {renderExtraChecks("visit", ["Show properties where owner is hosting a visit"])}
            </section>
            <section className="replica-filter-group">
                <h4>Availability</h4>
                {renderExtraRadios("availability", ["Immediate", "Within 15 Days", "Within 30 Days", "After 30 Days"], 2)}
            </section>
            <section className="replica-filter-group">
                <h4>Preferred Tenants</h4>
                {renderExtraChecks("tenants", ["Family", "Company", "Bachelor Male", "Bachelor Female"], 2)}
            </section>
            <section className="replica-filter-group">
                <h4>Property Type</h4>
                {renderExtraChecks("rentPropertyType", ["Apartment", "Independent House/Villa", "Gated Community Villa", "Gated Societies"])}
            </section>
            <section className="replica-filter-group">
                <h4>Furnishing</h4>
                {renderExtraChecks("rentFurnishing", ["Full", "Semi", "None"], 3)}
            </section>
            <section className="replica-filter-group">
                <h4>Parking</h4>
                {renderExtraChecks("rentParking", ["2 Wheeler", "4 Wheeler"], 2)}
                {renderExtraChecks("leaseOnly", ["Show Only Lease Properties"])}
            </section>
        </div>
    ) : !showPremiumFilters && isRentPg ? (
        <div className="filter-content rent-filter-content">
            <div className="filter-reset-row"><button type="button" className="filter-reset-action" onClick={resetFilters}>↶ Reset</button></div>
            <section className="replica-filter-group">
                <h4>PG For</h4>
                {renderExtraRadios("pgFor", ["Male", "Female", "Anyone"], 3)}
            </section>
            <section className="replica-filter-group">
                <h4>Room Type</h4>
                {renderExtraChecks("pgRoom", ["Single Room", "Double Room", "Triple Room", "Four Room"], 2)}
            </section>
            <section className="replica-filter-group">
                <div className="price-heading"><h4>Rent Range</h4><span>₹ {rentPgPriceRange[0].toLocaleString("en-IN")} to ₹ {rentPgPriceRange[1] === 100000 ? "1 Lac" : rentPgPriceRange[1].toLocaleString("en-IN")}</span></div>
                <div className="single-range"><input aria-label="PG rent range" type="range" min="0" max="100000" step="1000" value={rentPgPriceRange[1]} onChange={(event) => setRentPgPriceRange([rentPgPriceRange[0], Number(event.target.value)])} /></div>
            </section>
            <section className="replica-filter-group">{renderExtraChecks("pgRemoveSeen", ["Remove Seen Properties"])}</section>
            <section className="replica-filter-group">
                <h4>Preferred For</h4>
                {renderExtraChecks("pgPreferred", ["Student", "Professional"], 2)}
            </section>
            <section className="replica-filter-group">
                <h4>Food Included</h4>
                {renderExtraChecks("pgFood", ["Breakfast", "Lunch", "Dinner"], 3)}
            </section>
            <section className="replica-filter-group">
                <h4>Show Only</h4>
                {renderExtraButtons("pgShowOnly", ["With Photos", "Attached Bathroom"], 2)}
            </section>
        </div>
    ) : !showPremiumFilters && isRentFlatmates ? (
        <div className="filter-content rent-filter-content">
            <div className="filter-reset-row"><button type="button" className="filter-reset-action" onClick={resetFilters}>↶ Reset</button></div>
            <section className="replica-filter-group">
                <h4>Room Type</h4>
                {renderExtraChecks("flatRoom", ["Shared Room", "Single Room"], 2)}
            </section>
            <section className="replica-filter-group">
                <h4>Tenant Type</h4>
                {renderExtraChecks("flatTenant", ["Male", "Female"], 2)}
            </section>
            <section className="replica-filter-group">
                <div className="price-heading"><h4>Rent Range</h4><span>₹ {rentFlatmatePriceRange[0].toLocaleString("en-IN")} to ₹ {rentFlatmatePriceRange[1] === 100000 ? "1 Lac" : rentFlatmatePriceRange[1].toLocaleString("en-IN")}</span></div>
                <div className="single-range"><input aria-label="Flatmate rent range" type="range" min="0" max="100000" step="1000" value={rentFlatmatePriceRange[1]} onChange={(event) => setRentFlatmatePriceRange([rentFlatmatePriceRange[0], Number(event.target.value)])} /></div>
            </section>
            <section className="replica-filter-group">
                <h4>Furnishing</h4>
                {renderExtraChecks("flatFurnishing", ["Full", "Semi", "None"], 3)}
            </section>
            <section className="replica-filter-group">
                <h4>Property Type</h4>
                {renderExtraChecks("flatPropertyType", ["Gated Societies", "Apartment", "Independent House/Villa", "Gated Community Villa"])}
            </section>
            <section className="replica-filter-group">
                <h4>Show Only</h4>
                {renderExtraButtons("flatShowOnly", ["Non Veg Allowed", "With Photos", "Gym"], 2)}
            </section>
            <section className="replica-filter-group">
                <h4>Remove Seen Properties <span className="new-badge-inline">New</span></h4>
                {renderExtraChecks("flatRemoveSeen", ["Remove Seen Properties"])}
            </section>
            <section className="replica-filter-group">
                <h4>Floors</h4>
                {renderExtraButtons("flatFloors", ["Ground", "1 to 3", "4 to 6", "7 to 9", "10 & above", "Custom"], 3)}
            </section>
            <section className="replica-filter-group">
                <h4>Parking</h4>
                {renderExtraChecks("flatParking", ["2 Wheeler", "4 Wheeler"], 2)}
            </section>
            <section className="replica-filter-group">
                <h4>Bathroom</h4>
                {renderExtraRadios("flatBathroom", ["1 or more", "2 or more", "3 or more"], 3)}
            </section>
        </div>
    ) : !showPremiumFilters && (isCommercialRent || isCommercialBuy) ? (
        <div className="filter-content commercial-filter-content">
            <div className="filter-reset-row"><button type="button" className="filter-reset-action" onClick={resetFilters}>↶ Reset</button></div>
            <section className="replica-filter-group">
                <h4>Property Type</h4>
                {renderExtraChecks("commercialPropertyType", ["Office Space", "Co-Working", "Shop", "Showroom", "Godown/Warehouse", "Industrial Shed", "Industrial Building", "Other business", "Restaurant/Cafe"], 2)}
            </section>
            <section className="replica-filter-group">
                <div className="price-heading">
                    <h4>{isCommercialRent ? "Rent Range" : "Price Range"}</h4>
                    <span>₹ {(isCommercialRent ? commercialRentPriceRange[0] : commercialBuyPriceRange[0]).toLocaleString("en-IN")} to ₹ {(isCommercialRent ? commercialRentPriceRange[1] : commercialBuyPriceRange[1]) === (isCommercialRent ? 10000000 : 1000000000) ? (isCommercialRent ? "1 Cr" : "100 Cr") : (isCommercialRent ? commercialRentPriceRange[1] : commercialBuyPriceRange[1]).toLocaleString("en-IN")}</span>
                </div>
                <div className="single-range">
                    <input aria-label="Commercial price range" type="range" min="0" max={isCommercialRent ? 10000000 : 1000000000} step={isCommercialRent ? 100000 : 1000000} value={isCommercialRent ? commercialRentPriceRange[1] : commercialBuyPriceRange[1]} onChange={(event) => isCommercialRent ? setCommercialRentPriceRange([0, Number(event.target.value)]) : setCommercialBuyPriceRange([0, Number(event.target.value)])} />
                </div>
            </section>
            {isCommercialRent && (
                <section className="replica-filter-group">
                    <div className="price-heading"><h4>Built Up Area (sq. ft.)</h4><span>{commercialAreaRange[0].toLocaleString("en-IN")} sq. ft. to {commercialAreaRange[1] === 100000 ? "1,00,000" : commercialAreaRange[1].toLocaleString("en-IN")} sq. ft.</span></div>
                    <div className="single-range"><input aria-label="Built up area" type="range" min="0" max="100000" step="500" value={commercialAreaRange[1]} onChange={(event) => setCommercialAreaRange([0, Number(event.target.value)])} /></div>
                </section>
            )}
            {!isCommercialRent && (
                <section className="replica-filter-group">
                    <div className="price-heading"><h4>Built Up Area (sq. ft.)</h4><span>{commercialAreaRange[0].toLocaleString("en-IN")} sq. ft. to {commercialAreaRange[1] === 100000 ? "1,00,000" : commercialAreaRange[1].toLocaleString("en-IN")} sq. ft.</span></div>
                    <div className="single-range"><input aria-label="Built up area" type="range" min="0" max="100000" step="500" value={commercialAreaRange[1]} onChange={(event) => setCommercialAreaRange([0, Number(event.target.value)])} /></div>
                </section>
            )}
            <section className="replica-filter-group">
                <h4>Furnishing</h4>
                {renderExtraChecks("commercialFurnishing", ["Full", "Semi", "None"], 3)}
            </section>
            <section className="replica-filter-group">
                <h4>Building Type</h4>
                {renderExtraChecks("commercialBuilding", ["Independent House", "Business Park", "Mall", "Standalone building", "Independent shop"], 2)}
            </section>
            <section className="replica-filter-group">
                <h4>Availability</h4>
                {renderExtraRadios("commercialAvailability", ["Immediate", "Within 15 Days", "Within 30 Days", "After 30 Days"], 2)}
            </section>
            <section className="replica-filter-group">
                <h4>Parking</h4>
                {renderExtraChecks("commercialParking", ["Public", "Reserved"], 2)}
            </section>
        </div>
    ) : !showPremiumFilters ? (
        /* Existing Buy - Full House filters */
        <div className="filter-content">
            <div className="filter-reset-row">
                <button type="button" className="filter-reset-action" onClick={resetFilters}>↶ Reset</button>
            </div>
            <section className="replica-filter-group">
                <h4>BHK Type</h4>
                <div className="bhk-button-grid">
                    {["1 RK", "1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK"].map((option) => (
                        <button type="button" key={option} className={`bhk-button ${draftBhkTypes.includes(option) ? "selected" : ""}`} onClick={() => toggleDraftBhk(option)}>{option}</button>
                    ))}
                </div>
            </section>
            <section className="replica-filter-group builder-option">
                <label className="square-check">
                    <input type="checkbox" checked={draftNewBuilderProjects} onChange={(event) => setDraftNewBuilderProjects(event.target.checked)} />
                    <span className="custom-checkbox"></span><span>New Builder Projects</span>
                </label>
                <span className="offer-badge">Offer</span>
            </section>
            <section className="replica-filter-group price-group">
                <div className="price-heading"><h4>Price Range</h4><span>₹ {draftPriceRange[0].toLocaleString("en-IN")} to {draftPriceRange[1] === 100000000 ? "10 Cr" : `₹ ${draftPriceRange[1].toLocaleString("en-IN")}`}</span></div>
                <div className="double-slider">
                    <div className="slider-track"></div>
                    <div className="slider-selected" style={{ left: `${draftPriceRange[0] / 100000000 * 100}%`, right: `${100 - draftPriceRange[1] / 100000000 * 100}%` }}></div>
                    <input aria-label="Minimum price" type="range" min="0" max="100000000" step="50000" value={draftPriceRange[0]} onChange={(event) => setDraftPriceRange((previous) => [Math.min(Number(event.target.value), previous[1] - 50000), previous[1]])} />
                    <input aria-label="Maximum price" type="range" min="0" max="100000000" step="50000" value={draftPriceRange[1]} onChange={(event) => setDraftPriceRange((previous) => [previous[0], Math.max(Number(event.target.value), previous[0] + 50000)])} />
                </div>
            </section>
            <section className="replica-filter-group">
                <h4>Property Status</h4>
                {renderExtraRadios("buyStatus", ["Under Construction", "Ready"], 1)}
            </section>
            <section className="replica-filter-group">
                <h4>Furnishing</h4>
                {renderExtraChecks("buyFurnishing", ["Full", "Semi", "None"], 3)}
            </section>
            <section className="replica-filter-group property-category-group">
                <h4>Property Type</h4>
                {renderExtraChecks("buyPropertyType", ["Apartment", "Independent House/Villa", "Gated Community Villa", "Standalone Building"])}
            </section>
        </div>
    ) : (
        <div className="premium-filter-content"><h4>Premium Filters</h4><p>Explore additional property filters here.</p></div>
    )}
</aside>


        <section className="results-section">
        
            <div className="results-columns">

                {/* MIDDLE COLUMN */}
                <div className="results-main-column">

                    <div className="results-header">
                        <div>
                            <div className="breadcrumbs">
                                <Link to="/">Home</Link>
                                <span>›</span>
                                <span>{type}</span>
                                <span>›</span>
                                <span>{city}</span>


                                {location && (
                                    <>
                                        <span>›</span>
                                        <span>{location}</span>
                                    </>
                                )}
                            </div>

                            <h1>{heading} in {location || city}</h1>

                            <p className="results-count">
                                {loading
                                    ? "Finding properties..."
                                    : `${sortedProperties.length} properties found`}
                            </p>
                        </div>

                        <label className="sort-control">
                            <span>Sort by</span>
                            <select
                                value={sortBy}
                                onChange={(event) => setSortBy(event.target.value)}
                            >
                                <option value="relevance">Relevance</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="newest">Newest First</option>
                            </select>
                        </label>
                    </div>
                        {loading && (
                            <div className="listing-message">
                                <div className="loading-spinner" />
                                <p>Loading properties for you...</p>
                            </div>
                        )}

                        {!loading && error && (
                            <div className="listing-message error-message">
                                <h3>Unable to load properties</h3>
                                <p>{error}</p>

                                <button
                                    type="button"
                                    onClick={() => window.location.reload()}
                                >
                                    Try again
                                </button>
                            </div>
                        )}

                        {!loading &&
                            !error &&
                            sortedProperties.length === 0 && (
                                <div className="listing-message empty-state">
                                    <div className="empty-icon">⌂</div>
                                    <h3>No properties found</h3>

                                    <p>
                                        Try a different locality or remove
                                        some search filters.
                                    </p>

                                    <Link to="/" className="outline-action">
                                        Modify Search
                                    </Link>
                                </div>
                            )}

                        {!loading &&
                            !error &&
                            sortedProperties.length > 0 && (
                                <div className="property-listing-groups">
                                    <div className="property-listing-main">
                                        <div className="properties-grid">
                                            {sortedProperties.map((property, index) => {
                                            const id = getProperty(
                                                property,
                                                "_id",
                                                "id",
                                                "pk"
                                            );

                                            const title = getProperty(
                                                property,
                                                "title",
                                                "propertyTitle",
                                                "property_name",
                                                "name",
                                                "apartmentType"
                                            );
                                        // First get the image uploaded to Cloudinary
                                        const uploadedImage = Array.isArray(property.images)
                                            ? property.images.find((item) => item?.url)?.url
                                            : "";

                                        // Keep support for old image fields
                                        const oldImage = getProperty(
                                            property,
                                            "image",
                                            "imageUrl",
                                            "image_url"
                                        );

                                        const image = uploadedImage ||
                                            (Array.isArray(oldImage) ? oldImage[0] : oldImage) ||
                                            "";

                                            const price = Number(
                                                getProperty(
                                                    property,
                                                    "price",
                                                    "amount"
                                                ) || 0
                                            );

                                            const propertyLocation =
                                                getProperty(
                                                    property,
                                                    "location",
                                                    "locality",
                                                    "address"
                                                );

                                            const propertyCity =
                                                getProperty(property, "city");

                                            const bhk = getProperty(
                                                property,
                                                "bhk",
                                                "bhkType",
                                                "bhk_type"
                                            );

                                            const status = getProperty(
                                                property,
                                                "propertyStatus",
                                                "property_status",
                                                "status"
                                            );

                                            const cardId = String(
                                                id || title || index
                                            );

                                            const images = property.images?.length
                                            ? property.images.map((img) => img.url).filter(Boolean)
                                            : [];

                                            const description = getProperty(
                                                property,
                                                "description"
                                            );

                                            const detailsLink = id
                                                ? `/property/${id}`
                                                : "#";

                                            const area = getProperty(property, "area", "builtUpArea", "builtupArea", "sqft");
                                            const bathrooms = getProperty(property, "bathrooms", "bathroom");
                                            const furnishing = getProperty(property, "furnishing");
                                            const apartmentType = getProperty(property, "apartmentType", "propertyType");
                                            const facing = getProperty(property, "facing");
                                            const parking = getProperty(property, "parking", "parkingType");
                                            const pricePerSqft = area && price
                                                ? Math.round(price / Number(String(area).replace(/[^0-9.]/g, "")))
                                                : null;

                                                return (
                                                <article className="property-card" key={cardId}>
                                                    <div className="property-card-heading">
                                                        <div className="property-heading-copy">
                                                            <Link
                                                                to={detailsLink}
                                                                className="property-title"
                                                                onClick={(event) => {
                                                                    if (!id) event.preventDefault();
                                                                }}
                                                            >
                                                                {bhk ? `${bhk} ` : ""}
                                                                {title || "Residential Property"}
                                                                {type === "Rent" ? " For Rent" : type === "Commercial" ? " For Rent" : " For Sale"}
                                                            </Link>
                                                            <p className="property-location">
                                                                {[
                                                                    propertyLocation,
                                                                    propertyCity
                                                                ].filter(Boolean).join(", ")}
                                                            </p>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            className={`favorite-button ${favorites.includes(cardId) ? "is-favorite" : ""}`}
                                                            aria-label={favorites.includes(cardId) ? "Remove from favorites" : "Add to favorites"}
                                                            onClick={() => toggleFavorite(property, cardId, type, adType)}
                                                        >
                                                            {favorites.includes(cardId) ? "♥" : "♡"}
                                                        </button>
                                                    </div>

                                                    <div className="property-price-row">
                                                        <div className="price-metric">
                                                            <strong>₹{price.toLocaleString("en-IN")}</strong>
                                                            {pricePerSqft ? <span>₹{pricePerSqft.toLocaleString("en-IN")} per sq.ft.</span> : <span>{type === "Rent" ? "Monthly rent" : "Listed price"}</span>}
                                                        </div>
                                                        <div className="price-metric">
                                                            <strong>{area ? `${area} sqft` : "—"}</strong>
                                                            <span>{area ? "Area" : "Area not provided"}</span>
                                                        </div>
                                                        <div className="price-metric">
                                                            <strong>{bhk || "—"}</strong>
                                                            <span>Configuration</span>
                                                        </div>
                                                    </div>

                                                    <div className="property-card-main">
                                                        <Link
                                                            to={detailsLink}
                                                            className="property-image-link"
                                                            onClick={(event) => {
                                                                if (!id) event.preventDefault();
                                                            }}
                                                        >
                                                            <div className="property-image">
                                                                {images.length > 0 ? (
                                                                <img
                                                                    src={images[imageIndexes[cardId] || 0]}
                                                                    alt={title || "Property"}
                                                                    onClick={() => {
                                                                        setImageIndexes((prev) => ({
                                                                            ...prev,
                                                                            [cardId]: ((prev[cardId] || 0) + 1) % images.length
                                                                        }));
                                                                    }}
                                                                />
                                                            ) : (
                                                                <div className="image-placeholder">
                                                                    <span>Property image coming soon</span>
                                                                </div>
                                                            )}
                                                                <span className="image-tag">
                                                                    {type === "Rent" ? "For Rent" : type === "Commercial" ? "For Rent" : "For Sale"}
                                                                </span>
                                                            </div>
                                                        </Link>

                                                        <div className="property-specifications">
                                                            <div className="property-spec">
                                                                <span className="spec-icon">
                                                                    <ExploreOutlinedIcon
                                                                    sx={{
                                                                        fontSize: 24,
                                                                        color: "grey"
                                                                    }}
                                                                    />
                                                                </span>
                                                                <div><strong>{facing || "—"}</strong><span>Facing</span></div>
                                                            </div>
                                                            <div className="property-spec">
                                                                <span className="spec-icon">⌂</span>
                                                                <div><strong>{apartmentType || "Apartment"}</strong><span>Property Type</span></div>
                                                            </div>
                                                            <div className="property-spec">
                                                                <span className="spec-icon">▤</span>
                                                                <div><strong>{bathrooms || "—"}</strong><span>Bathrooms</span></div>
                                                            </div>
                                                            <div className="property-spec">
                                                                <span className="spec-icon">Ⓟ</span>
                                                                <div><strong>{parking || "—"}</strong><span>Parking</span></div>
                                                            </div>
                                                            {furnishing && (
                                                                <div className="property-spec">
                                                                    <span className="spec-icon">▦</span>
                                                                    <div><strong>{furnishing}</strong><span>Furnishing</span></div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {description && <p className="property-description">{description}</p>}

                                                    <div className="property-card-footer">
                                                        <span className="verified-label">✓ Property listing {status ? ` · ${status}` : ""}</span>
                                                   <button
                                                        type="button"
                                                        className="details-button"
                                                        onClick={() => handleGetOwnerDetails(property)}
                                                    >
                                                        Get Owner Details
                                                    </button>
                                                    </div>
                                                </article>
                                            );
                                            })}

                                         </div>
                                        </div>
                                    </div>
                           
                            )}
                </div>

                {/* RIGHT SIDE: Quick Links */}
                <div className="quick-links-column">
                    <div className="quick-links-repeat">
                        {renderQuickLinksSidebar(0)}
                    </div>
                </div>
            </div>
                    </section>
                </div>
            </main>
        </div>

{showSubscriptionPlans && (
    <div className="subscription-overlay">

        <div className="subscription-modal">

            <button
                className="subscription-close"
                onClick={() => setShowSubscriptionPlans(false)}
            >
                ×
            </button>

            {/* Small contact limit notification */}
            <div className="contact-limit-notice">

                <div className="contact-notice-icon">
                    !
                </div>

                <div className="contact-notice-content">
                    <strong>
                        Explore Plans for further details /
                        Your contact limit has been reached!
                    </strong>

                    <p>
                        Want to connect with more property owners?
                        Choose a plan now or explore the plans below
                        for further details.
                    </p>
                </div>

            </div>

            <div className="subscription-title">
                Choose a plan and{" "}
                <span>SAVE THOUSANDS</span> on brokerage.
            </div>

            {/* Three subscription plans */}
            <div className="subscription-plans">

                {plans.map((plan) => (
                    <div
                        key={plan.id}
                        className={`subscription-card ${
                            plan.featured ? "featured-plan" : ""
                        }`}
                        style={{ "--plan-color": plan.color }}
                    >

                        <div className="plan-header">
                            <span>{plan.name}</span>

                            <div className="plan-price">
                                <strong>
                                    ₹{plan.price.toLocaleString("en-IN")}
                                </strong>

                                <small>+18% GST</small>
                            </div>
                        </div>

                        <div className="plan-subtitle">
                            {plan.subtitle}
                        </div>

                        {plan.expert && (
                            <div className="expert-description">

                                <div className="expert-avatar">
                                    👨🏻‍💼
                                </div>

                                <div>
                                    <strong>
                                        Dedicated Property Expert
                                    </strong>

                                    <ul>
                                        <li>
                                            Negotiates to get you the BEST
                                            PRICE for the property
                                        </li>

                                        <li>FREE Loan Assistance</li>

                                        <li>
                                            Finds you the BEST PROPERTY and
                                            schedules property visits
                                        </li>

                                        <li>
                                            FREE Interior Consultation and
                                            Design Inspection after you
                                            finalise your property
                                        </li>
                                    </ul>
                                </div>

                            </div>
                        )}

                        <div className="plan-features">

                            {plan.features.map(([label, value]) => (
                                <div className="plan-feature" key={label}>

                                    <span>{label}</span>

                                    {value === true ? (
                                        <span className="feature-check">
                                            ✓
                                        </span>
                                    ) : (
                                        <strong>{value}</strong>
                                    )}

                                </div>
                            ))}

                        </div>

                        <button
                            className="subscribe-button"
                            onClick={() => subscribe(plan)}
                        >
                            Subscribe
                        </button>

                        {plan.id === "expert" && (
                            <small className="cashback-note">
                                *100% Cashback T&amp;C
                            </small>
                        )}

                    </div>
                ))}

            </div>

        </div>

    </div>
)}

      </>  
    );
}

export default Properties;
