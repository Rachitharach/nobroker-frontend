import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./PostProperty.css";
import "./PostProperty-dashboard.css";
import api from "../api/axios";
import ResidentialRent from "./ResidentialRent";
import ResidentialResale from "./ResidentialResale";
import PgHostel from "./PgHostel";
import ResidentialFlatmates from "./Flatmates"
import CommercialRent from "./CommercialRent";
import CommercialResale from "./CommercialResale";
import LandPlot from "./LandPlot";

const adOptions = {
    Residential: ["Rent", "Resale", "PG/Hostel", "Flatmates"],
    Commercial: ["Rent", "Resale"],
    "Land/Plot": ["Resale"],

};



const cities = [

    "Bangalore",

    "Chennai",

    "Mumbai",

    "Pune",

    "Hyderabad",

    "Gurgaon",

    "Noida",

];



const listingFilters = [

    ["All", "All"],

    ["Rent", "Rent"],

    ["Sale", "Sale"],

    ["Commercial-Rent", "Commercial Rent"],

    ["Commercial-Sale", "Commercial Sale"],

    ["PG-Hostel", "PG / Hostel"],

    ["Flatmates", "Flatmates"],

    ["Land-Plot", "Land / Plot"],

];



const propertyCategories = [

    {

        heading: "Flats for Sale in Bangalore",

        links: [

            "Koramangala",

            "Marathahalli",

            "HSR Layout",

            "Whitefield",

            "Indira Nagar",

            "Bellandur",

            "Chandra Layout",

            "J. P. Nagar",

            "BTM Layout",

            "Jayanagar",

        ].map((area) => `Flats for Sale in ${area}`),

    },

    {

        heading: "Flats for Sale in Mumbai",

        links: [

            "Andheri West",

            "Andheri East",

            "Malad West",

            "Navi Mumbai",

            "Powai",

            "Thane West",

            "Mira Road East",

            "Kharghar",

            "Kandivali East",

            "Bandra West",

        ].map((area) => `Flats for Sale in ${area}`),

    },

    {

        heading: "Flats for Sale in Chennai",

        links: [

            "Velachery",

            "Thiruvanmiyur",

            "Madipakkam",

            "Thoraipakkam",

            "Sholinganallur",

            "Medavakkam",

            "Mylapore",

            "Adyar",

            "T Nagar",

            "Perungudi",

        ].map((area) => `Flats for Sale in ${area}`),

    },

    {

        heading: "Flats for Sale in Pune",

        links: [

            "Wakad",

            "Kharadi",

            "Baner",

            "Hadapsar",

            "Aundh",

            "Kothrud",

            "Pimple Saudagar",

            "Viman Nagar",

            "Pimpri",

            "Hinjewadi",

        ].map((area) => `Flats for Sale in ${area}`),

    },

    {

        heading: "Flats for Sale in Gurgaon",

        links: [

            "1 BHK Flats in Gurgaon",

            "2 BHK Flats in Gurgaon",

            "3 BHK Flats in Gurgaon",

            "4 BHK Flats in Gurgaon",

            "4+ BHK Flats in Gurgaon",

            "Fully Furnished Flats in Gurgaon",

            "Semi Furnished Flats in Gurgaon",

            "Unfurnished Flats in Gurgaon",

            "Independent Floor for Sale in Gurgaon",

            "Independent Houses For Sale in Gurgaon",

        ],

    },

];



const buyServices = [

    "Property Legal Services",

    "Interiors",

    "Sale Agreement",

    "NoBroker For NRI's",

    "New Builder Project",

    "Home Loan EMI Calculator",

    "Home Loan Balance Transfer",

    "Home Loan Eligibility Calculator",

    "Apply Home Loan",

    "Compare Home Loan Interest",

    "Property Buyers Forum",

    "Property Buyers Guide",

    "Property Seller Guide",

    "Home Loan Guide",

    "Home Loan Queries",

    "Home Renovation Guide",

    "Home Renovation Queries",

    "Interior Design Tips",

    "Interior Design Queries",

    "NRI RealEstate Guide",

    "NRI RealEstate Queries",

    "Realestate Vastu Guide",

    "Personal Loan Guide",

    "Personal Loan Queries",

    "Bill Payment Guide",

    "Realestate Legal Guide",

    "Realestate Legal Queries",

    "e-AASTHI BBMP",

    "Due Diligence Service",

];



const rentServices = [

    "Rental Agreement",

    "Pay Tuition Fee",

    "Refer and Earn",

    "Packers and Movers",

    "Property Management in India",

    "Home Services Questions",

    "Rent Services Questions",

    "Rent Calculator",

    "Property Rental Guide",

    "Landlord Guide",

    "Tenant Guide",

    "Packers and Movers Guide",

    "Packers and Movers queries",

    "Home Services",

    "Home Services Queries",

    "Painting Services",

    "Home Painting Guide",

    "Home Painting Queries",

    "Cleaning Services",

    "Kitchen Cleaning Services",

    "Sofa Cleaning Services",

    "Bathroom Cleaning Services",

    "Full House Cleaning Services",

    "Home Cleaning Guide",

    "Home Cleaning Queries",

    "AC Services",

    "Carpentry Services",

    "Carpentry Services Queries",

    "Electrician Services",

    "Electrician Services Queries",

    "Plumbing Services",

    "Plumbing Services Queries",

    "Lease Agreement",

    "Notary",

    "Notary Advocate",

    "Notary Affidavit",

];



