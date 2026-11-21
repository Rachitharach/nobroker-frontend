
import React, { useState , useEffect} from "react";
import "./ResidentialRent.css";

function ResidentialRent({
    propertyDetails,
    updatePropertyDetail,
    propertyDetailsErrors = {},
    onContinue,
    submitting = false,
}) {
    const [activeSection, setActiveSection] = useState("property");

    const [imagePreviews, setImagePreviews] = useState([]);

    useEffect(() => {
        return () => {
            imagePreviews.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [imagePreviews]);

    const sections = [
        {
            id: "property",
            label: "Property Details",
            icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/HomeOutlined.png",
        },
        {
            id: "locality",
            label: "Locality Details",
            icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/PinDropOutlined.png",
        },
        {
            id: "rental",
            label: "Rental Details",
            icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/Business.png",
        },
        {
            id: "amenities",
            label: "Amenities",
            icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/KitchenOutlined.png",
        },
        {
            id: "gallery",
            label: "Gallery",
            icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/LinkedCameraOutlined.png",
        },
        {
            id: "schedule",
            label: "Schedule",
            icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/DateRangeOutlined.png",
        },
    ];

    const activeIndex = sections.findIndex(
        (section) => section.id === activeSection
    );

    const progress = Math.round(
        ((activeIndex + 1) / sections.length) * 100
    );

    const goToSection = (id) => {
        setActiveSection(id);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const field = (
        name,
        label,
        options,
        placeholder = "Select",
        type = "text"
    ) => (
        <div className="rr-field" key={name}>
            <label htmlFor={`rr-${name}`}>
                {label.replace("*", "")}
                {label.includes("*") && (
                    <span className="rr-required">*</span>
                )}
            </label>

            {options ? (
                <select
                    id={`rr-${name}`}
                    name={name}
                    value={propertyDetails[name] ?? ""}
                    onChange={updatePropertyDetail}
                >
                    <option value="">{placeholder}</option>

                    {options.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            ) : name === "description" ||
              name === "directionsTip" ? (
                <textarea
                    id={`rr-${name}`}
                    name={name}
                    placeholder={placeholder}
                    value={propertyDetails[name] ?? ""}
                    onChange={updatePropertyDetail}
                    rows={4}
                />
            ) : (
                <input
                    id={`rr-${name}`}
                    name={name}
                    type={type}
                    min={type === "number" ? "0" : undefined}
                    placeholder={placeholder}
                    value={propertyDetails[name] ?? ""}
                    onChange={updatePropertyDetail}
                />
            )}

            {propertyDetailsErrors[name] && (
                <small className="rr-error">
                    {propertyDetailsErrors[name]}
                </small>
            )}
        </div>
    );

    const sectionValid = () => {
        const requiredBySection = {
            property: [
                "apartmentType",
                "bhkType",
                "floor",
                "totalFloor",
                "area",
            ],
            locality: ["location", "address"],
            rental: [
                "price",
                "availableFrom",
                "furnishing",
                "description",
            ],
            amenities: [],
            gallery: [],
            schedule: [],
        };

        const required = requiredBySection[activeSection] || [];

        const missing = required.filter((name) => {
            const value = propertyDetails[name];

            return (
                value === undefined ||
                value === null ||
                String(value).trim() === ""
            );
        });

        if (missing.length > 0) {
            const labels = {
                apartmentType: "Apartment Type",
                bhkType: "BHK Type",
                floor: "Floor",
                totalFloor: "Total Floor",
                area: "Built Up Area",
                location: "Locality",
                address: "Landmark / Street",
                price: "Expected Rent",
                availableFrom: "Available From",
                furnishing: "Furnishing",
                description: "Description",
            };

            window.alert(
                `Please fill: ${missing
                    .map((name) => labels[name] || name)
                    .join(", ")}.`
            );

            return false;
        }

        return true;
    };

    const handleNext = () => {
        if (!sectionValid()) return;

        if (activeIndex < sections.length - 1) {
            goToSection(sections[activeIndex + 1].id);
            return;
        }

        // Submit only after reaching the final section.
        onContinue();
    };

    const handleBack = () => {
        if (activeIndex > 0) {
            goToSection(sections[activeIndex - 1].id);
        }
    };

    const renderActiveSection = () => {
        switch (activeSection) {
            case "property":
                return (
                    <section className="rr-section">
                        <h2>Property Details</h2>

                        <div className="rr-grid rr-property-grid">
                            {field(
                                "apartmentType",
                                "Apartment Type*",
                                [
                                    "Apartment",
                                    "Independent House",
                                    "Independent Floor",
                                    "Villa",
                                    "Gated Community Villa",
                                ]
                            )}

                            {field(
                                "bhkType",
                                "BHK Type*",
                                [
                                    "1 RK",
                                    "1 BHK",
                                    "2 BHK",
                                    "3 BHK",
                                    "4 BHK",
                                    "4+ BHK",
                                ]
                            )}

                            {field(
                                "floor",
                                "Floor*",
                                [
                                    "Ground Floor",
                                    "1", "2", "3", "4", "5",
                                    "6", "7", "8", "9", "10+",
                                ]
                            )}

                            {field(
                                "totalFloor",
                                "Total Floor*",
                                [
                                    "1", "2", "3", "4", "5",
                                    "6", "7", "8", "9", "10",
                                    "11-15", "16-20", "20+",
                                ]
                            )}

                            {field(
                                "propertyAge",
                                "Property Age",
                                [
                                    "Under Construction",
                                    "0-1 years",
                                    "1-5 years",
                                    "5-10 years",
                                    "10+ years",
                                ]
                            )}

                            {field(
                                "facing",
                                "Facing",
                                [
                                    "North",
                                    "South",
                                    "East",
                                    "West",
                                    "North-East",
                                    "North-West",
                                    "South-East",
                                    "South-West",
                                ]
                            )}

                            {field(
                                "area",
                                "Built Up Area (Sq.ft.)*",
                                null,
                                "Built Up Area",
                                "number"
                            )}
                        </div>

                        <div className="rr-callback">
                            <span className="rr-callback-phone">☎</span>

                            <span>
                                Don't want to fill all the details?
                                Let us help you!
                            </span>

                            <button
                                type="button"
                                onClick={() =>
                                    window.alert(
                                        "Callback assistance will be connected later."
                                    )
                                }
                            >
                                I'm interested
                            </button>
                        </div>
                    </section>
                );


            case "locality":
                return (
                    <section className="rr-section rr-locality-section">
                        <div className="rr-locality-fields">
                            {field(
                                "city",
                                "City*",
                                [
                                    "Bangalore",
                                    "Mumbai",
                                    "Delhi",
                                    "Pune",
                                    "Chennai",
                                    "Gurgaon",
                                    "Hyderabad",
                                    "Noida",
                                ],
                                "Select city"
                            )}

                            {field(
                                "location",
                                "Locality*",
                                null,
                                "e.g. Electronic City"
                            )}

                            {field(
                                "address",
                                "Landmark / Street*",
                                null,
                                "e.g. Evergreen street"
                            )}
                        </div>

                        <div className="rr-map-heading">
                            <span className="rr-map-pin">♧</span>
                            <span>Mark Locality on Map</span>
                        </div>

                        <p className="rr-map-help">
                            Set property location by using the search box
                            and move the map.
                        </p>


                    <div className="rr-map-placeholder rr-map-preview">
                        <iframe
                            title="Bangalore property location map"
                            src="https://maps.google.com/maps?q=Bengaluru%2C%20Karnataka%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                    </section>
                    );
                                        


            case "rental": {
                const tenantOptions = [
                    "Anyone",
                    "Family",
                    "Bachelor Female",
                    "Bachelor Male",
                    "Company",
                ];

                const selectedTenants = Array.isArray(
                    propertyDetails.preferredTenants
                )
                    ? propertyDetails.preferredTenants
                    : propertyDetails.preferredTenants
                      ? [propertyDetails.preferredTenants]
                      : [];

                const updateRentalValue = (name, value) => {
                    updatePropertyDetail({
                        target: { name, value },
                    });
                };

                const toggleTenant = (tenant, checked) => {
                    const updatedTenants = checked
                        ? [...selectedTenants, tenant]
                        : selectedTenants.filter(
                              (item) => item !== tenant
                          );

                    updateRentalValue(
                        "preferredTenants",
                        updatedTenants
                    );
                };

                return (
                    <section className="rr-section rr-rental-section">
                        <h2>
                            Provide rental details about your property
                        </h2>

                        <div className="rr-available-for">
                            <label>Property available for</label>

                            <div className="rr-radio-options">
                                {["Only rent", "Only lease"].map(
                                    (option) => (
                                        <label
                                            className="rr-radio-option"
                                            key={option}
                                        >
                                            <input
                                                type="radio"
                                                name="propertyAvailableFor"
                                                value={option}
                                                checked={
                                                    (
                                                        propertyDetails.propertyAvailableFor ||
                                                        "Only rent"
                                                    ) === option
                                                }
                                                onChange={
                                                    updatePropertyDetail
                                                }
                                            />
                                            <span>{option}</span>
                                        </label>
                                    )
                                )}
                            </div>
                        </div>

                        <div className="rr-rental-grid">
                            <div className="rr-field rr-rent-field">
                                <label htmlFor="rr-price">
                                    Expected Rent
                                    <span className="rr-required">*</span>
                                </label>

                                <div className="rr-input-affix">
                                    <span className="rr-currency">₹</span>
                                    <input
                                        id="rr-price"
                                        name="price"
                                        type="number"
                                        min="0"
                                        placeholder="Enter amount"
                                        value={propertyDetails.price ?? ""}
                                        onChange={updatePropertyDetail}
                                    />
                                    <span className="rr-input-suffix">
                                        / Month
                                    </span>
                                </div>

                                {propertyDetailsErrors.price && (
                                    <small className="rr-error">
                                        {propertyDetailsErrors.price}
                                    </small>
                                )}
                            </div>

                            <div className="rr-field rr-deposit-field">
                                <label htmlFor="rr-deposit">
                                    Expected Deposit
                                    <span className="rr-required">*</span>
                                </label>

                                <div className="rr-input-affix">
                                    <span className="rr-currency">₹</span>
                                    <input
                                        id="rr-deposit"
                                        name="deposit"
                                        type="number"
                                        min="0"
                                        placeholder="Enter amount"
                                        value={propertyDetails.deposit ?? ""}
                                        onChange={updatePropertyDetail}
                                    />
                                </div>

                                {propertyDetailsErrors.deposit && (
                                    <small className="rr-error">
                                        {propertyDetailsErrors.deposit}
                                    </small>
                                )}
                            </div>

                            <div className="rr-field rr-maintenance-field">
                                <label htmlFor="rr-maintenance">
                                    Monthly Maintenance
                                </label>

                                <select
                                    id="rr-maintenance"
                                    name="maintenance"
                                    value={propertyDetails.maintenance ?? ""}
                                    onChange={updatePropertyDetail}
                                >
                                    <option value="">
                                        Select
                                    </option>
                                    <option value="Maintenance Included">
                                        Maintenance Included
                                    </option>
                                    <option value="Extra Maintenance">
                                        Extra Maintenance
                                    </option>
                                </select>
                            </div>

                            <div className="rr-field rr-available-date-field">
                                <label htmlFor="rr-availableFrom">
                                    Available From
                                    <span className="rr-required">*</span>
                                </label>

                                <input
                                    id="rr-availableFrom"
                                    name="availableFrom"
                                    type="date"
                                    value={
                                        propertyDetails.availableFrom ?? ""
                                    }
                                    onChange={updatePropertyDetail}
                                />

                                {propertyDetailsErrors.availableFrom && (
                                    <small className="rr-error">
                                        {propertyDetailsErrors.availableFrom}
                                    </small>
                                )}
                            </div>

                            <div className="rr-field rr-tenants-field">
                                <label>
                                    Preferred Tenants
                                    <span className="rr-required">*</span>
                                </label>

                                <div className="rr-tenant-options">
                                    {tenantOptions.map((tenant) => (
                                        <label
                                            className="rr-checkbox-option"
                                            key={tenant}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedTenants.includes(
                                                    tenant
                                                )}
                                                onChange={(event) =>
                                                    toggleTenant(
                                                        tenant,
                                                        event.target.checked
                                                    )
                                                }
                                            />
                                            <span >{tenant}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="rr-field rr-furnishing-field">
                                <label htmlFor="rr-furnishing">
                                    Furnishing
                                    <span className="rr-required">*</span>
                                </label>

                                <select
                                    id="rr-furnishing"
                                    name="furnishing"
                                    value={propertyDetails.furnishing ?? ""}
                                    onChange={updatePropertyDetail}
                                >
                                    <option value="">Select</option>
                                    <option value="Fully-Furnished">
                                        Fully furnished
                                    </option>
                                    <option value="Semi-Furnished">
                                        Semi furnished
                                    </option>
                                    <option value="Unfurnished">
                                        Unfurnished
                                    </option>
                                </select>

                                {propertyDetailsErrors.furnishing && (
                                    <small className="rr-error">
                                        {propertyDetailsErrors.furnishing}
                                    </small>
                                )}
                            </div>

                            <div className="rr-field rr-parking-field">
                                <label htmlFor="rr-parking">
                                    Parking
                                </label>

                                <select
                                    id="rr-parking"
                                    name="parking"
                                    value={propertyDetails.parking ?? ""}
                                    onChange={updatePropertyDetail}
                                >
                                    <option value="">Select</option>
                                    <option value="Bike">Bike</option>
                                    <option value="Car">Car</option>
                                    <option value="Both">Both</option>
                                    <option value="None">None</option>
                                </select>
                            </div>

                            <div className="rr-field rr-description-field">
                                <label htmlFor="rr-description">
                                    Description
                                    <span className="rr-required">*</span>
                                </label>

                                <textarea
                                    id="rr-description"
                                    name="description"
                                    rows={4}
                                    placeholder="Write a few lines about your property, something special that makes it stand out. Please do not mention your contact details."
                                    value={propertyDetails.description ?? ""}
                                    onChange={updatePropertyDetail}
                                />

                                {propertyDetailsErrors.description && (
                                    <small className="rr-error">
                                        {propertyDetailsErrors.description}
                                    </small>
                                )}
                            </div>
                        </div>
                    </section>
                );
            }

        
            case "amenities": {
                const updateAmenityValue = (name, value) => {
                    updatePropertyDetail({
                        target: { name, value },
                    });
                };

                const amenityOptions = [
                    { name: "Lift", icon: "♙" },
                    { name: "Internet Services", icon: "⌁" },
                    { name: "Air Conditioner", icon: "▤" },
                    { name: "Club House", icon: "♟" },
                    { name: "Intercom", icon: "▯" },
                    { name: "Swimming Pool", icon: "♒" },
                    { name: "Children Play Area", icon: "♧" },
                    { name: "Fire Safety", icon: "♨" },
                    { name: "Servant Room", icon: "♙" },
                    { name: "Shopping Center", icon: "▦" },
                    { name: "Gas Pipeline", icon: "♧" },
                    { name: "Park", icon: "♣" },
                    { name: "Rain Water Harvesting", icon: "♧" },
                    { name: "Sewage Treatment Plant", icon: "▤" },
                    { name: "House Keeping", icon: "♙" },
                    { name: "Power Backup", icon: "▣" },
                    { name: "Visitor Parking", icon: "P" },
                ];

                const selectedAmenities = Array.isArray(
                    propertyDetails.amenities
                )
                    ? propertyDetails.amenities
                    : [];

                const toggleAmenity = (name, checked) => {
                    const updated = checked
                        ? [...selectedAmenities, name]
                        : selectedAmenities.filter(
                              (item) => item !== name
                          );

                    updateAmenityValue("amenities", updated);
                };

                const yesNoField = (name, label, icon) => (
                    <div className="rr-amenity-toggle" key={name}>
                        <span className="rr-toggle-icon">{icon}</span>

                        <span className="rr-toggle-label">
                            {label}
                            {["petAllowed", "gym", "nonVegAllowed", "gatedSecurity"].includes(name)
                                ? "*"
                                : ""}
                        </span>

                        <div className="rr-toggle-buttons">
                            {["No", "Yes"].map((option) => (
                                <button
                                    type="button"
                                    key={option}
                                    className={
                                        propertyDetails[name] === option
                                            ? "selected"
                                            : ""
                                    }
                                    onClick={() =>
                                        updateAmenityValue(name, option)
                                    }
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    </div>
                );

                const counterField = (name, label, required = false) => (
                    <div className="rr-counter-field" key={name}>
                        <label>
                            {label}
                            {required && (
                                <span className="rr-required">*</span>
                            )}
                        </label>

                        <div className="rr-counter-control">
                            <button
                                type="button"
                                aria-label={`Decrease ${label}`}
                                onClick={() =>
                                    updateAmenityValue(
                                        name,
                                        Math.max(
                                            0,
                                            Number(propertyDetails[name] || 0) - 1
                                        )
                                    )
                                }
                            >
                                −
                            </button>

                            <span>{Number(propertyDetails[name] || 0)}</span>

                            <button
                                type="button"
                                aria-label={`Increase ${label}`}
                                onClick={() =>
                                    updateAmenityValue(
                                        name,
                                        Number(propertyDetails[name] || 0) + 1
                                    )
                                }
                            >
                                +
                            </button>
                        </div>
                    </div>
                );

                return (
                    <section className="rr-section rr-amenities-section">
                        <h2>
                            Provide additional details about your property
                            to get maximum visibility
                        </h2>

                        <div className="rr-amenities-top-grid">
                            {counterField("bathrooms", "Bathroom(s)", true)}
                            {counterField("balcony", "Balcony")}

                            <div className="rr-field rr-water-field">
                                <label htmlFor="rr-waterSupply">
                                    Water Supply
                                </label>

                                <select
                                    id="rr-waterSupply"
                                    name="waterSupply"
                                    value={propertyDetails.waterSupply ?? ""}
                                    onChange={updatePropertyDetail}
                                >
                                    <option value="">Select</option>
                                    <option value="Corporation">
                                        Corporation
                                    </option>
                                    <option value="Borewell">
                                        Borewell
                                    </option>
                                    <option value="Both">Both</option>
                                </select>
                            </div>
                        </div>

                        <div className="rr-amenities-toggle-grid">
                            {yesNoField("petAllowed", "Pet Allowed", "♧")}
                            {yesNoField("gym", "Gym", "♙")}
                            {yesNoField(
                                "nonVegAllowed",
                                "Non-Veg Allowed",
                                "♨"
                            )}
                            {yesNoField(
                                "gatedSecurity",
                                "Gated Security",
                                "♧"
                            )}
                        </div>

                        <div className="rr-amenities-details-grid">
                            <div className="rr-field">
                                <label htmlFor="rr-propertyShownBy">
                                    Who will show the property?
                                    <span className="rr-required">*</span>
                                </label>

                                <select
                                    id="rr-propertyShownBy"
                                    name="propertyShownBy"
                                    value={propertyDetails.propertyShownBy ?? ""}
                                    onChange={updatePropertyDetail}
                                >
                                    <option value="">Select</option>
                                    <option value="Owner">Owner</option>
                                    <option value="Tenant">Tenant</option>
                                    <option value="Caretaker">Caretaker</option>
                                    <option value="Broker">Broker</option>
                                </select>
                            </div>

                            <div className="rr-field">
                                <label htmlFor="rr-propertyCondition">
                                    Current Property Condition
                                </label>

                                <select
                                    id="rr-propertyCondition"
                                    name="propertyCondition"
                                    value={propertyDetails.propertyCondition ?? ""}
                                    onChange={updatePropertyDetail}
                                >
                                    <option value="">Select</option>
                                    <option value="Ready to move">
                                        Ready to move
                                    </option>
                                    <option value="Under renovation">
                                        Under renovation
                                    </option>
                                    <option value="Under construction">
                                        Under construction
                                    </option>
                                </select>
                            </div>
                        </div>

                        <div className="rr-secondary-number">
                            <label htmlFor="rr-secondaryNumber">
                                Secondary Number
                            </label>

                            <div className="rr-phone-input">
                                <span className="rr-phone-code">
                                    🇮🇳 &nbsp;+91
                                </span>

                                <input
                                    id="rr-secondaryNumber"
                                    name="secondaryNumber"
                                    type="tel"
                                    maxLength={10}
                                    placeholder="Secondary Number"
                                    value={propertyDetails.secondaryNumber ?? ""}
                                    onChange={updatePropertyDetail}
                                />
                            </div>
                        </div>

                        <div className="rr-similar-units">
                            <span>
                                Do you have more similar{" "}
                                <strong>units/properties</strong> available?
                            </span>

                            <div className="rr-toggle-buttons">
                                {["No", "Yes"].map((option) => (
                                    <button
                                        type="button"
                                        key={option}
                                        className={
                                            propertyDetails.similarUnitsAvailable === option
                                                ? "selected"
                                                : ""
                                        }
                                        onClick={() =>
                                            updateAmenityValue(
                                                "similarUnitsAvailable",
                                                option
                                            )
                                        }
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="rr-directions-section">
                            <label htmlFor="rr-directionsTip">
                                Add Directions Tip for your tenants
                                <span className="rr-new-badge">NEW</span>
                            </label>

                            <div className="rr-directions-tip">
                                <span className="rr-directions-pin">●</span>
                                <span>
                                    Don't want calls asking location?
                                    <br />
                                    Add directions to reach using landmarks
                                </span>
                            </div>

                            <textarea
                                id="rr-directionsTip"
                                name="directionsTip"
                                rows={4}
                                placeholder="Eg. Take the road opposite Amrita College, take right after 300m..."
                                value={propertyDetails.directionsTip ?? ""}
                                onChange={updatePropertyDetail}
                            />
                        </div>

                        <div className="rr-amenity-checklist">
                            {amenityOptions.map((amenity) => (
                                <label
                                    className="rr-amenity-checkbox"
                                    key={amenity.name}
                                >
                                    <input
                                        type="checkbox"
                                        checked={selectedAmenities.includes(
                                            amenity.name
                                        )}
                                        onChange={(event) =>
                                            toggleAmenity(
                                                amenity.name,
                                                event.target.checked
                                            )
                                        }
                                    />

                                    <span className="rr-amenity-icon">
                                        {amenity.icon}
                                    </span>

                                    <span>{amenity.name}</span>
                                </label>
                            ))}
                        </div>
                    </section>
                );
            }



case "gallery":
    return (
        <section className="rr-section">
            <h2>Upload property photos</h2>

            <p className="rr-section-intro">
                Add clear photos of your property to help
                tenants understand the space.
                You can upload up to 10 photos.
            </p>

            <label
                className="rr-upload-box"
                htmlFor="rr-gallery-files"
            >
                <span>📷</span>
                <strong>
                    Add photos to get 5x more response
                </strong>
                <small>
                    90% tenant contact on properties with photos
                </small>
                <small>
                    Click here to select photos
                </small>
            </label>

            <input
                id="rr-gallery-files"
                className="rr-file-input"
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                    const selectedFiles = Array.from(
                        e.target.files || []
                    );

                    const currentFiles = propertyDetails.images || [];

                    if (currentFiles.length + selectedFiles.length > 10) {
                        window.alert("You can upload a maximum of 10 photos.");

                        e.target.value = "";
                        return;
                    }

                    const validFiles = selectedFiles.filter((file) =>
                        file.type.startsWith("image/")
                    );

                    if (validFiles.length !== selectedFiles.length) {
                        window.alert("Please select image files only.");
                    }

                    const updatedFiles = [
                        ...currentFiles,
                        ...validFiles,
                    ];

                    updatePropertyDetail({
                        target: {
                            name: "images",
                            value: updatedFiles,
                        },
                    });

                    setImagePreviews(
                        updatedFiles.map((file) =>
                            URL.createObjectURL(file)
                        )
                    );

                    e.target.value = "";
                }}
            />

            {imagePreviews.length > 0 && (
                <div className="rr-image-preview-grid">
                    {imagePreviews.map((preview, index) => (
                        <div
                            className="rr-image-preview-item"
                            key={`${index}-${preview}`}
                        >
                            <img
                                src={preview}
                                alt={`Property ${index + 1}`}
                            />

                            <button
                                type="button"
                                onClick={() => {
                                    const updatedFiles =
                                        propertyDetails.images.filter(
                                            (_, i) => i !== index
                                        );

                                    updatePropertyDetail({
                                        target: {
                                            name: "images",
                                            value: updatedFiles,
                                        },
                                    });

                                    setImagePreviews(
                                        updatedFiles.map((file) =>
                                            URL.createObjectURL(file)
                                        )
                                    );
                                }}
                            >
                                ×
                            </button>
                        </div>
                        ))}
                    </div>
                )}

                <p>
                    {imagePreviews.length} / 10 photos selected
                </p>
            </section>
        );


            case "schedule": {
                const availabilityOptions = [
                    { label: "Everyday", subLabel: "Mon-Sun" },
                    { label: "Weekday", subLabel: "Mon-Fri" },
                    { label: "Weekend", subLabel: "Sat,Sun" },
                ];

                const selectedAvailability =
                    propertyDetails.visitDays || "";

                const updateSchedule = (name, value) => {
                    updatePropertyDetail({
                        target: { name, value },
                    });
                };

                return (
                    <section className="rr-section rr-schedule-section">
                        <h2>
                            Make house visits hassle-free by providing us
                            your availability
                        </h2>

                        <div className="rr-schedule-content">
                            <div className="rr-schedule-promos">
                                <div className="rr-schedule-promo rr-paint-promo">
                                    <div className="rr-promo-copy">
                                        <h3>Get your property</h3>
                                        <p>
                                            get rented out{" "}
                                            <strong>73% faster</strong>
                                        </p>
                                        <hr />
                                        <p>
                                            Get professional painting
                                            services at the best prices
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                window.alert(
                                                    "Painting service will be connected later."
                                                )
                                            }
                                        >
                                            Book Now
                                        </button>
                                    </div>
                                    <div className="rr-promo-illustration">
                                        🎨
                                    </div>
                                </div>

                                <div className="rr-schedule-promo rr-clean-promo">
                                    <div className="rr-promo-copy">
                                        <h3>Make your home</h3>
                                        <p>
                                            ready with{" "}
                                            <strong>Deep Cleaning</strong>
                                        </p>
                                        <hr />
                                        <p>
                                            Trusted by 50,000+ owners
                                        </p>
                                        <div className="rr-clean-buttons">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    window.alert(
                                                        "Cleaning service will be connected later."
                                                    )
                                                }
                                            >
                                                Book Now
                                            </button>
                                            <button
                                                type="button"
                                                className="rr-clean-skip"
                                            >
                                                I Don't Want Cleaning
                                            </button>
                                        </div>
                                    </div>
                                    <div className="rr-promo-illustration">
                                        🧤
                                    </div>
                                </div>
                            </div>

                            <div className="rr-schedule-fields">
                                <div className="rr-availability-field">
                                    <label>Availability</label>

                                    <div className="rr-availability-options">
                                        {availabilityOptions.map((option) => (
                                            <button
                                                type="button"
                                                key={option.label}
                                                className={
                                                    selectedAvailability ===
                                                    option.label
                                                        ? "rr-availability-option selected"
                                                        : "rr-availability-option"
                                                }
                                                onClick={() =>
                                                    updateSchedule(
                                                        "visitDays",
                                                        option.label
                                                    )
                                                }
                                            >
                                                <span>{option.label}</span>
                                                <small>{option.subLabel}</small>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="rr-time-field">
                                    <label>Select Time Schedule</label>

                                    <div className="rr-time-inputs">
                                        <label className="rr-time-input">
                                            <span>◷</span>
                                            <input
                                                type="time"
                                                aria-label="Start time"
                                                value={
                                                    propertyDetails.visitStartTime ||
                                                    ""
                                                }
                                                disabled={
                                                    propertyDetails.availableAllDay ===
                                                    true
                                                }
                                                onChange={(event) =>
                                                    updateSchedule(
                                                        "visitStartTime",
                                                        event.target.value
                                                    )
                                                }
                                            />
                                        </label>

                                        <label className="rr-time-input">
                                            <span>◷</span>
                                            <input
                                                type="time"
                                                aria-label="End time"
                                                value={
                                                    propertyDetails.visitEndTime ||
                                                    ""
                                                }
                                                disabled={
                                                    propertyDetails.availableAllDay ===
                                                    true
                                                }
                                                onChange={(event) =>
                                                    updateSchedule(
                                                        "visitEndTime",
                                                        event.target.value
                                                    )
                                                }
                                            />
                                        </label>
                                    </div>

                                    <label className="rr-all-day-option">
                                        <input
                                            type="checkbox"
                                            checked={
                                                propertyDetails.availableAllDay ===
                                                true
                                            }
                                            onChange={(event) => {
                                                const checked =
                                                    event.target.checked;

                                                updateSchedule(
                                                    "availableAllDay",
                                                    checked
                                                );

                                                if (checked) {
                                                    updateSchedule(
                                                        "visitStartTime",
                                                        ""
                                                    );
                                                    updateSchedule(
                                                        "visitEndTime",
                                                        ""
                                                    );
                                                }
                                            }}
                                        />
                                        <span>Available All Day</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </section>
                );
            }

            default:
                return null;
        }
    };

    return (
        <div className="rr-page">
            <div className="rr-top-progress">
                <div className="rr-home-mark">
                    <img src={sections[0].icon} alt="Home" />
                </div>

                <div className="rr-progress-track">
                    <span style={{ width: `${progress}%` }} />
                </div>

                <span className="rr-progress-label">
                    {progress}% Done
                </span>
            </div>

            <div className="rr-layout">
                <aside
                    className="rr-sidebar"
                    aria-label="Property form sections"
                >
                    {sections.map((section) => (
                        <button
                            type="button"
                            key={section.id}
                            className={
                                activeSection === section.id
                                    ? "rr-nav active"
                                    : "rr-nav"
                            }
                            onClick={() => goToSection(section.id)}
                        >
                            <span className="rr-nav-icon">
                                <img src={section.icon} alt="" />
                            </span>

                            <span>{section.label}</span>
                        </button>
                    ))}
                </aside>

                <main className="rr-main">
                    {/* <h1 className="rr-title">
                        {sections[activeIndex].label}
                    </h1> */}

                    {renderActiveSection()}

                    <div className="rr-bottom rr-step-bottom">
                        <button
                            type="button"
                            className="rr-back"
                            onClick={handleBack}
                            disabled={activeIndex === 0 || submitting}
                        >
                            Back
                        </button>

                        <button
                            type="button"
                            className="rr-continue"
                            onClick={handleNext}
                            disabled={submitting}
                        >
                            {submitting
                                ? "Submitting..."
                                : activeIndex === sections.length - 1
                                  ? "Post Your Property"
                                  : "Save & Continue"}
                        </button>
                    </div>
                </main>

                <aside className="rr-promo">
                    <h2>Get Tenants Faster</h2>

                    <p>
                        Subscribe to our owner plans and find tenants
                        quickly and with ease.
                    </p>

                    <div className="rr-promo-item">
                        <span>♧</span>
                        Privacy
                    </div>

                    <div className="rr-promo-item">
                        <span>☆</span>
                        Promoted Listing
                    </div>

                    <div className="rr-promo-item">
                        <span>ⓕ</span>
                        Social Marketing
                    </div>

                    <div className="rr-promo-item">
                        <span>⌂</span>
                        Price Consultation
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            window.alert(
                                "Owner plans will be connected later."
                            )
                        }
                    >
                        Show Interest
                    </button>
                </aside>
            </div>
        </div>
    );
}

export default ResidentialRent;
