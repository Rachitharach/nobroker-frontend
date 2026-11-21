import React, { useState } from "react";
import {
    Box,
    Button,
    MenuItem,
    TextField,
    Typography,
    LinearProgress,
} from "@mui/material";

function CommercialResale({
    propertyDetails,
    updatePropertyDetail,
    propertyDetailsErrors = {},
    onContinue,
    submitting = false,
}) {
    const [activeSection, setActiveSection] = useState("property");

    const sections = [
        {
            id: "property",
            label: "Property Details",
            icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/HomeOutlined.png",
        },
        {
            id: "locality",
            label: "Location Details",
            icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/PinDropOutlined.png",
        },
        {
            id: "resale",
            label: "Resale Details",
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
            id: "additional",
            label: "Additional Information",
            icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/Description.png",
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

    // Update property value
    const updateValue = (name, value) => {
        updatePropertyDetail({
            target: { name, value },
        });
    };

    // Common input and dropdown
    const field = (
        name,
        label,
        options = null,
        placeholder = "Select",
        type = "text"
    ) => (
        <Box key={name} sx={{ width: "100%", minWidth: 0 }}>
            <Typography
                component="label"
                htmlFor={`cr-${name}`}
                sx={{
                    display: "block",
                    mb: 1,
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#444",
                }}
            >
                {label.replace("*", "")}
                {label.includes("*") && (
                    <Box component="span" sx={{ color: "red" }}>
                        {" "}*
                    </Box>
                )}
            </Typography>

            <TextField
                id={`cr-${name}`}
                name={name}
                select={Boolean(options)}
                type={type}
                fullWidth
                size="small"
                multiline={
                    !options &&
                    (name === "description" ||
                        name === "directionsTip")
                }
                minRows={
                    name === "description" ||
                    name === "directionsTip"
                        ? 4
                        : undefined
                }
                value={propertyDetails[name] ?? ""}
                onChange={updatePropertyDetail}
                placeholder={placeholder}
                error={Boolean(propertyDetailsErrors[name])}
                helperText={propertyDetailsErrors[name] || " "}
                inputProps={
                    type === "number" ? { min: 0 } : undefined
                }
                sx={{
                    "& .MuiOutlinedInput-root": {
                        borderRadius: 0,
                        background: "#fff",
                        fontSize: 14,
                        minHeight: 46,
                    },
                    "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#ccc",
                    },
                    "& .MuiFormHelperText-root": {
                        ml: 0,
                    },
                }}
            >
                {options &&
                    options.map((option) => (
                        <MenuItem key={option} value={option}>
                            {option}
                        </MenuItem>
                    ))}
            </TextField>
        </Box>
    );

    // Common grid layout
    const grid = {
        display: "grid",
        gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
        },
        columnGap: 5,
        rowGap: 2,
        alignItems: "start",
    };

    // Section heading
    const sectionTitle = (title) => (
        <Box
            sx={{
                px: { xs: 2, sm: 4 },
                py: 2.5,
                borderBottom: "1px solid #eee",
                mb: 3,
            }}
        >
            <Typography
                sx={{
                    fontSize: 19,
                    fontWeight: 600,
                    color: "#222",
                }}
            >
                {title}
            </Typography>
        </Box>
    );

    // Section validation
    const sectionValid = () => {
        const requiredFields = {
            property: [
                "commercialType",
                "buildingType",
                "propertyAge",
                "floor",
                "totalFloor",
                "area",
                "furnishing",
            ],

            locality: [
               
                "location",
                "address",
            ],

            resale: [
                "expectedPrice",
                "ownershipType",
                "availableFrom",
            ],

            amenities: [],
            gallery: [],
            additional: [],
            schedule: [],
        };

        const missing = requiredFields[activeSection].filter(
            (name) => {
                const value = propertyDetails[name];

                return (
                    value === undefined ||
                    value === null ||
                    String(value).trim() === ""
                );
            }
        );

        if (missing.length > 0) {
            const labels = {
                commercialType: "Commercial Property Type",
                buildingType: "Building Type",
                propertyAge: "Age of Property",
                floor: "Floor",
                totalFloor: "Total Floor",
                area: "Super Built Up Area",
                furnishing: "Furnishing",
                city: "City",
                location: "Locality",
                address: "Street / Area",
                expectedPrice: "Expected Price",
                ownershipType: "Ownership Type",
                availableFrom: "Available From",
            };

            window.alert(
                "Please fill: " +
                missing.map((name) => labels[name]).join(", ")
            );

            return false;
        }

        return true;
    };

    const handleNext = () => {
        if (!sectionValid()) return;

        if (activeIndex < sections.length - 1) {
            goToSection(sections[activeIndex + 1].id);
        } else if (onContinue) {
            onContinue();
        }
    };

    const handleBack = () => {
        if (activeIndex > 0) {
            goToSection(sections[activeIndex - 1].id);
        }
    };

    // Multiple-selection values
    const toggleArrayValue = (name, value, checked) => {
        const current = Array.isArray(propertyDetails[name])
            ? propertyDetails[name]
            : [];

        const updated = checked
            ? [...current, value]
            : current.filter((item) => item !== value);

        updateValue(name, updated);
    };

    // Reusable option buttons
    const optionButtons = (name, options) => (
        <Box
            sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1,
            }}
        >
            {options.map((option) => {
                const selected = propertyDetails[name] === option;

                return (
                    <Button
                        key={option}
                        onClick={() => updateValue(name, option)}
                        variant="contained"
                        sx={{
                            textTransform: "none",
                            borderRadius: 0,
                            px: 2,
                            py: 1,
                            fontSize: 13,
                            color: selected ? "#fff" : "#555",
                            background: selected ? "#009688" : "#f1f1f1",
                            boxShadow: "none",
                            "&:hover": {
                                background: selected
                                    ? "#008577"
                                    : "#e5e5e5",
                                boxShadow: "none",
                            },
                        }}
                    >
                        {option}
                    </Button>
                );
            })}
        </Box>
    );

    // Reusable multiple-selection buttons
    const multiOptionButtons = (name, options) => (
        <Box
            sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1,
            }}
        >
            {options.map((option) => {
                const selected = Array.isArray(propertyDetails[name])
                    ? propertyDetails[name].includes(option)
                    : false;

                return (
                    <Button
                        key={option}
                        onClick={() =>
                            toggleArrayValue(name, option, !selected)
                        }
                        sx={{
                            textTransform: "none",
                            fontSize: 13,
                            fontWeight: 400,
                            color: selected ? "#fff" : "#444",
                            backgroundColor: selected
                                ? "#009688"
                                : "#f1f1f1",
                            borderRadius: 0,
                            px: 2,
                            py: 1.2,
                            boxShadow: "none",
                            "&:hover": {
                                backgroundColor: selected
                                    ? "#008577"
                                    : "#e5e5e5",
                                boxShadow: "none",
                            },
                        }}
                    >
                        {option}
                    </Button>
                );
            })}
        </Box>
    );

    // Render active section
    const renderActiveSection = () => {
        switch (activeSection) {

            // ==========================================
            // 1. PROPERTY DETAILS
            // ==========================================

            case "property":
                return (
                    <Box>
                        {sectionTitle("Property Details")}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 3 }}>
                            <Box sx={grid}>
                                {field(
                                    "commercialType",
                                    "Property Type *",
                                    [
                                        "Office Space",
                                        "Shop",
                                        "Showroom",
                                        "Warehouse",
                                        "Godown",
                                        "Industrial Building",
                                        "Co-working Space",
                                        "Restaurant / Cafe",
                                        "Other",
                                    ]
                                )}

                                {field(
                                    "buildingType",
                                    "Building Type *",
                                    [
                                        "Standalone Building",
                                        "Business Park",
                                        "IT Park",
                                        "Commercial Complex",
                                        "Mall",
                                        "Industrial Building",
                                    ]
                                )}

                                {field(
                                    "propertyAge",
                                    "Age of Property *",
                                    [
                                        "Under Construction",
                                        "0-1 years",
                                        "1-5 years",
                                        "5-10 years",
                                        "10+ years",
                                    ]
                                )}

                                {field(
                                    "floor",
                                    "Floor *",
                                    [
                                        "Ground Floor",
                                        "1", "2", "3", "4", "5",
                                        "6", "7", "8", "9", "10+",
                                    ]
                                )}

                                {field(
                                    "totalFloor",
                                    "Total Floor *",
                                    [
                                        "1", "2", "3", "4", "5",
                                        "6", "7", "8", "9", "10",
                                        "11-15", "16-20", "20+",
                                    ]
                                )}

                                {field(
                                    "area",
                                    "Super Built Up Area *",
                                    null,
                                    "Super Built Up Area",
                                    "number"
                                )}

                                {field(
                                    "carpetArea",
                                    "Carpet Area",
                                    null,
                                    "Carpet Area",
                                    "number"
                                )}

                                {field(
                                    "furnishing",
                                    "Furnishing *",
                                    [
                                        "Fully-Furnished",
                                        "Semi-Furnished",
                                        "Unfurnished",
                                    ]
                                )}
                            </Box>

                            <Box sx={{ mt: 3 }}>
                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        fontWeight: 600,
                                        mb: 1.5,
                                    }}
                                >
                                    Other Features
                                </Typography>

                                {multiOptionButtons("otherFeatures", [
                                    "On Main Road",
                                    "Corner Property",
                                ])}
                            </Box>

                            <Box
                                sx={{
                                    mt: 3,
                                    p: 2,
                                    background: "#fff0d9",
                                    display: "grid",
                                    gridTemplateColumns: {
                                        xs: "1fr",
                                        sm: "40px 1fr 230px",
                                    },
                                    alignItems: "center",
                                    gap: 2,
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: 25,
                                        color: "#009688",
                                    }}
                                >
                                    ☎
                                </Typography>

                                <Typography sx={{ fontSize: 14 }}>
                                    Don't want to fill all the details?
                                    <br />
                                    Let us help you!
                                </Typography>

                                <Button
                                    variant="outlined"
                                    onClick={() =>
                                        window.alert(
                                            "Callback assistance will be connected later."
                                        )
                                    }
                                    sx={{
                                        color: "#009688",
                                        borderColor: "#009688",
                                        textTransform: "none",
                                    }}
                                >
                                    I'm interested
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                );

            // ==========================================
            // 2. LOCATION DETAILS
            // ==========================================

            case "locality":
                return (
                    <Box>
                        {sectionTitle("Location Details")}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 3 }}>
                            <Box sx={grid}>
                                {field(
                                    "city",
                                    "City *",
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
                                    "Locality *",
                                    null,
                                    "e.g. Electronic City"
                                )}

                                {field(
                                    "address",
                                    "Street / Area *",
                                    null,
                                    "e.g. Evergreen street"
                                )}

                                {field(
                                    "landmark",
                                    "Landmark",
                                    null,
                                    "Popular landmark nearby"
                                )}
                            </Box>

                            <Box sx={{ mt: 4 }}>
                                <Typography
                                    sx={{
                                        fontSize: 16,
                                        fontWeight: 500,
                                        mb: 1,
                                    }}
                                >
                                    ◉ Mark Locality on Map
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "#888",
                                        fontSize: 14,
                                        mb: 2,
                                    }}
                                >
                                    Set property location using the map.
                                </Typography>

                                <Box
                                    sx={{
                                        height: 400,
                                        border: "1px solid #ddd",
                                    }}
                                >
                                    <iframe
                                        title="Property location map"
                                        src="https://maps.google.com/maps?q=Bengaluru%2C%20Karnataka%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        loading="lazy"
                                    />
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                );

            // ==========================================
            // 3. RESALE DETAILS
            // ==========================================

            case "resale":
                return (
                    <Box>
                        {sectionTitle("Resale Details")}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 4 }}>

                            <Box sx={grid}>
                                {field(
                                    "expectedPrice",
                                    "Expected Price *",
                                    null,
                                    "Enter Amount",
                                    "number"
                                )}

                                {field(
                                    "ownershipType",
                                    "Ownership Type *",
                                    [
                                        "Freehold",
                                        "Leasehold",
                                        "Power of Attorney",
                                        "Co-operative Society",
                                    ]
                                )}
                            </Box>

                            <Box sx={{ mt: 1 }}>
                                <label
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "8px",
                                        fontSize: "14px",
                                        color: "#444",
                                    }}
                                >
                                    <input
                                        type="checkbox"
                                        checked={
                                            propertyDetails.priceNegotiable === true ||
                                            propertyDetails.priceNegotiable === "Yes"
                                        }
                                        onChange={(event) =>
                                            updateValue(
                                                "priceNegotiable",
                                                event.target.checked
                                            )
                                        }
                                    />
                                    Price Negotiable
                                </label>
                            </Box>

                            <Box sx={{ mt: 3, width: { xs: "100%", sm: "50%" } }}>
                                {field(
                                    "availableFrom",
                                    "Available From *",
                                    null,
                                    "Select date",
                                    "date"
                                )}
                            </Box>

                            <Box sx={{ mt: 2 }}>
                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        fontWeight: 600,
                                        mb: 1.5,
                                    }}
                                >
                                    Ideal For
                                    <Box
                                        component="span"
                                        sx={{
                                            fontSize: 12,
                                            color: "#888",
                                            ml: 1,
                                        }}
                                    >
                                        ⓘ
                                    </Box>
                                </Typography>

                                {multiOptionButtons("idealFor", [
                                    "Bank",
                                    "Service Center",
                                    "Show Room",
                                    "ATM",
                                    "Retail",
                                ])}
                            </Box>

                            <Box sx={{ mt: 2, width: { xs: "100%", sm: "55%" } }}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    placeholder="Add other tags"
                                    value={propertyDetails.otherTags ?? ""}
                                    onChange={updatePropertyDetail}
                                    name="otherTags"
                                    sx={{
                                        "& .MuiOutlinedInput-root": {
                                            borderRadius: 0,
                                            minHeight: 46,
                                        },
                                    }}
                                />
                            </Box>
                        </Box>
                    </Box>
                );

            // ==========================================
            // 4. AMENITIES
            // ==========================================

            case "amenities":
                return (
                    <Box>
                        {sectionTitle("Amenities")}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 4 }}>
                            <Box sx={grid}>
                                {field(
                                    "powerBackup",
                                    "Power Backup *",
                                    [
                                        "None",
                                        "Partial",
                                        "Full",
                                    ]
                                )}

                                {field(
                                    "lift",
                                    "Lift *",
                                    ["Yes", "No"]
                                )}

                                {field(
                                    "parking",
                                    "Parking",
                                    ["Bike", "Car", "Both", "None"]
                                )}

                                {field(
                                    "waterSupply",
                                    "Water Supply",
                                    [
                                        "Corporation",
                                        "Borewell",
                                        "Both",
                                    ]
                                )}

                                {field(
                                    "waterStorage",
                                    "Water Storage Facility",
                                    ["Yes", "No"]
                                )}

                                {field(
                                    "security",
                                    "Security",
                                    ["Yes", "No"]
                                )}

                                {field(
                                    "wifi",
                                    "Wifi",
                                    ["Yes", "No"]
                                )}

                                {field(
                                    "propertyCondition",
                                    "Current Property Condition?",
                                    [
                                        "Ready to move",
                                        "Under renovation",
                                        "Under construction",
                                    ]
                                )}

                                {field(
                                    "businessType",
                                    "What business is currently running?",
                                    [
                                        "Office",
                                        "Retail",
                                        "Restaurant",
                                        "Warehouse",
                                        "None",
                                        "Other",
                                    ]
                                )}
                            </Box>

                            <Box sx={{ mt: 3 }}>
                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        fontWeight: 600,
                                        mb: 1.5,
                                    }}
                                >
                                    Additional Facilities
                                </Typography>

                                <Box sx={grid}>
                                    {[
                                        ["petAllowed", "Pet Allowed"],
                                        ["gym", "Gym"],
                                        ["nonVegAllowed", "Non-Veg Allowed"],
                                        ["gatedSecurity", "Gated Security"],
                                    ].map(([name, label]) => (
                                        <Box
                                            key={name}
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                                border: "1px solid #ddd",
                                                p: 1.5,
                                            }}
                                        >
                                            <Typography sx={{ fontSize: 14 }}>
                                                {label}
                                            </Typography>

                                            <Box sx={{ display: "flex", gap: 1 }}>
                                                {["No", "Yes"].map((option) => (
                                                    <Button
                                                        key={option}
                                                        size="small"
                                                        variant={
                                                            propertyDetails[name] === option
                                                                ? "contained"
                                                                : "outlined"
                                                        }
                                                        onClick={() =>
                                                            updateValue(name, option)
                                                        }
                                                        sx={{
                                                            textTransform: "none",
                                                        }}
                                                    >
                                                        {option}
                                                    </Button>
                                                ))}
                                            </Box>
                                        </Box>
                                    ))}
                                </Box>
                            </Box>

                            <Box sx={{ mt: 3 }}>
                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        fontWeight: 600,
                                        mb: 1.5,
                                    }}
                                >
                                    Do you have more similar units/properties available?
                                </Typography>

                                {optionButtons("similarUnitsAvailable", [
                                    "No",
                                    "Yes",
                                ])}
                            </Box>

                            <Box sx={{ mt: 4 }}>
                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        fontWeight: 600,
                                        mb: 1.5,
                                    }}
                                >
                                    Add Directions Tip for your buyers
                                </Typography>

                                <Box
                                    sx={{
                                        background: "#e1f1f7",
                                        p: 2,
                                        mb: 2,
                                        width: "fit-content",
                                        maxWidth: "100%",
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontSize: 13,
                                            color: "#3985a6",
                                        }}
                                    >
                                        📍 Don't want calls asking location?
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 13,
                                            color: "#3985a6",
                                        }}
                                    >
                                        Add directions to reach using landmarks.
                                    </Typography>
                                </Box>

                                <TextField
                                    fullWidth
                                    multiline
                                    minRows={4}
                                    name="directionsTip"
                                    value={propertyDetails.directionsTip ?? ""}
                                    onChange={updatePropertyDetail}
                                    placeholder="Eg. Take the road opposite to Amrita College, take right after 300m..."
                                    sx={{
                                        "& .MuiOutlinedInput-root": {
                                            borderRadius: 0,
                                            fontSize: 14,
                                        },
                                    }}
                                />
                            </Box>
                        </Box>
                    </Box>
                );

            // ==========================================
            // 5. GALLERY
            // ==========================================

            case "gallery":
                return (
                    <Box>
                        {sectionTitle("Upload photos & videos")}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 4 }}>
                            <Box
                                sx={{
                                    border: "1px solid #ddd",
                                    background: "#fafafa",
                                    minHeight: 220,
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    textAlign: "center",
                                    p: 3,
                                    gap: 1.5,
                                }}
                            >
                                <Typography sx={{ fontSize: 32 }}>
                                    📷
                                </Typography>

                                <Typography sx={{ fontWeight: 600 }}>
                                    Add photos to get more responses.
                                </Typography>

                                <Typography sx={{ color: "#777", fontSize: 14 }}>
                                    Select property images from your device.
                                </Typography>

                                <Button
                                    component="label"
                                    variant="contained"
                                    sx={{
                                        background: "#009688",
                                        textTransform: "none",
                                        mt: 1,
                                    }}
                                >
                                    Add Photos

                                    <input
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        hidden
                                        onChange={(event) => {
                                            updateValue(
                                                "images",
                                                Array.from(event.target.files || [])
                                            );
                                        }}
                                    />
                                </Button>

                                {Array.isArray(propertyDetails.images) &&
                                    propertyDetails.images.length > 0 && (
                                        <Typography sx={{ fontSize: 13 }}>
                                            {propertyDetails.images.length} photos selected
                                        </Typography>
                                    )}
                            </Box>

                            <Box sx={{ my: 4, textAlign: "center" }}>
                                <Typography sx={{ color: "#888" }}>
                                    OR
                                </Typography>

                                <Typography sx={{ fontWeight: 600, mt: 2 }}>
                                    We can upload photos on your behalf
                                </Typography>

                                <Box
                                    sx={{
                                        display: "flex",
                                        justifyContent: "center",
                                        flexWrap: "wrap",
                                        gap: 3,
                                        mt: 3,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            border: "1px solid #ddd",
                                            p: 2,
                                            minWidth: 220,
                                        }}
                                    >
                                        <Typography>
                                            WhatsApp us on
                                        </Typography>

                                        <Typography sx={{ fontWeight: 600 }}>
                                            0-9241-700-000
                                        </Typography>
                                    </Box>

                                    <Box
                                        sx={{
                                            border: "1px solid #ddd",
                                            p: 2,
                                            minWidth: 220,
                                        }}
                                    >
                                        <Typography>
                                            Email to
                                        </Typography>

                                        <Typography sx={{ fontWeight: 600 }}>
                                            photos@nobroker.in
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>

                            <Box
                                sx={{
                                    border: "1px solid #ddd",
                                    background: "#fafafa",
                                    minHeight: 190,
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 1.5,
                                    p: 3,
                                }}
                            >
                                <Typography sx={{ fontSize: 30 }}>
                                    ▷
                                </Typography>

                                <Typography sx={{ fontWeight: 600 }}>
                                    Add videos to get more responses.
                                </Typography>

                                <Button
                                    component="label"
                                    variant="contained"
                                    sx={{
                                        background: "#009688",
                                        textTransform: "none",
                                    }}
                                >
                                    Add Videos

                                    <input
                                        type="file"
                                        accept="video/*"
                                        multiple
                                        hidden
                                        onChange={(event) => {
                                            updateValue(
                                                "videos",
                                                Array.from(event.target.files || [])
                                            );
                                        }}
                                    />
                                </Button>

                                {Array.isArray(propertyDetails.videos) &&
                                    propertyDetails.videos.length > 0 && (
                                        <Typography sx={{ fontSize: 13 }}>
                                            {propertyDetails.videos.length} videos selected
                                        </Typography>
                                    )}
                            </Box>
                        </Box>
                    </Box>
                );

            // ==========================================
            // 6. ADDITIONAL INFORMATION
            // ==========================================

            case "additional":
                return (
                    <Box>
                        {sectionTitle("Additional Information")}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 4 }}>
                            {field(
                                "description",
                                "Property Description",
                                null,
                                "Provide any specific description about your property like furnishing and other amenities..."
                            )}

                            <Box sx={{ ...grid, mt: 2 }}>
                                {field(
                                    "previousOccupancy",
                                    "Previous Occupancy",
                                    [
                                        "Self Occupied",
                                        "Vacant",
                                        "Tenanted",
                                    ]
                                )}

                                {field(
                                    "propertyShownBy",
                                    "Who will show the property? *",
                                    [
                                        "Owner",
                                        "Tenant",
                                        "Caretaker",
                                        "Broker",
                                    ]
                                )}

                                {field(
                                    "propertyPainted",
                                    "I want to get my property painted",
                                    ["Yes", "No"]
                                )}

                                {field(
                                    "propertyCleaned",
                                    "I want to get my property cleaned",
                                    ["Yes", "No"]
                                )}

                                {field(
                                    "secondaryNumber",
                                    "Secondary Number",
                                    null,
                                    "Secondary Number",
                                    "tel"
                                )}
                            </Box>
                        </Box>
                    </Box>
                );

            // ==========================================
            // 7. SCHEDULE
            // ==========================================

            case "schedule":
                return (
                    <Box>
                        {sectionTitle(
                            "Make house visits hassle-free by providing your availability"
                        )}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 4 }}>

                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: {
                                        xs: "1fr",
                                        sm: "repeat(2, minmax(0, 1fr))",
                                    },
                                    gap: 2,
                                    mb: 4,
                                }}
                            >
                                <Box
                                    sx={{
                                        border: "1px solid #eee",
                                        p: 2,
                                    }}
                                >
                                    <Typography sx={{ fontSize: 17, mb: 1 }}>
                                        Freshly painted properties get sold out
                                        <Box
                                            component="span"
                                            sx={{
                                                color: "#009688",
                                                fontWeight: 600,
                                            }}
                                        >
                                            {" "}73% faster
                                        </Box>
                                    </Typography>

                                    <Typography sx={{ fontSize: 13, color: "#777", mb: 2 }}>
                                        Get professional painting services at the best prices.
                                    </Typography>

                                    <Button
                                        onClick={() =>
                                            window.alert(
                                                "Painting service will be connected later."
                                            )
                                        }
                                        sx={{
                                            background: "#009688",
                                            color: "#fff",
                                            textTransform: "none",
                                            "&:hover": {
                                                background: "#00796b",
                                            },
                                        }}
                                    >
                                        Book Now
                                    </Button>
                                </Box>

                                <Box
                                    sx={{
                                        border: "1px solid #eee",
                                        p: 2,
                                    }}
                                >
                                    <Typography sx={{ fontSize: 17, mb: 1 }}>
                                        Get your property buyer-ready with
                                        <Box
                                            component="span"
                                            sx={{
                                                color: "#009688",
                                                fontWeight: 600,
                                            }}
                                        >
                                            {" "}Deep Cleaning
                                        </Box>
                                    </Typography>

                                    <Typography sx={{ fontSize: 13, color: "#777", mb: 2 }}>
                                        Trusted by 50,000+ owners.
                                    </Typography>

                                    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                                        <Button
                                            onClick={() =>
                                                window.alert(
                                                    "Cleaning service will be connected later."
                                                )
                                            }
                                            sx={{
                                                background: "#009688",
                                                color: "#fff",
                                                textTransform: "none",
                                                "&:hover": {
                                                    background: "#00796b",
                                                },
                                            }}
                                        >
                                            Book Now
                                        </Button>

                                        <Button
                                            onClick={() =>
                                                updateValue("deepCleaningInterested", false)
                                            }
                                            sx={{
                                                background: "#eee",
                                                color: "#555",
                                                textTransform: "none",
                                            }}
                                        >
                                            I Don't Want Cleaning
                                        </Button>
                                    </Box>
                                </Box>
                            </Box>

                            <Typography
                                sx={{
                                    fontSize: 14,
                                    fontWeight: 600,
                                    mb: 1.5,
                                }}
                            >
                                Availability
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 2,
                                    mb: 4,
                                }}
                            >
                                {[
                                    {
                                        label: "Everyday",
                                        subLabel: "Mon-Sun",
                                    },
                                    {
                                        label: "Weekday",
                                        subLabel: "Mon-Fri",
                                    },
                                    {
                                        label: "Weekend",
                                        subLabel: "Sat-Sun",
                                    },
                                ].map((item) => (
                                    <Button
                                        key={item.label}
                                        onClick={() =>
                                            updateValue("visitDays", item.label)
                                        }
                                        variant="outlined"
                                        sx={{
                                            display: "flex",
                                            flexDirection: "column",
                                            textTransform: "none",
                                            color:
                                                propertyDetails.visitDays === item.label
                                                    ? "#009688"
                                                    : "#555",
                                            borderColor:
                                                propertyDetails.visitDays === item.label
                                                    ? "#009688"
                                                    : "#ccc",
                                            borderRadius: 0,
                                            px: 3,
                                        }}
                                    >
                                        {item.label}

                                        <Typography sx={{ fontSize: 11 }}>
                                            {item.subLabel}
                                        </Typography>
                                    </Button>
                                ))}
                            </Box>

                            <Typography
                                sx={{
                                    fontSize: 14,
                                    fontWeight: 600,
                                    mb: 1.5,
                                }}
                            >
                                Select Time Schedule
                            </Typography>

                            <Box sx={grid}>
                                {field(
                                    "visitStartTime",
                                    "Start Time",
                                    null,
                                    "Start time",
                                    "time"
                                )}

                                {field(
                                    "visitEndTime",
                                    "End Time",
                                    null,
                                    "End time",
                                    "time"
                                )}
                            </Box>

                            <Box sx={{ mt: 2 }}>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={
                                            propertyDetails.availableAllDay === true ||
                                            propertyDetails.availableAllDay === "Yes"
                                        }
                                        onChange={(event) =>
                                            updateValue(
                                                "availableAllDay",
                                                event.target.checked
                                            )
                                        }
                                    />
                                    {" "}Available All Day
                                </label>
                            </Box>
                        </Box>
                    </Box>
                );

            default:
                return null;
        }
    };

    // ==========================================
    // MAIN COMPONENT UI
    // ==========================================

    return (
        <Box sx={{ background: "#f1f1f1" }}>
            <Box
                sx={{
                    width: "75%",
                    minHeight: "100vh",
                    background: "#f1f1f1",
                    pb: 10,
                    marginLeft: "12.5%",
                    "@media (max-width: 900px)": {
                        width: "100%",
                        marginLeft: 0,
                    },
                }}
            >

                {/* TOP BAR */}

                <Box
                    sx={{
                        height: 56,
                        width: "97%",
                        background: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        px: 3,
                        mb: 1,
                        ml: 2,
                        borderBottom: "1px solid #eee",
                    }}
                >
                    <Box
                        component="img"
                        src="https://assets.nobroker.in/nb-new/public/Pyp-Form/commercial.png"
                        sx={{
                            height: 25,
                            width: 25,
                            objectFit: "contain",
                        }}
                    />

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            width: { xs: "65%", sm: "45%" },
                        }}
                    >
                        <LinearProgress
                            variant="determinate"
                            value={progress}
                            sx={{
                                flex: 1,
                                height: 5,
                                background: "#eee",
                                "& .MuiLinearProgress-bar": {
                                    background: "#009688",
                                },
                            }}
                        />

                        <Typography
                            sx={{
                                fontSize: 13,
                                whiteSpace: "nowrap",
                            }}
                        >
                            {progress}% Done
                        </Typography>

                        <Button
                            variant="contained"
                            sx={{
                                background: "#ff3154",
                                textTransform: "none",
                                borderRadius: 0,
                            }}
                            onClick={() =>
                                window.alert("Preview will be connected later.")
                            }
                        >
                            Preview
                        </Button>
                    </Box>
                </Box>

                {/* MAIN THREE COLUMN LAYOUT */}

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "160px minmax(0, 1fr) 160px",
                        },
                        gap: 1.5,
                        px: { xs: 1, md: 1.5 },
                        alignItems: "stretch",
                    }}
                >

                    {/* LEFT SIDEBAR */}

                    <Box
                        sx={{
                            background: "#fff",
                            minHeight: 700,
                        }}
                    >
                        {sections.map((section) => (
                            <Box
                                key={section.id}
                                onClick={() => goToSection(section.id)}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                    minHeight: 75,
                                    px: 2,
                                    py: 1.5,
                                    cursor: "pointer",
                                    borderBottom: "1px solid #eee",
                                    borderLeft:
                                        activeSection === section.id
                                            ? "5px solid #009688"
                                            : "5px solid transparent",
                                    color:
                                        activeSection === section.id
                                            ? "#333"
                                            : "#777",
                                    background: "#fff",
                                    "&:hover": {
                                        background: "#fafafa",
                                    },
                                }}
                            >
                                <Box
                                    component="img"
                                    src={section.icon}
                                    alt=""
                                    sx={{
                                        width: 30,
                                        height: 30,
                                        objectFit: "contain",
                                        flexShrink: 0,
                                    }}
                                />

                                <Typography
                                    sx={{
                                        fontSize: 15,
                                        fontWeight:
                                            activeSection === section.id
                                                ? 600
                                                : 400,
                                        lineHeight: 1.5,
                                    }}
                                >
                                    {section.label}
                                </Typography>
                            </Box>
                        ))}
                    </Box>

                    {/* CENTRE FORM */}

                    <Box
                        sx={{
                            background: "#fff",
                            minWidth: 0,
                            minHeight: 700,
                        }}
                    >
                        {renderActiveSection()}
                    </Box>

                    {/* RIGHT SIDEBAR */}

                    <Box
                        sx={{
                            background: "#fff",
                            p: 1.5,
                        }}
                    >
                        <Box
                            sx={{
                                border: "1px solid #eee",
                                p: 1.5,
                                textAlign: "center",
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: 18,
                                    color: "#526d8a",
                                    mb: 2,
                                }}
                            >
                                Get Tenants Faster
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 14,
                                    lineHeight: 1.7,
                                    color: "#444",
                                    mb: 2,
                                }}
                            >
                                Subscribe to our owner plans and find buyers
                                quickly and with ease.
                            </Typography>

                            {[
                                ["♧", "Privacy"],
                                ["☆", "Promoted Listing"],
                                ["ⓕ", "Social Marketing"],
                                ["♧", "Price Consultation"],
                            ].map(([symbol, label]) => (
                                <Box key={label} sx={{ mb: 2 }}>
                                    <Typography
                                        sx={{
                                            fontSize: 34,
                                            color: "#526d8a",
                                            lineHeight: 1.2,
                                        }}
                                    >
                                        {symbol}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 12,
                                            color: "#526d8a",
                                        }}
                                    >
                                        {label}
                                    </Typography>
                                </Box>
                            ))}

                            <Button
                                fullWidth
                                variant="contained"
                                sx={{
                                    background: "#009688",
                                    textTransform: "none",
                                    fontWeight: 600,
                                    "&:hover": {
                                        background: "#00796b",
                                    },
                                }}
                                onClick={() =>
                                    window.alert(
                                        "Show Interest will be connected later."
                                    )
                                }
                            >
                                Show Interest
                            </Button>
                        </Box>
                    </Box>
                </Box>

                {/* FIXED BOTTOM BUTTONS */}

                <Box
                    sx={{
                        position: "fixed",
                        bottom: 0,
                        left: 0,
                        width: "100%",
                        minHeight: 70,
                        background: "#fff",
                        boxShadow: "0 -2px 8px rgba(0,0,0,0.12)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 2,
                        zIndex: 1000,
                    }}
                >
                    {activeIndex > 0 && (
                        <Button
                            onClick={handleBack}
                            variant="contained"
                            sx={{
                                background: "#888",
                                minWidth: 100,
                                borderRadius: 0,
                                textTransform: "none",
                                fontWeight: 600,
                            }}
                        >
                            Back
                        </Button>
                    )}

                    <Button
                        onClick={handleNext}
                        disabled={submitting}
                        variant="contained"
                        sx={{
                            background: "#ff3154",
                            minWidth: 190,
                            py: 1.3,
                            borderRadius: 0,
                            fontWeight: 600,
                            textTransform: "none",
                            "&:hover": {
                                background: "#e32949",
                            },
                        }}
                    >
                        {activeIndex === sections.length - 1
                            ? submitting
                                ? "Posting..."
                                : "Finish Posting"
                            : "Save & Continue"}
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}

export default CommercialResale;