function PostProperty() {

    const navigate = useNavigate();
    const location = useLocation();

    const [loggedInUser, setLoggedInUser] = useState(() => {

        try {

            return JSON.parse(localStorage.getItem("user") || "null");

        } catch {

            return null;

        }

    });



    const [showPostForm, setShowPostForm] = useState(
        () => location.state?.showPostForm || false
    );

    const [activeOnly, setActiveOnly] = useState(false);
    const [selectedListingFilter, setSelectedListingFilter] =  useState("All");
    const [started, setStarted] = useState(false);
    const [showPropertyDetails, setShowPropertyDetails] = useState(false);

    const [myProperties, setMyProperties] = useState([]);
    const [loadingProperties, setLoadingProperties] = useState(true);
    const [propertiesError, setPropertiesError] = useState("");

    // Stores the ID of the property currently being edited
    const [editingPropertyId, setEditingPropertyId] = useState(null);

            
        useEffect(() => {
            const token = localStorage.getItem("token");

            if (!token) {
                setMyProperties([]);
                setLoadingProperties(false);
                return;
            }

            setLoadingProperties(true);
            setPropertiesError("");

            api.get("/api/post-properties/my-listings")
                .then((response) => {
                    setMyProperties(response.data.properties || []);
                })
                .catch((error) => {
                    console.error("Failed to fetch my properties:", error);

                    setPropertiesError(
                        error.response?.data?.message ||
                        "Could not load your properties. Please try again."
                    );
                })
                .finally(() => {
                    setLoadingProperties(false);
                });
        }, []);




        const [propertyDetails, setPropertyDetails] = useState({
            apartmentType: "",
            bhkType: "",
            furnishing: "",
            commercialType: "",
            plotArea: "",
            plotType: "",

            //fields for PG and Flatmates
           pgType: "",
            roomTypes: [],
            sharingType: "",

            location: "",
            address: "",
            area: "",
            bathrooms: "",
            floor: "",
            availableFrom: "",
            price: "",
            description: "",
            images: [],


        });




        const [propertyDetailsErrors, setPropertyDetailsErrors] = useState({});

        const [whatsapp, setWhatsapp] = useState(
            () => location.state?.whatsapp ?? true
        );

        const [propertyType, setPropertyType] = useState(
            () => location.state?.propertyType || "Residential"
        );

        const [adType, setAdType] = useState(
            () => location.state?.adType || "Rent"
        );

        const [form, setForm] = useState(() =>
            location.state?.postPropertyForm || {
                name: "",
                email: "",
                mobile: "",
                city: "Bangalore",
            }
        );
    const [submitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState({});



    // Keep the component synchronized with login/logout.

    useEffect(() => {
        const syncUser = () => {
            try {
                setLoggedInUser(
                    JSON.parse(localStorage.getItem("user") || "null")
                );
            } catch {
                setLoggedInUser(null);
            }
        };

        window.addEventListener("auth-change", syncUser);
        window.addEventListener("storage", syncUser);

        return () => {
            window.removeEventListener("auth-change", syncUser);
            window.removeEventListener("storage", syncUser);

        };

    }, []);

    const filteredProperties = myProperties.filter((property) => {
    const category = (property.category || "").toLowerCase();
    const listingType = (property.listingType || "").toLowerCase();

    // Only Active filter
    if (activeOnly && property.isActive === false) {
        return false;
    }

    switch (selectedListingFilter) {
        case "All":
            return true;

        case "Rent":
            return category === "residential" &&
                listingType === "rent";

        case "Sale":
            return category === "residential" &&
                listingType === "resale";

        case "Commercial-Rent":
            return category === "commercial" &&
                listingType === "rent";

        case "Commercial-Sale":
            return category === "commercial" &&
                (listingType === "resale" || listingType === "lease");

        case "PG-Hostel":
            return category === "residential" &&
                listingType === "pg/hostel";

        case "Flatmates":
            return category === "residential" &&
                listingType === "flatmates";

        case "Land-Plot":
            return category === "land/plot";

        default:
            return true;
    }
});


    const updateField = (event) => {
        const { name, value } = event.target;
        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: "",
        }));
    };



    const changePropertyType = (type) => {

        setPropertyType(type);

        setAdType(adOptions[type][0]);

    };



            const updatePropertyDetail = (event) => {
                const { name, value } = event.target;

                setPropertyDetails((previous) => ({
                    ...previous,
                    [name]: value,
                }));

                setPropertyDetailsErrors((previous) => ({
                    ...previous,
                    [name]: "",
                }));
            };



        const handleContinue = (event) => {
            event.preventDefault();

            // Check whether the user is logged in
            const token = localStorage.getItem("token");
            const user = localStorage.getItem("user");

            if (!token || !user) {
                navigate("/login", {
                    state: {
                        from: "/post-property",
                        returnState: {
                            showPostForm: true,
                            postPropertyForm: form,
                            propertyType,
                            adType,
                            whatsapp,
                        },
                    },
                });

                return;
            }

            // Validate contact details
            const nextErrors = {};

            if (!form.name.trim()) {
                nextErrors.name = "Please enter your name.";
            }

            if (!form.email.trim()) {
                nextErrors.email = "Please enter your email.";
            } else if (
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
            ) {
                nextErrors.email = "Please enter a valid email address.";
            }

            if (!/^\d{10}$/.test(form.mobile)) {
                nextErrors.mobile = "Enter a valid 10-digit mobile number.";
            }

            if (!form.city) {
                nextErrors.city = "Please select a city.";
            }

            setErrors(nextErrors);

        if (Object.keys(nextErrors).length === 0) {
            setStarted(false);
            setShowPropertyDetails(true);
        }
        };



    const handlePostNow = () => {

        const user = loggedInUser || {};



        setForm((previous) => ({

            ...previous,

            name: user.name || previous.name,

            email: user.email || previous.email,

            mobile:

                user.phone

                    ?.replace(/^\+?91/, "")

                    .replace(/\D/g, "")

                    .slice(-10) || previous.mobile,

        }));



        setShowPostForm(true);

        setStarted(false);



        window.scrollTo({

            top: 0,

            behavior: "smooth",

        });

    };



    const handleFreePosting = () => {

        setShowPostForm(true);

        setStarted(false);



        window.scrollTo({

            top: 0,

            behavior: "smooth",

        });

    };


        const handleEditProperty = (property) => {
            console.log("Editing property:", property);

            // Store the existing MongoDB ID
            setEditingPropertyId(property._id);

            // Restore property category and advertisement type
            setPropertyType(property.category || "Residential");
            setAdType(property.listingType || "Rent");

            // Restore contact details
            setForm((previous) => ({
                ...previous,
                name: property.contact?.name || property.name || "",
                email: property.contact?.email || property.email || "",
                mobile:
                    property.contact?.mobile ||
                    property.contact?.phone ||
                    property.mobile ||
                    "",
                city: property.city || "Bangalore",
            }));

         

            // Clear all property input fields
setPropertyDetails({
    apartmentType: property.apartmentType || "",
    bhkType: property.bhkType || "",
    furnishing: property.furnishing || "",
    commercialType: property.commercialType || "",
    plotArea: property.plotArea || "",
    plotType: property.plotType || "",

    pgType: property.pgType || "",
    roomTypes: property.roomTypes || [],
    sharingType: property.sharingType || "",

    location: property.location || "",
    address: property.address || "",
    area: property.area || "",
    bathrooms: property.bathrooms || "",
    floor: property.floor || "",
    availableFrom: property.availableFrom || "",
    price: property.price || "",
    expectedPrice: property.expectedPrice || "",
    description: property.description || "",

    images: []
});

            // Clear previous validation errors
            setErrors({});
            setPropertyDetailsErrors({});

            // Open the property form directly
            setStarted(false);
            setShowPostForm(true);
            setShowPropertyDetails(true);

            // Scroll to the top
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        };

    const handlePropertyDetailsContinue = () => {
        console.log("handlePropertyDetailsContinue called");
    const nextErrors = {};

    if (!propertyDetails.location.trim()) {
        nextErrors.location = "Enter the locality or area.";
    }

    if (!propertyDetails.address.trim()) {
        nextErrors.address = "Enter the property address.";
    }

        if (propertyType === "Land/Plot") {
            if (
                !propertyDetails.plotArea ||
                Number(propertyDetails.plotArea) <= 0
            ) {
                nextErrors.plotArea = "Enter a valid plot area.";
            }
        } else {
            if (
                !propertyDetails.area ||
                Number(propertyDetails.area) <= 0
            ) {
                nextErrors.area = "Enter a valid property area.";
            }
        }

        const expectedPrice =
            propertyType === "Commercial" && adType === "Resale"
                ? propertyDetails.expectedPrice
                : propertyDetails.price;

        if (
            !expectedPrice ||
            Number(expectedPrice) <= 0
        ) {
            nextErrors.price = "Enter a valid expected price.";
        }


    if (!propertyDetails.description.trim()) {
        nextErrors.description = "Enter a property description.";
    }

    if (
        propertyType === "Residential" &&
        (adType === "Rent" || adType === "Resale")
    ) {
        if (!propertyDetails.apartmentType) {
            nextErrors.apartmentType = "Select an apartment type.";
        }

        if (!propertyDetails.bhkType) {
            nextErrors.bhkType = "Select the BHK type.";
        }
    }

    if (propertyType === "Residential" && adType === "PG/Hostel") {
        if (!propertyDetails.pgType) {
            nextErrors.pgType = "Select a PG type.";
        }

        if (propertyDetails.roomTypes.length === 0) {
            nextErrors.roomTypes = "Select at least one room type.";
        }
    }

    if (propertyType === "Residential" && adType === "Flatmates") {
        if (!propertyDetails.apartmentType) {
            nextErrors.apartmentType = "Select an accommodation type.";
        }

        if (!propertyDetails.sharingType) {
            nextErrors.sharingType = "Select a sharing type.";
        }
    }


    if (
        propertyType === "Commercial" &&
        !propertyDetails.commercialType
    ) {
        nextErrors.commercialType = "Select a commercial property type.";
    }

    if (propertyType === "Land/Plot") {

        if (!propertyDetails.plotType) {
            nextErrors.plotType = "Select a plot type.";
        }
    }

    // setPropertyDetailsErrors(nextErrors);

    // if (Object.keys(nextErrors).length > 0) {
    //     return;
    // }

    setPropertyDetailsErrors(nextErrors);

console.log("VALIDATION ERRORS:", nextErrors);

if (Object.keys(nextErrors).length > 0) {
    console.log("Submission stopped because of validation errors");
    return;
}

console.log("Validation passed. Preparing API request...");

    // Phase 1: Check that the frontend has collected valid details.

        // Prepare property details
        const payload = {
            category: propertyType,
            listingType: adType,
            city: form.city,

            contact: {
                name: form.name,
                email: form.email,
                mobile: form.mobile,
            },

            ...propertyDetails,

            area: propertyDetails.area
                ? Number(propertyDetails.area)
                : undefined,

            plotArea: propertyDetails.plotArea
                ? Number(propertyDetails.plotArea)
                : undefined,

            bathrooms: propertyDetails.bathrooms
                ? Number(propertyDetails.bathrooms)
                : undefined,

            price: Number(expectedPrice),
        };

        // Create FormData
        const formData = new FormData();

        // Send property details as JSON
        const { images, ...propertyData } = payload;

        formData.append("propertyData", JSON.stringify(propertyData));

        // Send each selected image separately
        (images || []).forEach((file) => {
            formData.append("images", file);
        });

        console.log("Property data:", propertyData);
        console.log("Selected images:", images);

        setSubmitting(true);

        // Create or update property
        const request = editingPropertyId
            ? api.put(
                `/api/post-properties/${editingPropertyId}`,
                formData
            )
            : api.post(
                "/api/post-properties",
                formData
            );

        request
            .then((response) => {
                const savedProperty = response.data.property;

                console.log("Saved property:", savedProperty);

                if (editingPropertyId) {
                    setMyProperties((previous) =>
                        previous.map((item) =>
                            item._id === editingPropertyId
                                ? savedProperty
                                : item
                        )
                    );

                    alert("Property updated successfully!");
                } else {
                    setMyProperties((previous) => [
                        savedProperty,
                        ...previous,
                    ]);

                    alert(
                        response.data.message ||
                        "Property posted successfully!"
                    );
                }

                setEditingPropertyId(null);
                setShowPostForm(false);
                setShowPropertyDetails(false);
                setStarted(false);
            })
            .catch((error) => {
                console.error("Save property error:", error);

                alert(
                    error.response?.data?.message ||
                    error.message ||
                    "Failed to save property."
                );
            })
            .finally(() => {
                setSubmitting(false);
            });
        };


    const isResidentialRent =
        propertyType === "Residential" && adType === "Rent";


