
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import "./OwnerDetails.css";

function OwnerDetails() {
    const location = useLocation();
    const navigate = useNavigate();

    const property = location.state?.property;
    const owner = location.state?.ownerDetails;

    const remainingContacts = location.state?.remainingContacts ?? 0;

    if (!property || !owner) {
        return (
            <>
                <Navbar />
                <div className="owner-details-page">
                    <h2>Property details not available</h2>
                    <button onClick={() => navigate("/properties")}>
                        Back to Properties
                    </button>
                </div>
            </>
        );
    }

            const formatPrice = (price) => {
                if (!price) return "Price not specified";

                return `₹${Number(price).toLocaleString("en-IN")}`;
            };

            const formatDate = (date) => {
                if (!date) return "Not specified";

                return new Date(date).toLocaleDateString("en-IN");
            };

        // Get uploaded Cloudinary images
        const uploadedImages = Array.isArray(property.images)
            ? property.images
                .filter((item) => item?.url)
                .map((item) => item.url)
            : [];

        // Support older image fields also
        const oldImages = [
            ...(Array.isArray(property.image) ? property.image : [property.image]),
            property.imageUrl,
        ].filter(Boolean);

        // Combine images without duplicates
        const images = [...new Set([...uploadedImages, ...oldImages])];

    return (
        <>
            <Navbar />

            <div className="owner-details-page">

                <div className="property-breadcrumb">
                    Home / {property.city} / {property.locality} / Property Details
                </div>

                <button
                    className="back-button"
                    onClick={() => navigate(-1)}
                >
                    ← Back to Properties
                </button>

                {/* Property Heading */}
                <div className="property-heading">
                    <div>
                        <h1>
                            {property.title || "Property Details"}
                        </h1>

                        <p>
                            {property.locality}, {property.city}
                        </p>
                    </div>

                    <h2>{formatPrice(property.price)}</h2>
                </div>

                {/* Property Images */}
                {images.length > 0 && (
                    <div className="property-image-gallery">
                        {images.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Property ${index + 1}`}
                            />
                        ))}
                    </div>
                )}

                {/* Quick Overview */}
                <section className="details-section">
                    <h2>Property Overview</h2>

                    <div className="overview-grid">
                        <div>
                            <span>Bedrooms</span>
                            <strong>{property.bhkType || "Not specified"}</strong>
                        </div>

                        <div>
                            <span>Bathrooms</span>
                            <strong>{property.bathrooms ?? "Not specified"}</strong>
                        </div>

                        <div>
                            <span>Built-up Area</span>
                            <strong>
                                {property.area
                                    ? `${property.area} Sq.Ft`
                                    : "Not specified"}
                            </strong>
                        </div>

                        <div>
                            <span>Furnishing</span>
                            <strong>{property.furnishing || "Not specified"}</strong>
                        </div>
                    </div>
                </section>

                {/* Property Information */}
                <section className="details-section">
                    <h2>Property Details</h2>

                    <div className="property-info-grid">
                        <div>
                            <span>Category</span>
                            <strong>{property.category || property.type || "-"}</strong>
                        </div>

                        <div>
                            <span>Property Type</span>
                            <strong>{property.propertyType || "-"}</strong>
                        </div>

                        <div>
                            <span>Transaction Type</span>
                            <strong>{property.adType || property.listingType || "-"}</strong>
                        </div>

                        <div>
                            <span>Apartment Type</span>
                            <strong>{property.apartmentType || "-"}</strong>
                        </div>

                        <div>
                            <span>City</span>
                            <strong>{property.city || "-"}</strong>
                        </div>

                        <div>
                            <span>Locality</span>
                            <strong>{property.locality || property.location || "-"}</strong>
                        </div>

                        <div>
                            <span>Address</span>
                            <strong>{property.address || "-"}</strong>
                        </div>

                        <div>
                            <span>Floor</span>
                            <strong>{property.floor || "-"}</strong>
                        </div>

                        <div>
                            <span>Available From</span>
                            <strong>{formatDate(property.availableFrom)}</strong>
                        </div>

                        {property.commercialType && (
                            <div>
                                <span>Commercial Type</span>
                                <strong>{property.commercialType}</strong>
                            </div>
                        )}

                        {property.plotType && (
                            <div>
                                <span>Plot Type</span>
                                <strong>{property.plotType}</strong>
                            </div>
                        )}
                    </div>
                </section>

                {/* Description */}
                <section className="details-section">
                    <h2>About This Property</h2>
                    <p className="property-description">
                        {property.description || "No description provided."}
                    </p>
                </section>

                {/* Owner Details */}
                <section className="details-section owner-section">
                    <h2>Owner Information</h2>

                    <div className="owner-card">
                        <h3>{owner.name || "Property Owner"}</h3>

                        <p>
                            <strong>Phone:</strong> {owner.phone || "Not available"}
                        </p>

                        <p>
                            <strong>Email:</strong> {owner.email || "Not available"}
                        </p>
                            <p>
                            <strong>Remaining Contacts:</strong> {remainingContacts}
                        </p>
                    </div>
                </section>

            </div>
        </>
    );
}

export default OwnerDetails;