if (showPropertyDetails && isResidentialRent) {
    return (
        <ResidentialRent
            propertyDetails={propertyDetails}
            updatePropertyDetail={updatePropertyDetail}
            propertyDetailsErrors={propertyDetailsErrors}
            onContinue={handlePropertyDetailsContinue}
            submitting={submitting}
        />
    );
}

const isResidentialResale =
    propertyType === "Residential" && adType === "Resale";

if (showPropertyDetails && isResidentialResale) {
    return (
        <ResidentialResale
            propertyDetails={propertyDetails}
            updatePropertyDetail={updatePropertyDetail}
            propertyDetailsErrors={propertyDetailsErrors}
            onContinue={handlePropertyDetailsContinue}
            submitting={submitting}
        />
    );
}

const isResidentialPg =
    propertyType === "Residential" && adType === "PG/Hostel";

if (showPropertyDetails && isResidentialPg) {
    return (
        <PgHostel
            propertyDetails={propertyDetails}
            updatePropertyDetail={updatePropertyDetail}
            propertyDetailsErrors={propertyDetailsErrors}
            onContinue={handlePropertyDetailsContinue}
            submitting={submitting}
            city={form.city}
            updateCity={(value) =>
                setForm((previous) => ({
                    ...previous,
                    city: value,
                }))
            }
        />
    );
}

const isResidentialFlatmates =
    propertyType === "Residential" && adType === "Flatmates";

if (showPropertyDetails && isResidentialFlatmates) {
    return (
        <ResidentialFlatmates
            propertyDetails={propertyDetails}
            updatePropertyDetail={updatePropertyDetail}
            propertyDetailsErrors={propertyDetailsErrors}
            onContinue={handlePropertyDetailsContinue}
            submitting={submitting}
            city={form.city}
            updateCity={(value) =>
                setForm((previous) => ({
                    ...previous,
                    city: value,
                }))
            }
        />
    );
}

const isCommercialRent =
    propertyType === "Commercial" && adType === "Rent";

if (showPropertyDetails && isCommercialRent) {
    return (
        <CommercialRent
            propertyDetails={propertyDetails}
            updatePropertyDetail={updatePropertyDetail}
            propertyDetailsErrors={propertyDetailsErrors}
            onContinue={handlePropertyDetailsContinue}
            submitting={submitting}
        />
    );
}
const isCommercialResale =
    propertyType === "Commercial" && adType === "Resale";

if (showPropertyDetails && isCommercialResale) {
    return (
        <CommercialResale
            propertyDetails={propertyDetails}
            updatePropertyDetail={updatePropertyDetail}
            propertyDetailsErrors={propertyDetailsErrors}
            onContinue={handlePropertyDetailsContinue}
            submitting={submitting}
        />
    );
}


const isLandPlotResale =
    propertyType === "Land/Plot" && adType === "Resale";

if (showPropertyDetails && isLandPlotResale) {
    return (
        <LandPlot
            propertyDetails={propertyDetails}
            updatePropertyDetail={updatePropertyDetail}
            propertyDetailsErrors={propertyDetailsErrors}
            onContinue={handlePropertyDetailsContinue}
            submitting={submitting}
        />
    );
}

    return (

        <div className={`post-property-root ${showPropertyDetails ? "property-details-mode" : ""}`}>
            <style>{`
                .property-details-mode .post-property-heading,
                .property-details-mode .listing-sidebar,
                .property-details-mode .listing-help,
                .property-details-mode .listing-benefits,
                .property-details-mode .how-it-works,
                .property-details-mode .listing-description,
                .property-details-mode .property-section,
                .property-details-mode .nobroker-services,
                .property-details-mode .property-actions,
                .property-details-mode .footer {
                    display: none !important;
                }

                .property-details-mode .listing-panel {
                    grid-template-columns: minmax(0, 1fr) !important;
                    display: grid;
                    width: 100%;
                    max-width: 100%;
                    margin: 0 auto;
                }

                .property-details-mode .listing-main {
                    width: 100%;
                    max-width: 900px;
                    margin: 24px auto;
                }

                .property-details-mode .property-details-form {
                    width: 100%;
                    box-sizing: border-box;
                }
            `}</style>

            {/* TOP SECTION: DASHBOARD OR POSTING FORM */}

        {loggedInUser && !showPostForm ? (

                /* LOGGED-IN DASHBOARD */
            <div className="post-property-page dashboard-page">
                <div className="post-property-heading">
                    <h1>Sell or Rent your Property For Free</h1>

                    <Link to="/" className="looking-link">
                        Looking for a property? <span>Click Here</span>
                    </Link>
                </div>

                <div className="post-property-dashboard">
                    <aside className="listing-sidebar">
                        <h2>Why Post through us?</h2>
                        <div className="sidebar-benefit">
                            <span className="benefit-icon">♧</span>
                            <span>Zero Brokerage</span>
                        </div>

                        <div className="sidebar-benefit">
                            <span className="benefit-icon">♙</span>
                            <span>Faster Tenants</span>
                        </div>

                        <div className="sidebar-benefit">
                            <span className="benefit-icon">♧</span>
                            <span>10 lac tenants/buyers connections</span>
                        </div>

                        <div className="testimonial">
                            <h3>30 Lac+ Home Owners Trust Us</h3>
                            <p>
                                I posted a property ad online on NoBroker.
                                It's an efficient real estate website
                                because it helps connect me with the
                                right tenants.
                            </p>

                            <p className="testimonial-author">
                                <strong>Aldrin</strong> | Bangalore
                            </p>
                        </div>
                    </aside>

                    <div className="posted-properties-panel">
                        <div className="posted-properties-heading">
                            {myProperties.length > 0 && (
                                <h2>
                                    You have already posted {myProperties.length}{" "}
                                    {myProperties.length === 1 ? "property" : "properties"} on NoBroker
                                </h2>
                            )}

                            <label className="active-only-toggle">
                                <span>Only Active</span>

                                <input
                                    type="checkbox"
                                    checked={activeOnly}
                                    onChange={(event) =>
                                        setActiveOnly(event.target.checked)
                                    }
                                />
                            </label>
                        </div>

                        <div className="posted-property-filters">

                            {listingFilters.map(([value, label]) => (
                                <button
                                    key={value}
                                    type="button"
                                    className={
                                        selectedListingFilter === value
                                            ? "selected"
                                            : ""
                                    }
                                    onClick={() =>
                                        setSelectedListingFilter(value)
                                    }
                                >
                                    {label}
                                </button>

                            ))}

                        </div>


                        {loadingProperties ? (
                            <p className="properties-loading">
                                Loading your properties...
                            </p>
                        ) : propertiesError ? (
                            <p className="properties-error">
                                {propertiesError}
                            </p>
                        ) : filteredProperties.length > 0 ? (
                            <div className="posted-properties-list">
                                {filteredProperties.map((property) => (
                                    <div
                                        className="posted-property-card"
                                        key={property._id}
                                    >
                                        <div className="posted-property-status">
                                            {property.status || "In Progress"}
                                        </div>

                                        <div className="property-card-content">
                                            <div className="posted-property-info">
                                                <h3>
                                                    {property.bhkType ||
                                                        property.title ||
                                                        property.category ||
                                                        "Property"}
                                                </h3>

                                                <p>
                                                    <span>Price:</span>{" "}
                                                    <strong>
                                                        ₹{Number(property.price || 0).toLocaleString("en-IN")}
                                                    </strong>

                                                    <span className="property-dot">•</span>

                                                    <strong>{property.city}</strong>
                                                </p>

                                                <button
                                                    type="button"
                                                    className="posted-property-edit"
                                                    onClick={() => handleEditProperty(property)}
                                                >
                                                    Edit
                                                </button>
                                            </div>

                                            <div className="property-media-box">
                                                <div className="property-camera-icon">
                                                    📷
                                                </div>

                                                <button
                                                    type="button"
                                                    className="upload-media"
                                                    onClick={() =>
                                                        alert("Media upload will be added later.")
                                                    }
                                                >
                                                    Upload Media
                                                </button>
                                            </div>
                                        </div>

                                        <div className="posted-property-footer">
                                            <span>None Contacted</span>

                                            <button
                                                type="button"
                                                onClick={() => navigate("/owner-plans")}
                                            >
                                                ✥ Go Premium
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="no-properties-empty-state">

                                {myProperties.length === 0 ? (
                                    <>
                                        <h3>You haven't posted any properties yet.</h3>

                                        <p>
                                            Start by posting your first property for free!
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <img
                                            src="https://assets.nobroker.in/nb-new/public/Post-Your-Property/pyp-empty-property.svg"
                                            alt="No properties found"
                                            className="empty-property-image"
                                        />

                                        <h3>No properties found in this category.</h3>

                                        <p>
                                            You can post another property for free.
                                        </p>
                                    </>
                                )}

                                <button
                                    type="button"
                                    className="dashboard-post-now-button"
                                    onClick={handlePostNow}
                                >
                                    Post Now
                                </button>

                            </div>
                        )}


            {filteredProperties.length > 0 && (
            <div className="no-properties">

                <div className="no-properties">
                    <div className="premium-plan-banner">
                        <div>
                            <h3>
                                Upgrade to Premium — get tenants and buyers faster
                            </h3>
                            <p>
                                90% listing visibility · 5x more visits ·
                                Relationship Manager Included
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => navigate("/owner-plans")}
                        >
                            Explore Premium Plans
                        </button>
                    </div>

                    <div className="post-property-or">
                        <span>OR</span>
                    </div>

                    <div className="new-property-card">
                        <div>
                            <h2>New Property?</h2>
                            <h3>Post your property for free</h3>
                            <p>
                                Find tenants and buyers without any brokerage
                                with NoBroker.
                            </p>

                            <button type="button" onClick={handlePostNow}>
                                Post Now
                            </button>
                        </div>

                        <div className="new-property-illustration">
                            <img
                                src="https://assets.nobroker.in/static/img/postYourProperty/new_property.png"
                                alt="Post your property"
                            />
                        </div>
                    </div>
                </div>

                </div>
            )}


                    
                
                    </div>
                </div>
            </div>

            ) : (

                /* LOGGED-OUT PAGE OR NEW PROPERTY FORM */
                <div className="post-property-page">
                    <div className="post-property-heading">
                        <h1>Sell or Rent your Property For Free</h1>

                        <Link to="/" className="looking-link">
                            Looking for a property?{" "}
                            <span>Click Here</span>
                        </Link>
                    </div>



                    <main className="listing-panel">
                        <aside className="listing-sidebar">
                            <h2>Why Post through us?</h2>
                            <div className="sidebar-benefit">
                                <span className="benefit-icon">♧</span>
                                <span>Zero Brokerage</span>
                            </div>
                            <div className="sidebar-benefit">
                                <span className="benefit-icon">♙</span>
                                <span>Faster Tenants</span>
                            </div>

                            <div className="sidebar-benefit">
                                <span className="benefit-icon">♧</span>
                                <span>
                                    10 lac tenants/buyers connections
                                </span>
                            </div>

                            <div className="testimonial">
                                <h3>30 Lac+ Home Owners Trust Us</h3>
                                <p>

                                    I posted a property ad online on
                                    NoBroker. It's an efficient real estate
                                    website because it helps connect me
                                    with the right tenants.

                                </p>

                                <p className="testimonial-author">
                                    <strong>Aldrin</strong> | Bangalore
                                </p>

                            </div>
                        </aside>



                        <section className="listing-main">
                            {showPropertyDetails ? (
                                    <div className="property-details-form">
                                        <h2>Property Details</h2>
                                        <p>

                                            {propertyType} · {adType} · {form.city}

                                        </p>
                                        {isResidentialRent && (
    <ResidentialRent
        propertyDetails={propertyDetails}
        updatePropertyDetail={updatePropertyDetail}
        propertyDetailsErrors={propertyDetailsErrors}
        onContinue={handlePropertyDetailsContinue}
        submitting={submitting}
    />
)}

{/* {propertyType === "Residential" && adType === "Resale" && (
    <ResidentialResale
        propertyDetails={propertyDetails}
        updatePropertyDetail={updatePropertyDetail}
        propertyDetailsErrors={propertyDetailsErrors}
    />
)} */}

{/* {propertyType === "Residential" && adType === "PG/Hostel" && (
    <PgHostel
        propertyDetails={propertyDetails}
        setPropertyDetails={setPropertyDetails}
        propertyDetailsErrors={propertyDetailsErrors}
        setPropertyDetailsErrors={setPropertyDetailsErrors}
    />
)} */}
{/* 
{propertyType === "Residential" && adType === "Flatmates" && (
    <Flatmates
        propertyDetails={propertyDetails}
        updatePropertyDetail={updatePropertyDetail}
        propertyDetailsErrors={propertyDetailsErrors}
    />
)} */}

{/* Commercial Rent */}
{/* {propertyType === "Commercial" && adType === "Rent" && (
    <CommercialRent
        propertyDetails={propertyDetails}
        updatePropertyDetail={updatePropertyDetail}
        propertyDetailsErrors={propertyDetailsErrors}
        onContinue={handlePropertyDetailsContinue}
        submitting={submitting}
    />
)} */}

{/* Commercial Resale */}
{propertyType === "Commercial" && adType === "Resale" && (
    <CommercialResale
        propertyDetails={propertyDetails}
        updatePropertyDetail={updatePropertyDetail}
        propertyDetailsErrors={propertyDetailsErrors}
        onContinue={handlePropertyDetailsContinue}
        submitting={submitting}
    />
)}

{propertyType === "Land/Plot" && adType === "Resale" && (
    <LandPlot
        propertyDetails={propertyDetails}
        updatePropertyDetail={updatePropertyDetail}
        propertyDetailsErrors={propertyDetailsErrors}
        onContinue={handlePropertyDetailsContinue}
        submitting={submitting}
    />
)}

                             {!isResidentialRent &&
                            !(propertyType === "Commercial" && adType === "Rent") &&
                            !(propertyType === "Commercial" && adType === "Resale") &&
                            !(propertyType === "Land/Plot" && adType === "Resale") && (
                                    <>
                                <label>Locality / Area</label>
                                            <input
                                                type="text"
                                                name="location"
                                                placeholder="e.g. Electronic City"
                                                value={propertyDetails.location}
                                                onChange={updatePropertyDetail}
                                            />
                                            {propertyDetailsErrors.location && (
                                                <small>{propertyDetailsErrors.location}</small>
                                            )}

                                            <label>Property Area (sq. ft.)</label>
                                            <input
                                                type="number"
                                                name="area"
                                                placeholder="Enter area in sq. ft."
                                                value={propertyDetails.area}
                                                onChange={updatePropertyDetail}
                                            />
                                            {propertyDetailsErrors.area && (
                                                <small>{propertyDetailsErrors.area}</small>
                                            )}



                                        <label>Property Address</label>

                                        <input

                                            type="text"

                                            name="address"

                                            placeholder="Enter property address"

                                            value={propertyDetails.address}

                                            onChange={updatePropertyDetail}

                                        />
                                        {propertyDetailsErrors.address && (
                                            <small>{propertyDetailsErrors.address}</small>
                                        )}



                                        
                                        <label>
                                            {adType === "Rent" ||
                                            adType === "PG/Hostel" ||
                                            adType === "Flatmates"
                                                ? "Expected Monthly Rent (₹)"
                                                : adType === "Lease"
                                                ? "Expected Lease Amount (₹)"
                                                : "Expected Sale Price (₹)"}
                                        </label>


                                        <input

                                            type="number"

                                            name="price"

                                            placeholder="Enter expected price"

                                            value={propertyDetails.price}

                                            onChange={updatePropertyDetail}

                                        />

                                        {propertyDetailsErrors.price && (
                                            <small>{propertyDetailsErrors.price}</small>
                                        )}

                                    <label>Property Description</label>

                                    <textarea
                                        name="description"
                                        placeholder="Describe your property, facilities and nearby amenities"
                                        value={propertyDetails.description}
                                        onChange={updatePropertyDetail}
                                        rows={4}
                                    />
                                    {propertyDetailsErrors.description && (
                                        <small>{propertyDetailsErrors.description}</small>
                                    )}


                                        <button

                                            type="button"

                                            className="edit-details"

                                            onClick={() => setShowPropertyDetails(false)}

                                        >

                                            Back

                                        </button>
                                <button
                                type="button"
                                className="listing-submit"
                                onClick={handlePropertyDetailsContinue}
                                disabled={submitting}
                                >
                                {submitting ? "Submitting..." : "Continue"}
                                </button>

    </>
)}

                                    </div>

                                ) : started ? (

                                <div className="listing-next-step">

                                    <h2>Thank you, {form.name}!</h2>



                                    <p>

                                        Your contact details have been

                                        validated. Next, we'll collect your

                                        property details.

                                    </p>



                                    <div className="selected-summary">

                                        <p>

                                            <strong>Property type:</strong>{" "}

                                            {propertyType}

                                        </p>



                                        <p>

                                            <strong>

                                                Advertisement type:

                                            </strong>{" "}

                                            {adType}

                                        </p>



                                        <p>

                                            <strong>City:</strong>{" "}

                                            {form.city}

                                        </p>

                                    </div>

                                <button

                                    type="button"

                                    className="listing-submit"

                                    onClick={() => setShowPropertyDetails(true)}

                                >

                                    Continue to Property Details

                                </button>



                                    <button

                                        type="button"

                                        className="edit-details"

                                        onClick={() => setStarted(false)}

                                    >

                                        Edit contact details

                                    </button>

                                </div>

                            ) : (

                                <form

                                    onSubmit={handleContinue}

                                    noValidate

                                >

                                    <div className="contact-form-grid">

                                        <div className="field-wrap">

                                            <input

                                                name="name"

                                                placeholder="Name"

                                                value={form.name}

                                                onChange={updateField}

                                            />



                                            {errors.name && (

                                                <small>{errors.name}</small>

                                            )}

                                        </div>



                                        <div className="field-wrap">

                                            <input

                                                name="email"

                                                type="email"

                                                placeholder="Enter your email like name@gmail.com"

                                                value={form.email}

                                                onChange={updateField}

                                            />



                                            {errors.email && (

                                                <small>{errors.email}</small>

                                            )}

                                        </div>



                                        <div className="field-wrap">

                                            <div className="mobile-input">

                                                <span className="country-code">

                                                    🇮🇳 +91

                                                </span>



                                                <input

                                                    name="mobile"

                                                    type="tel"

                                                    maxLength={10}

                                                    placeholder="Mobile Number"

                                                    value={form.mobile}

                                                    onChange={(event) => {

                                                        const mobile =

                                                            event.target.value

                                                                .replace(

                                                                    /\D/g,

                                                                    ""

                                                                )

                                                                .slice(0, 10);



                                                        setForm((previous) => ({

                                                            ...previous,

                                                            mobile,

                                                        }));



                                                        setErrors(

                                                            (previous) => ({

                                                                ...previous,

                                                                mobile: "",

                                                            })

                                                        );

                                                    }}

                                                />

                                            </div>



                                            {errors.mobile && (

                                                <small>{errors.mobile}</small>

                                            )}

                                        </div>



                                        <div className="field-wrap">

                                            <select

                                                name="city"

                                                value={form.city}

                                                onChange={updateField}

                                            >

                                                <option value="">

                                                    Select City

                                                </option>



                                                {cities.map((city) => (

                                                    <option

                                                        key={city}

                                                        value={city}

                                                    >

                                                        {city}

                                                    </option>

                                                ))}

                                            </select>



                                            {errors.city && (

                                                <small>{errors.city}</small>

                                            )}

                                        </div>

                                    </div>



                                    <div className="whatsapp-row">

                                        <span>Get updates on</span>

                                        <span className="whatsapp-symbol">

                                            ●

                                        </span>

                                        <span>WhatsApp</span>



                                        <button

                                            type="button"

                                            role="switch"

                                            aria-label="WhatsApp updates"

                                            aria-checked={whatsapp}

                                            onClick={() =>

                                                setWhatsapp(!whatsapp)

                                            }

                                            className={`whatsapp-toggle ${

                                                whatsapp ? "toggle-on" : ""

                                            }`}

                                        >

                                            <span />

                                        </button>

                                    </div>



                                    <div className="property-selector">

                                        <h3>Property type</h3>



                                        <div className="property-tabs">

                                            {Object.keys(adOptions).map(

                                                (type) => (

                                                    <button

                                                        key={type}

                                                        type="button"

                                                        className={

                                                            propertyType === type

                                                                ? "active"

                                                                : ""

                                                        }

                                                        onClick={() =>

                                                            changePropertyType(

                                                                type

                                                            )

                                                        }

                                                    >

                                                        {type}

                                                    </button>

                                                )

                                            )}

                                        </div>



                                        <div className="ad-type-box">

                                            <h4>

                                                Select Property Ad Type

                                            </h4>



                                            <div className="ad-type-options">

                                                {adOptions[propertyType].map(

                                                    (option) => (

                                                        <button

                                                            key={option}

                                                            type="button"

                                                            className={

                                                                adType === option

                                                                    ? "active"

                                                                    : ""

                                                            }

                                                            onClick={() =>

                                                                setAdType(option)

                                                            }

                                                        >

                                                            {option}

                                                        </button>

                                                    )

                                                )}

                                            </div>

                                        </div>



                                        <button

                                            type="submit"

                                            className="listing-submit"

                                        >

                                            Start Posting Your Ad For FREE

                                        </button>

                                    </div>

                                </form>

                            )}

                        </section>

                    </main>



                    <div className="listing-help">

                        ☎ Give a missed call to 869-000-5267 to get help

                        with your property listing

                    </div>

                </div>

            )}



            {/* SHARED SECTIONS: VISIBLE AFTER LOGIN AND LOGOUT */}



            <section className="listing-benefits">

                <article>

                    <div className="large-benefit-icon">⊘</div>

                    <h2>No Calls From Brokers</h2>



                    <p>

                        Your information is kept confidential and you no

                        longer have to worry about calls from brokers.

                    </p>

                </article>



                <article>

                    <div className="large-benefit-icon">♙✓</div>

                    <h2>Verified Tenants</h2>



                    <p>

                        Thanks to our technology, only verified and genuine

                        tenants can call you.

                    </p>

                </article>



                <article>

                    <div className="large-benefit-icon">♧</div>

                    <h2>Save Brokerage</h2>



                    <p>

                        No Brokers means No Brokerage! Buy yourself a gift.

                    </p>

                </article>

            </section>



            <section className="how-it-works">

                <h2>How it Works</h2>



                <div className="how-row">

                    <div className="how-text">

                        <h3>Simple Listing Process</h3>



                        <p>

                            As an owner you can list your property in a few

                            minutes. Just fill out our simple form. Your

                            property will go live after verification.

                        </p>

                    </div>



                    <div className="how-illustration illustration-one">

                        <span>📋</span>

                        <span>🏠</span>

                    </div>

                </div>



                <div className="how-row reverse">

                    <div className="how-text">

                        <h3>

                            Tenant Selects Property and Schedules an

                            Appointment

                        </h3>



                        <p>

                            If a tenant likes your property, they can request

                            your contact details. Both parties can then

                            arrange a visit.

                        </p>

                    </div>



                    <div className="how-illustration illustration-two">

                        <span>📱</span>

                        <span>🤝</span>

                    </div>

                </div>



                <div className="how-row">

                    <div className="how-text">

                        <h3>Deal Closure</h3>



                        <p>

                            Owner and tenant meet to close the deal directly.

                            NoBroker also offers services to help with rental

                            agreements.

                        </p>

                    </div>



                    <div className="how-illustration illustration-three">

                        <span>🤝</span>

                        <span>🏡</span>

                    </div>

                </div>

            </section>



            <section className="listing-description">

                <h2>

                    Rent or Sell Property Online Easily With NoBroker

                </h2>



                <p>

                    Looking to sell property online or list your property

                    for rent? NoBroker makes it simple to advertise your

                    house, apartment or land without dealing with middlemen.

                </p>



                <p>

                    With free property listings, you can connect with

                    potential buyers and tenants directly. Add your property

                    details, share photos and find the right people for your

                    property.

                </p>

            </section>



            {/* PROPERTY CATEGORIES */}



            <section className="property-section">

                <div className="property-tabs">

                    {[

                        "Properties & Flats for Sale",

                        "Flats for Rent",

                        "PG / Hostels",

                        "Flatmates",

                        "Miscellaneous",

                        "Commercial",

                        "New Projects & Plots",

                        "Independent Houses & Villas",

                    ].map((category, index) => (

                        <div

                            key={category}

                            className={

                                index === 0

                                    ? "property-tab active"

                                    : "property-tab"

                            }

                        >

                            {category}

                        </div>

                    ))}

                </div>



                <div className="property-links">

                    {propertyCategories.map((category) => (

                        <div

                            className="property-column"

                            key={category.heading}

                        >

                            <h3>{category.heading}</h3>



                            {category.links.map((link) => (

                                <a key={link}>{link}</a>

                            ))}

                        </div>

                    ))}

                </div>

            </section>



            {/* NOBROKER SERVICES */}



            <section className="nobroker-services">

                <h2>NoBroker services</h2>



                <div className="service-columns">

                    <div className="service-links">

                        <h3>Buy</h3>



                        <div className="service-tags">

                            {buyServices.map((service) => (

                                <span key={service}>{service}</span>

                            ))}

                        </div>

                    </div>



                    <div className="service-links">

                        <h3>Rent</h3>



                        <div className="service-tags">

                            {rentServices.map((service) => (

                                <span key={service}>{service}</span>

                            ))}

                        </div>

                    </div>

                </div>

            </section>



            {/* FIND / LIST PROPERTY */}



            <section className="property-actions">

                <div className="property-action">

                    <h3>Find Property</h3>



                    <p>

                        Select from thousands of options, without brokerage.

                    </p>



                    <button

                        type="button"

                        onClick={() => {

                            window.location.href = "/properties";

                        }}

                    >

                        Find Now

                    </button>

                </div>



                <div className="property-action">

                    <h3>List Your Property</h3>



                    <p>For Free. Without any brokerage.</p>



                    <button type="button" onClick={handleFreePosting}>

                        Free Posting

                    </button>

                </div>

            </section>



            {/* FOOTER */}



            <footer className="footer">

                <div className="footer-links">

                    <Link to="/info/about-us">About Us</Link>

                    <Link to="/info/careers">Careers</Link>

                    <Link to="/info/terms">Terms & Conditions</Link>

                    <Link to="/info/privacy">Privacy Policy</Link>

                    <Link to="/info/testimonials">Testimonials</Link>

                    <Link to="/info/sitemap">Sitemap</Link>

                    <Link to="/info/faqs">FAQs</Link>

                </div>



                <div className="footer-divider" />



                <div className="footer-apps">

                    <button type="button">▶ Google Play</button>

                    <button type="button"> App Store</button>

                </div>



                <div className="social-icons">

                    <span>f</span>

                    <span>♥</span>

                    <span>◎</span>

                    <span>in</span>

                    <span>▶</span>

                </div>



                <p className="copyright">

                    © 2013-25 NoBroker Technologies Solutions Pvt. Ltd.

                </p>

            </footer>

        </div>

    );

}



export default PostProperty;