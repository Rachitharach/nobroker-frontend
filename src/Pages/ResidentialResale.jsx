
import React, { useState } from "react";
import {
    Box,
    Grid,
    Paper,
    Typography,
    TextField,
    MenuItem,
    Button,
    Checkbox,
    FormControlLabel,
    LinearProgress,
    Divider,
} from "@mui/material";
import { grey } from "@mui/material/colors";

const teal = "#009688";
const pink = "#ff3154";

const propertyTypes = [
    "Apartment",
    "Independent House",
    "Villa",
    "Independent Floor",
];

const bhkTypes = [
    "1 RK",
    "1 BHK",
    "2 BHK",
    "3 BHK",
    "4 BHK",
    "5+ BHK",
];

const inputStyle = {
    "& .MuiOutlinedInput-root": {
        borderRadius: 2,
        backgroundColor: "#fff",
        minHeight: 46,
    },
};

const sections = [
    "Property Details",
    "Locality Details",
    "Resale Details",
    "Amenities",
    "Gallery",
    "Additional Information",
    "Schedule",
];

function ResidentialResale({
    propertyDetails,
    updatePropertyDetail,
    propertyDetailsErrors,
    onContinue,
    submitting,
    city,
    updateCity,
}) {
    const [activeStep, setActiveStep] = useState(0);

    const [selectedAmenities, setSelectedAmenities] = useState(
        propertyDetails.amenities || []
    );

    // Update amenities
    const updateAmenity = (amenity, checked) => {
        const updated = checked
            ? [...selectedAmenities, amenity]
            : selectedAmenities.filter((item) => item !== amenity);

        setSelectedAmenities(updated);

        updatePropertyDetail({
            target: {
                name: "amenities",
                value: updated,
            },
        });
    };

    // Dropdown and normal input field
    const field = (label, name, options = null, required = false) => (
        <Box sx={{ mb: 3, width: "100%", minWidth: 0 }}>
            <Typography
                sx={{
                    fontWeight: 400,
                    fontSize: 14,
                    mb: 1,
                    color: "#444",
                   
                }}
            >
                {label}{required ? "*" : ""}
            </Typography>

            <TextField
                fullWidth
                size="small"
                select={Boolean(options)}
                name={name}
                value={propertyDetails[name] || ""}
                onChange={updatePropertyDetail}
                placeholder={label}
                error={Boolean(propertyDetailsErrors?.[name])}
                helperText={propertyDetailsErrors?.[name] || ""}
                sx={inputStyle}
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

    // Number input field
    const numberField = (label, name, required = false) => (
        <Box sx={{ mb: 3, width: "100%", minWidth: 0 }}>
            <Typography
                sx={{
                    fontWeight: 400,
                    fontSize: 14,
                    mb: 1,
                    color: "#444",
                    borderRadius:2,
                }}
            >
                {label}{required ? "*" : ""}
            </Typography>

            <TextField
                fullWidth
                size="small"
                type="number"
                name={name}
                value={propertyDetails[name] || ""}
                onChange={updatePropertyDetail}
                error={Boolean(propertyDetailsErrors?.[name])}
                helperText={propertyDetailsErrors?.[name] || ""}
                sx={inputStyle}
            />
        </Box>
    );

    // Text input field
    const textField = (label, name, required = false, multiline = false) => (
        <Box sx={{ mb: 3, width: "100%", minWidth: 0 }}>
            <Typography
                sx={{
                    fontWeight: 600,
                    fontSize: 14,
                    mb: 1,
                    color: "#444",
                    borderRadius:2,
                }}
            >
                {label}{required ? "*" : ""}
            </Typography>

            <TextField
                fullWidth
                size="small"
                name={name}
                multiline={multiline}
                rows={multiline ? 4 : 1}
                value={propertyDetails[name] || ""}
                onChange={updatePropertyDetail}
                error={Boolean(propertyDetailsErrors?.[name])}
                helperText={propertyDetailsErrors?.[name] || ""}
                sx={inputStyle}
            />
        </Box>
    );

    // Next section
    const handleNext = () => {
         console.log("Finish button clicked");
    
        if (activeStep === sections.length - 1) {
            console.log("Final step reached");
        console.log("onContinue function:", onContinue);
            onContinue();
            return;
        }

        setActiveStep((previous) => previous + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Previous section
    const handleBack = () => {
        setActiveStep((previous) => Math.max(0, previous - 1));
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const amenities = [
        "Club House",
        "Swimming Pool",
        "Lift",
        "Fire Safety",
        "Intercom",
        "Children Play Area",
        "Shopping Center",
        "Park",
        "Sewage Treatment Plant",
        "Visitor Parking",
        "Gas Pipeline",
        "Internet Provider",
    ];

    const headings = [
        "Property Details",
        "Provide location details",
        "Resale Details",
        "Provide additional details about your property to get maximum visibility",
        "Upload photos & videos",
        "Additional Information",
        "Make house visits hassle-free by providing us your availability",
    ];

    return (
        <Box
            sx={{
                background: "#f3f3f3",
                minHeight: "100vh",
                overflowX: "hidden",
            }}
        >
            {/* TOP HEADER */}
            <Paper
                square
                elevation={1}
                sx={{
                    minHeight: 58,
                    width: { xs: "100%", md: "69%" },
                    px: 3,
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                    ml: { xs: 0, md: "254px" },
                    boxSizing: "border-box",
                }}
            >
                <Box
                    sx={{
                        maxWidth: "1300px",
                        width: "100%",
                        minHeight: 58,
                        mx: "auto",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                    }}
                >
                    <Box
                        component="img"
                        src="https://assets.nobroker.in/nb-new/public/Pyp-Form/resale_logo.png"
                        alt="NoBroker"
                        sx={{
                            maxWidth: 160,
                            maxHeight: 40,
                            objectFit: "contain",
                        }}
                    />

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                        }}
                    >
                        <Box sx={{ width: { xs: 70, sm: 150, md: 230 } }}>
                            <LinearProgress
                                variant="determinate"
                                value={(activeStep / sections.length) * 100}
                                sx={{
                                    height: 6,
                                    background: "#eee",
                                    "& .MuiLinearProgress-bar": {
                                        backgroundColor: teal,
                                    },
                                }}
                            />
                        </Box>

                        <Typography sx={{ fontSize: 14 }}>
                            {Math.round(
                                (activeStep / sections.length) * 100
                            )}% Done
                        </Typography>

                        <Button
                            variant="contained"
                            sx={{
                                background: pink,
                                borderRadius: 0,
                                textTransform: "none",
                                "&:hover": {
                                    background: "#e92346",
                                },
                            }}
                        >
                            Preview
                        </Button>
                    </Box>
                </Box>
            </Paper>

            {/* MAIN LAYOUT */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "150px minmax(0, 790px) 150px",
                    },
                    gap: 2,
                    p: { xs: 1, md: 1 },
                    alignItems: "start",
                    ml: { xs: 0, md: "250px" },
                    boxSizing: "border-box",
                }}
            >
                {/* LEFT STEPS */}
                <Paper
                    square
                    elevation={0}
                    sx={{
                        display: { xs: "none", md: "block" },
                    }}
                >
                    {sections.map((section, index) => (
                        <Box
                            key={section}
                            onClick={() => setActiveStep(index)}
                            sx={{
                                minHeight: 75,
                                px: 2,
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                                cursor: "pointer",
                                borderBottom: "1px solid #eee",
                                borderLeft:
                                    activeStep === index
                                        ? `5px solid ${teal}`
                                        : "5px solid transparent",
                                color:
                                    activeStep === index ? "#222" : "#777",
                                fontWeight:
                                    activeStep === index ? 600 : 400,
                            }}
                        >
                            <Box
                                component="img"
                                src={[
                                    "https://assets.nobroker.in/nb-new/public/MaterialIcons/HomeOutlined.png",
                                    "https://assets.nobroker.in/nb-new/public/MaterialIcons/PinDropOutlined.png",
                                    "https://assets.nobroker.in/nb-new/public/MaterialIcons/Business.png",
                                    "https://assets.nobroker.in/nb-new/public/MaterialIcons/KitchenOutlined.png",
                                    "https://assets.nobroker.in/nb-new/public/MaterialIcons/LinkedCameraOutlined.png",
                                    "https://assets.nobroker.in/nb-new/public/MaterialIcons/Description.png",
                                    "https://assets.nobroker.in/nb-new/public/MaterialIcons/DateRangeOutlined.png",
                                ][index]}
                                alt="section icon"
                                sx={{
                                    width: 20,
                                    height: 20,
                                    objectFit: "contain",
                                }}
                            />

                            <Typography sx={{ fontSize: 15 }}>
                                {section}
                            </Typography>
                        </Box>
                    ))}
                </Paper>

                {/* CENTER CONTENT */}
                <Paper
                    square
                    elevation={0}
                    sx={{
                        minHeight: "85vh",
                        minWidth: 0,
                        width: "100%",
                    }}
                >
                    {/* SECTION HEADER */}
                    <Box
                        sx={{
                            px: { xs: 2, md: 4 },
                            py: 3,
                            borderBottom: "1px solid #eee",
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: 16,
                                fontWeight: 600,
                            }}
                        >
                            {headings[activeStep]}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            p: { xs: 2, md: 4 },
                            width: "100%",
                            boxSizing: "border-box",
                        }}
                    >
                        {/* ================================== */}
                        {/* 1. PROPERTY DETAILS */}
                        {/* ================================== */}

                        {activeStep === 0 && (
                            <Box sx={{ width: "100%", maxWidth: 790  }}>

                                {/* Property Type */}
                                <Box
                                    sx={{
                                        width: 324,
                                        maxWidth: "100%",
                                        fontWeight:400,
                                    }}
                                >
                                    {field(
                                        "Property Type",
                                        "apartmentType",
                                        propertyTypes,
                                        true
                                    )}
                                </Box>

                                {/* BHK Type */}
                                <Box
                                    sx={{
                                        width: 324,
                                        maxWidth: "100%",
                                    }}
                                >
                                    {field(
                                        "BHK Type",
                                        "bhkType",
                                        bhkTypes,
                                        true
                                    )}
                                </Box>

                                {/* Ownership Type */}
                                <Box
                                    sx={{
                                        width: 324,
                                        maxWidth: "100%",
                                    }}
                                >
                                    {field(
                                        "Ownership Type",
                                        "ownershipType",
                                        [
                                            "Freehold",
                                            "Leasehold",
                                            "Co-operative Society",
                                            "Power of Attorney",
                                        ],
                                        true
                                    )}
                                </Box>

                                {/* Built Up Area */}
                                <Box
                                    sx={{
                                        width: 324,
                                        maxWidth: "100%",
                                    }}
                                >
                                    {numberField(
                                        "Built Up Area (Sq.ft.)",
                                        "area",
                                        true
                                    )}
                                </Box>

                                {/* Carpet Area */}
                                <Box
                                    sx={{
                                        width: 324,
                                        maxWidth: "100%",
                                    }}
                                >
                                    {numberField(
                                        "Carpet Area (Sq.ft.)",
                                        "carpetArea"
                                    )}
                                </Box>

                                {/* PROPERTY AGE AND FACING */}
                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: {
                                            xs: "1fr",
                                            sm: "minmax(0, 324px) minmax(0, 324px)",
                                        },
                                        columnGap: 7,
                                        width: "100%",
                                        maxWidth: 700,
                                    }}
                                >
                                    {field(
                                        "Property Age",
                                        "propertyAge",
                                        [
                                            "Under Construction",
                                            "0-1 years",
                                            "1-5 years",
                                            "5-10 years",
                                            "10+ years",
                                        ],
                                        true
                                    )}

                                    {field(
                                        "Facing",
                                        "facing",
                                        [
                                            "East",
                                            "West",
                                            "North",
                                            "South",
                                            "North-East",
                                            "North-West",
                                            "South-East",
                                            "South-West",
                                        ],
                                        true
                                    )}
                                </Box>

                                {/* FLOOR TYPE, FLOOR AND TOTAL FLOOR */}
                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: {
                                            xs: "1fr",
                                            sm: "minmax(0, 324px) minmax(0, 182px) minmax(0, 184px)",
                                        },
                                        columnGap: 4,
                                        width: "100%",
                                        maxWidth: 790,
                                    }}
                                >
                                    {field(
                                        "Floor Type",
                                        "floorType",
                                        [
                                            "vetrified Tiles",
                                            "Mosaic",
                                            "Marble/Granite",
                                            "Wooden",
                                            "Cement",
                                        ]
                                    )}

                                    {field(
                                        "Floor",
                                        "floor",
                                        [
                                            "Ground",
                                            ...Array.from(
                                                { length: 50 },
                                                (_, i) => String(i + 1)
                                            ),
                                        ],
                                        true
                                    )}

                                    {field(
                                        "Total Floor",
                                        "totalFloor",
                                        Array.from(
                                            { length: 50 },
                                            (_, i) => String(i + 1)
                                        ),
                                        true
                                    )}
                                </Box>

                                {/* ENQUIRY BANNER */}
                                <Box
                                    sx={{
                                        mt: 2,
                                        width: "100%",
                                        minHeight: 67,
                                        background: "#fff0d9",
                                        borderRadius: "8px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        gap: 2,
                                        flexWrap: "wrap",
                                        px: 2,
                                        py: 1.5,
                                        boxSizing: "border-box",
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            color: teal,
                                            fontSize: 22,
                                        }}
                                    >
                                        ☎
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 14,
                                            color: "#444",
                                        }}
                                    >
                                        Don't want to fill all the details?
                                        Let us help you!
                                    </Typography>

                                    <Button
                                        variant="outlined"
                                        sx={{
                                            color: teal,
                                            borderColor: teal,
                                            textTransform: "none",
                                            fontWeight: 600,
                                            px: 3,
                                            height: 44,
                                        }}
                                    >
                                        I'm interested
                                    </Button>
                                </Box>
                            </Box>
                        )}

                        {/* 2. LOCALITY DETAILS */}
                        {activeStep === 1 && (
                            <>
                                <Grid container columnSpacing={5} rowSpacing={2}>

                                    {/* City */}
                                    <Grid item xs={12} md={6}>
                                        <Typography
                                            sx={{
                                                fontSize: 14,
                                                fontWeight: 600,
                                                color: "#444",
                                                mb: 1,
                                            }}
                                        >
                                            City *
                                        </Typography>

                                        <TextField
                                            fullWidth
                                            select
                                            size="small"
                                            value={city || "Bangalore"}
                                            onChange={updateCity}
                                            sx={{
                                                "& .MuiOutlinedInput-root": {
                                                    height: 46,
                                                    borderRadius: 0,
                                                    background: "#fff",
                                                },
                                            }}
                                        >
                                            {[
                                                "Bangalore",
                                                "Chennai",
                                                "Mumbai",
                                                "Pune",
                                                "Hyderabad",
                                                "Gurgaon",
                                                "Noida",
                                            ].map((item) => (
                                                <MenuItem key={item} value={item}>
                                                    {item}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </Grid>

                                    {/* Locality */}
                                    <Grid item xs={12} md={6}>
                                        <Typography
                                            sx={{
                                                fontSize: 14,
                                                fontWeight: 600,
                                                color: "#444",
                                                mb: 1,
                                            }}
                                        >
                                            Locality *
                                        </Typography>

                                        <TextField
                                            fullWidth
                                            size="small"
                                            name="location"
                                            placeholder="Enter location / society name"
                                            value={propertyDetails.location || ""}
                                            onChange={updatePropertyDetail}
                                            error={Boolean(propertyDetailsErrors?.location)}
                                            helperText={propertyDetailsErrors?.location || ""}
                                            sx={{
                                                "& .MuiOutlinedInput-root": {
                                                    height: 46,
                                                    borderRadius: 0,
                                                    background: "#fff",
                                                },
                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                color: teal,
                                                fontSize: 13,
                                                fontWeight: 600,
                                                mt: 1,
                                                cursor: "pointer",
                                            }}
                                        >
                                            <span>◉</span> Use Current Location
                                        </Typography>
                                    </Grid>

                                    {/* Landmark */}
            {/* Landmark / Street */}
<Grid item xs={12} md={6}>
    <Typography
        sx={{
            fontSize: 14,
            fontWeight: 600,
            color: "#444",
            mb: 1,
        }}
    >
        Landmark / Street *
    </Typography>

    <TextField
        fullWidth
        size="small"
        name="address"
        type="text"
        placeholder="e.g. Evergreen street"
        value={propertyDetails.address || ""}
        onChange={updatePropertyDetail}
        error={Boolean(propertyDetailsErrors?.address)}
        helperText={propertyDetailsErrors?.address || ""}
        sx={{
            "& .MuiOutlinedInput-root": {
                height: 46,
                borderRadius: 0,
                backgroundColor: "#fff",
            },
            "& .MuiInputBase-input": {
                color: "#333",
                WebkitTextFillColor: "#333",
                fontSize: 16,
            },
            "& .MuiInputBase-input::placeholder": {
                color: "#999",
                opacity: 1,
            },
        }}
    />
</Grid>

                                </Grid>

                                {/* MAP SECTION */}
                                <Box sx={{ mt: 6 }}>

                                    <Typography
                                        sx={{
                                            fontSize: 17,
                                            fontWeight: 500,
                                            color: "#444",
                                            mb: 1,
                                        }}
                                    >
                                        <span style={{ color: "#aaa", fontSize: 22 }}>
                                            ◎
                                        </span>{" "}
                                        Mark Locality on Map
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 14,
                                            color: "#999",
                                            mb: 1,
                                        }}
                                    >
                                        Set property location by using search box and move the map
                                    </Typography>

                                    {/* Google Map */}
                                    <Box
                                        sx={{
                                            width: "100%",
                                            height: 405,
                                            position: "relative",
                                            overflow: "hidden",
                                            background: "#e8eeee",
                                        }}
                                    >
                                        <iframe
                                            title="Property Location Map"
                                            width="100%"
                                            height="100%"
                                            style={{
                                                border: 0,
                                            }}
                                            loading="lazy"
                                            allowFullScreen
                                            src={`https://maps.google.com/maps?q=${encodeURIComponent(
                                                `${propertyDetails.location || city || "Bangalore"}, ${city || "Bangalore"}`
                                            )}&output=embed`}
                                        />
                                    </Box>
                                </Box>

                                {/* ENQUIRY BANNER */}
                                <Box
                                    sx={{
                                        mt: 4,
                                        px: 2,
                                        py: 2,
                                        background: "#fff0d9",
                                        borderRadius: 2,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        gap: 2,
                                        flexWrap: "wrap",
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            color: teal,
                                            fontSize: 23,
                                        }}
                                    >
                                        ☎
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 14,
                                            color: "#444",
                                        }}
                                    >
                                        Don't want to fill all the details? Let us help you!
                                    </Typography>

                                    <Button
                                        variant="outlined"
                                        sx={{
                                            color: teal,
                                            borderColor: teal,
                                            textTransform: "none",
                                            fontWeight: 600,
                                            px: 3,
                                            py: 1,
                                            "&:hover": {
                                                borderColor: teal,
                                                background: "#eafffa",
                                            },
                                        }}
                                    >
                                        I'm interested
                                    </Button>
                                </Box>
                            </>
                        )}

                        
                        

                        {/* 3. RESALE DETAILS */}

                        {activeStep === 2 && (
                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: {
                                        xs: "1fr",
                                        sm: "repeat(2, minmax(0, 1fr))",
                                    },
                                    columnGap: { xs: 0, sm: 5 },
                                    rowGap: 2,
                                    width: "100%",
                                    alignItems: "start",
                                }}
                            >
                                {/* Expected Price */}
                                <Box>
                                    <Typography sx={{ fontSize: 14, fontWeight: 500, mb: 1, color: "#444" }}>
                                        Expected Price (₹)*
                                    </Typography>

                                    <TextField
                                        fullWidth
                                        size="small"
                                        type="number"
                                        name="price"
                                        placeholder="Enter Amount"
                                        value={propertyDetails.price || ""}
                                        onChange={updatePropertyDetail}
                                        error={Boolean(propertyDetailsErrors?.price)}
                                        helperText={propertyDetailsErrors?.price || ""}
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                height: 46,
                                                borderRadius: "4px",
                                            },
                                        }}
                                    />
                                </Box>

                                {/* Empty space */}
                                <Box />

                                {/* Price Negotiable */}
                                <Box>
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={Boolean(propertyDetails.priceNegotiable)}
                                                onChange={(e) =>
                                                    updatePropertyDetail({
                                                        target: {
                                                            name: "priceNegotiable",
                                                            value: e.target.checked,
                                                        },
                                                    })
                                                }
                                                sx={{
                                                    "&.Mui-checked": { color: teal },
                                                }}
                                            />
                                        }
                                        label="Price Negotiable"
                                        sx={{ m: 0 }}
                                    />
                                </Box>

                                {/* Currently Under Loan */}
                                <Box>
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={Boolean(propertyDetails.currentlyUnderLoan)}
                                                onChange={(e) =>
                                                    updatePropertyDetail({
                                                        target: {
                                                            name: "currentlyUnderLoan",
                                                            value: e.target.checked,
                                                        },
                                                    })
                                                }
                                                label="Currently Under Loan"
                                                sx={{
                                                    "&.Mui-checked": { color: teal },
                                                }}
                                            />
                                        }
                                        label="Currently Under Loan"
                                        sx={{ m: 0 }}
                                    />
                                </Box>

                                {/* Available From */}
                                <Box>
                                    <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 1, color: "#444" }}>
                                        Available From *
                                    </Typography>

                                    <TextField
                                        fullWidth
                                        size="small"
                                        type="date"
                                        name="availableFrom"
                                        value={propertyDetails.availableFrom || ""}
                                        onChange={updatePropertyDetail}
                                        error={Boolean(propertyDetailsErrors?.availableFrom)}
                                        helperText={propertyDetailsErrors?.availableFrom || ""}
                                        InputLabelProps={{ shrink: true }}
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                height: 46,
                                                borderRadius: "6px",
                                            },
                                        }}
                                    />
                                </Box>

                                {/* Kitchen Type */}
                                <Box>
                                    {field(
                                        "Kitchen Type",
                                        "kitchenType",
                                        ["Modular", "Covered shelves", "Open Shelves"]
                                    )}
                                </Box>

                                {/* Furnishing */}
                                <Box>
                                    {field(
                                        "Furnishing",
                                        "furnishing",
                                        ["Furnished", "Semi-Furnished", "Unfurnished"],
                                        true
                                    )}
                                </Box>

                                {/* Parking */}
                                <Box>
                                    {field(
                                        "Parking",
                                        "parking",
                                        [ "Bike", "Car", "Both" , "None"],
                                        true
                                    )}
                                </Box>

                                {/* Description - Full Width */}
                                <Box
                                    sx={{
                                        gridColumn: {
                                            xs: "1",
                                            sm: "1 / -1",
                                        },
                                    }}
                                >
                                    <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 1, color: "#444" }}>
                                        Description
                                    </Typography>

                                    <TextField
                                        fullWidth
                                        multiline
                                        rows={4}
                                        name="description"
                                        placeholder="Write a few lines about your property something which is special and makes your property stand out. Please do not mention your contact details in any format."
                                        value={propertyDetails.description || ""}
                                        onChange={updatePropertyDetail}
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                borderRadius: "4px",
                                                alignItems: "flex-start",
                                            },
                                            "& textarea": {
                                                fontSize: 14,
                                            },
                                        }}
                                    />
                                </Box>
                            </Box>
                        )}




                        {/* 4. ADDITIONAL DETAILS & AMENITIES */}

                        {activeStep === 3 && (
                            <Box sx={{ width: "100%" }}>

                                {/* TOP FIELDS */}
                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: {
                                            xs: "1fr",
                                            sm: "repeat(3, minmax(0, 1fr))",
                                        },
                                        gap: 2,
                                        mb: 3,
                                    }}
                                >
                                    {/* Bathrooms Counter */}
                                    {["bathrooms", "balcony"].map((name) => (
                                        <Box key={name}>
                                            <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 1, color: "#444" }}>
                                                {name === "bathrooms" ? "Bathroom(s)*" : "Balcony"}
                                            </Typography>

                                            <Box
                                                sx={{
                                                    height: 38,
                                                    border: "1px solid #ddd",
                                                    borderRadius: 1,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "space-between",
                                                    px: 1,
                                                }}
                                            >
                                                <Button
                                                    onClick={() =>
                                                        updatePropertyDetail({
                                                            target: {
                                                                name,
                                                                value: Math.max(
                                                                    0,
                                                                    Number(propertyDetails[name] || 0) - 1
                                                                ),
                                                            },
                                                        })
                                                    }
                                                    sx={{
                                                        minWidth: 34,
                                                        height: 32,
                                                        background: "#eee",
                                                        color: "#555",
                                                        fontSize: 20,
                                                    }}
                                                >
                                                    −
                                                </Button>

                                                <Typography sx={{ fontSize: 14 }}>
                                                    {propertyDetails[name] || 0}
                                                </Typography>

                                                <Button
                                                    onClick={() =>
                                                        updatePropertyDetail({
                                                            target: {
                                                                name,
                                                                value: Number(propertyDetails[name] || 0) + 1,
                                                            },
                                                        })
                                                    }
                                                    sx={{
                                                        minWidth: 34,
                                                        height: 32,
                                                        background: "#eee",
                                                        color: "#555",
                                                        fontSize: 20,
                                                    }}
                                                >
                                                    +
                                                </Button>
                                            </Box>
                                        </Box>
                                    ))}

                                    {/* Water Supply */}
                                    <Box>
                                        {field(
                                            "Water Supply",
                                            "waterSupply",
                                            ["Corporation", "Borewell", "Both"]
                                        )}
                                    </Box>
                                </Box>

                                {/* POWER BACKUP, GYM AND GATED SECURITY */}
                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: {
                                            xs: "1fr",
                                            sm: "repeat(3, minmax(0, 1fr))",
                                        },
                                        gap: 2,
                                        mb: 3,
                                    }}
                                >
                                   

                                    {/* Gym */}
                                    <Box>
                                        <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 1, color: "#444" }}>
                                            Gym*
                                        </Typography>

                                        <Box sx={{ display: "flex", gap: 0.5 }}>
                                            {["No", "Yes"].map((option) => (
                                                <Button
                                                    key={option}
                                                    variant={
                                                        propertyDetails.gym === option
                                                            ? "contained"
                                                            : "outlined"
                                                    }
                                                    onClick={() =>
                                                        updatePropertyDetail({
                                                            target: {
                                                                name: "gym",
                                                                value: option,
                                                            },
                                                        })
                                                    }
                                                    sx={{
                                                        flex: 1,
                                                        height: 40,
                                                        textTransform: "none",
                                                        borderRadius: 2,
                                                        color: propertyDetails.gym === option ? "#fff" : "#555",
                                                        background: propertyDetails.gym === option ? teal : "#fff",
                                                        borderColor: "#aaa",
                                                        "&:hover": {
                                                            background: propertyDetails.gym === option ? "#008577" : "#f5f5f5",
                                                            borderColor: "#aaa",
                                                        },
                                                    }}
                                                >
                                                    {option}
                                                </Button>
                                            ))}
                                        </Box>
                                    </Box>

                                     {/* Power Backup */}
                                    <Box sx={{borderRadius: 3,}}>
                                        {field(
                                            "Power Backup",
                                            "powerBackup",
                                            ["Full", "Partial", "None"]
                                        )}
                                    </Box>

                                    {/* Gated Security */}
                                    <Box>
                                        <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 1, color: "#444" }}>
                                            Gated Security*
                                        </Typography>

                                        <Box sx={{ display: "flex", gap: 0.5 }}>
                                            {["No", "Yes"].map((option) => (
                                                <Button
                                                    key={option}
                                                    variant={
                                                        propertyDetails.gatedSecurity === option
                                                            ? "contained"
                                                            : "outlined"
                                                    }
                                                    onClick={() =>
                                                        updatePropertyDetail({
                                                            target: {
                                                                name: "gatedSecurity",
                                                                value: option,
                                                            },
                                                        })
                                                    }
                                                    sx={{
                                                        flex: 1,
                                                        height: 40,
                                                        textTransform: "none",
                                                        borderRadius: 1,
                                                        color: propertyDetails.gatedSecurity === option ? "#fff" : "#555",
                                                        background: propertyDetails.gatedSecurity === option ? teal : "#fff",
                                                        borderColor: "#aaa",
                                                        "&:hover": {
                                                            background: propertyDetails.gatedSecurity === option ? "#008577" : "#f5f5f5",
                                                        },
                                                    }}
                                                >
                                                    {option}
                                                </Button>
                                            ))}
                                        </Box>
                                    </Box>
                                </Box>

                                {/* WHO WILL SHOW & PROPERTY CONDITION */}
                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: {
                                            xs: "1fr",
                                            sm: "repeat(3, minmax(0, 1fr))",
                                        },
                                        gap: 2,
                                        mb: 3,
                                    }}
                                >
                                    <Box>
                                        {field(
                                            "Who will show the property?",
                                            "propertyShownBy",
                                            ["Need Help", "Owner", "Neighboure","Friends/Relatives","Security","Tenants","Others"],
                                            true
                                        )}
                                    </Box>

                                    <Box>
                                        {field(
                                            "Current Property Condition",
                                            "propertyCondition",
                                            ["Vacant","Tenant Staying", "Self Occupied","Sell Urgently","Not find Tenants"]
                                        )}
                                    </Box>
                                </Box>

                                {/* SECONDARY NUMBER */}
                                <Box sx={{ maxWidth: 430, mb: 3 }}>
                                    <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 1, color: "#444" }}>
                                        Secondary Number
                                    </Typography>

                                    <TextField
                                        fullWidth
                                        size="small"
                                        name="secondaryNumber"
                                        placeholder="Secondary Number"
                                        value={propertyDetails.secondaryNumber || ""}
                                        onChange={updatePropertyDetail}
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                height: 46,
                                                borderRadius: 1,
                                            },
                                        }}
                                    />
                                </Box>

                                {/* DIRECTIONS TIP */}
                                <Box sx={{ mt: 4, mb: 4 }}>
                                    <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 1 }}>
                                        Add Directions Tip for your buyers
                                        <Box
                                            component="span"
                                            sx={{
                                                ml: 1,
                                                background: "#ff3154",
                                                color: "#fff",
                                                borderRadius: 2,
                                                px: 1,
                                                py: 0.3,
                                                fontSize: 10,
                                            }}
                                        >
                                            NEW
                                        </Box>
                                    </Typography>

                                    <Box
                                        sx={{
                                            background: "#e1f0f6",
                                            borderRadius: 2,
                                            p: 1.5,
                                            maxWidth: 430,
                                            mb: 2,
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 1.5,
                                        }}
                                    >
                                        <Typography sx={{ fontSize: 22 }}>📍</Typography>

                                        <Box>
                                            <Typography sx={{ fontSize: 13, color: "#3981a0" }}>
                                                Don't want calls asking location?
                                            </Typography>
                                            <Typography sx={{ fontSize: 13, color: "#3981a0" }}>
                                                Add directions to reach using landmarks
                                            </Typography>
                                        </Box>
                                    </Box>

                                    <TextField
                                        fullWidth
                                        multiline
                                        rows={4}
                                        name="directionsTip"
                                        placeholder="Eg. Take the road opposite to Amrita College, take right after 300m..."
                                        value={propertyDetails.directionsTip || ""}
                                        onChange={updatePropertyDetail}
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                borderRadius: 1,
                                            },
                                            "& textarea": {
                                                fontSize: 14,
                                            },
                                        }}
                                    />
                                </Box>

                                <Divider sx={{ my: 3 }} />

                                {/* AMENITIES */}
                                <Typography
                                    sx={{
                                        fontWeight: 600,
                                        fontSize: 16,
                                        color: "#999",
                                        mb: 3,
                                    }}
                                >
                                    Select the available amenities
                                </Typography>

                                {(() => {
                                    const amenityColumns = [
                                        [
                                            ["Club House", "🏢"],
                                            ["Lift", "🛗"],
                                            ["Intercom", "☎"],
                                            ["Shopping Center", "🏬"],
                                            ["Sewage Treatment Plant", "♻"],
                                            ["Gas Pipeline", "♨"],
                                        ],
                                        [
                                            ["Swimming Pool", "🏊"],
                                            ["Fire Safety", "🧯"],
                                            ["Children Play Area", "🛝"],
                                            ["Park", "🌳"],
                                            ["Visitor Parking", "🅿"],
                                            ["Internet Provider", "📶"],
                                        ],
                                    ];

                                    return (
                                        <Box
                                            sx={{
                                                display: "grid",
                                                gridTemplateColumns: {
                                                    xs: "1fr",
                                                    sm: "1fr 1fr",
                                                },
                                                columnGap: 4,
                                                rowGap: 1.5,
                                            }}
                                        >
                                            {amenityColumns.map((column, index) => (
                                                <Box key={index}>
                                                    {column.map(([amenity, icon]) => (
                                                        <Box
                                                            key={amenity}
                                                            sx={{
                                                                display: "flex",
                                                                alignItems: "center",
                                                                mb: 2,
                                                            }}
                                                        >
                                                            <Checkbox
                                                                checked={selectedAmenities.includes(amenity)}
                                                                onChange={(e) =>
                                                                    updateAmenity(
                                                                        amenity,
                                                                        e.target.checked
                                                                    )
                                                                }
                                                                sx={{
                                                                    p: 0,
                                                                    mr: 1,
                                                                    color: "#bbb",
                                                                    "&.Mui-checked": {
                                                                        color: teal,
                                                                    },
                                                                }}
                                                            />

                                                            <Typography sx={{ fontSize: 14, mr: 1 }}>
                                                                {icon}
                                                            </Typography>

                                                            <Typography sx={{ fontSize: 14, color: "#444" }}>
                                                                {amenity}
                                                            </Typography>
                                                        </Box>
                                                    ))}
                                                </Box>
                                            ))}
                                        </Box>
                                    );
                                })()}

                            </Box>
                        )}


                        {/* ================================== */}
                        {/* 5. GALLERY */}
                        {/* ================================== */}

                        {activeStep === 4 && (
                            <Box>
                                <Typography
                                    sx={{
                                        textAlign: "center",
                                        mb: 2,
                                    }}
                                >
                                    Add photos to get more responses.
                                </Typography>

                                <Box
                                    sx={{
                                        border: "1px solid #ddd",
                                        background: "#fafafa",
                                        minHeight: 200,
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        gap: 2,
                                    }}
                                >
                                    <Typography>
                                        Upload photos of your property
                                    </Typography>

                                    <Button
                                        component="label"
                                        variant="contained"
                                        sx={{
                                            background: teal,
                                            textTransform: "none",
                                        }}
                                    >
                                        Add Photos

                                        <input
                                            hidden
                                            multiple
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                updatePropertyDetail({
                                                    target: {
                                                        name: "images",
                                                        value: Array.from(
                                                            e.target.files
                                                        ),
                                                    },
                                                })
                                            }
                                        />
                                    </Button>
                                </Box>

                                <Divider sx={{ my: 4 }} />

                                <Typography
                                    sx={{
                                        textAlign: "center",
                                        mb: 2,
                                    }}
                                >
                                    Add Videos to get more responses.
                                </Typography>

                                <Box
                                    sx={{
                                        border: "1px solid #ddd",
                                        minHeight: 170,
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                    }}
                                >
                                    <Button
                                        component="label"
                                        variant="contained"
                                        sx={{
                                            background: teal,
                                            textTransform: "none",
                                        }}
                                    >
                                        Add Videos

                                        <input
                                            hidden
                                            multiple
                                            type="file"
                                            accept="video/*"
                                            onChange={(e) =>
                                                updatePropertyDetail({
                                                    target: {
                                                        name: "videos",
                                                        value: Array.from(
                                                            e.target.files
                                                        ),
                                                    },
                                                })
                                            }
                                        />
                                    </Button>
                                </Box>
                            </Box>
                        )}

                        {/* ================================== */}
                        {/* 6. ADDITIONAL INFORMATION */}
                        {/* ================================== */}

                        {activeStep === 5 && (
                            <Grid container spacing={3}>
                                {/* <Grid item xs={12} md={6}>
                                    {field(
                                        "Do you have Khata Certificate?",
                                        "khataCertificate",
                                        ["Yes", "No"],
                                        true
                                    )}
                                </Grid> */}

                                <Grid item xs={12} md={6}>
                                    {field(
                                        "Do you have Sale Deed Certificate?",
                                        "saleDeedCertificate",
                                        ["Yes", "No"],
                                        true
                                    )}
                                </Grid>

                                <Grid item xs={12} md={6}>
                                    {field(
                                        "Have you paid Property Tax?",
                                        "propertyTaxPaid",
                                        ["Yes", "No"],
                                        true
                                    )}
                                </Grid>

                                <Grid item xs={12} md={6}>
                                    {field(
                                        "Do you have Occupancy Certificate?",
                                        "occupancyCertificate",
                                        ["Yes", "No"],
                                        true
                                    )}
                                </Grid>
                            </Grid>
                        )}

                        {/* 7. SCHEDULE */}
                      
                        {activeStep === 6 && (
                            <Box sx={{ width: "100%" }}>

                                {/* PROMOTIONAL BANNERS */}
                                <Grid
                                        container
                                        spacing={2}
                                        wrap="nowrap"
                                        sx={{
                                            mb: 3,
                                            width: "100%",
                                        }}
                                    > 
                                                                    

                                    {/* PAINTING BANNER */}
                                    <Grid item xs={8} md={6}>
                                        <Box
                                            sx={{
                                                height: 210,
                                                border: "1px solid #e5e5e5",
                                                position: "relative",
                                                overflow: "hidden",
                                                p: 2,
                                                background: "#fff",
                                            }}
                                        >
                                            <Box sx={{ width: "65%", position: "relative", zIndex: 1 }}>
                                                <Typography sx={{ fontSize: 19, color: "#555", lineHeight: 1.6 }}>
                                                    Freshly painted homes get sold out
                                                    <Box component="span" sx={{ color: teal, fontWeight: 700 }}>
                                                        {" "}73% faster
                                                    </Box>
                                                </Typography>

                                                <Divider sx={{ my: 1.5 }} />

                                                <Typography sx={{ fontSize: 15, color: "#555", lineHeight: 1.7 }}>
                                                    Get professional painting services at the best prices
                                                </Typography>

                                                <Button
                                                    variant="contained"
                                                    sx={{
                                                        mt: 1.5,
                                                        width: 170,
                                                        background: "#009688",
                                                        borderRadius: 2,
                                                        textTransform: "none",
                                                        "&:hover": { background: "#00796b" },
                                                    }}
                                                >
                                                    Book Now
                                                </Button>
                                            </Box>

                                            <Box
                                                sx={{
                                                    position: "absolute",
                                                    right: -15,
                                                    top: 0,
                                                    width: "40%",
                                                    height: "100%",
                                                    background: "linear-gradient(120deg, #fff 5%, #ffe34d 45%, #f8c900 100%)",
                                                    clipPath: "polygon(25% 0, 100% 0, 100% 100%, 65% 100%)",
                                                }}
                                            />
                                            <Typography
                                                sx={{
                                                    position: "absolute",
                                                    right: 18,
                                                    top: 65,
                                                    fontSize: 65,
                                                }}
                                            >
                                                🎨
                                            </Typography>
                                        </Box>
                                    </Grid>

                                    {/* DEEP CLEANING BANNER */}
                                    <Grid item xs={8} md={6}>
                                        <Box
                                            sx={{
                                                height: 210,
                                                border: "1px solid #e5e5e5",
                                                position: "relative",
                                                overflow: "hidden",
                                                p: 2,
                                                background: "#fff",
                                            }}
                                        >
                                            <Box sx={{ width: "72%", position: "relative", zIndex: 1 }}>
                                                <Typography sx={{ fontSize: 19, color: "#555", lineHeight: 1.6 }}>
                                                    Get your house buyer-ready with
                                                    <Box component="span" sx={{ color: teal, fontWeight: 700 }}>
                                                        {" "}Deep Cleaning
                                                    </Box>
                                                </Typography>

                                                <Divider sx={{ my: 1.5 }} />

                                                <Typography sx={{ fontSize: 15, color: "#555" }}>
                                                    Trusted by 50,000+ owners
                                                </Typography>

                                                <Box sx={{ display: "flex", gap: 1.5, mt: 4 }}>
                                                    <Button
                                                        variant="contained"
                                                        sx={{
                                                            background: teal,
                                                            textTransform: "none",
                                                            borderRadius: 2,
                                                            whiteSpace: "nowrap",
                                                            "&:hover": { background: "#00796b" },
                                                        }}
                                                    >
                                                        Book Now
                                                    </Button>

                                                    <Button
                                                        sx={{
                                                            background: "#eee",
                                                            color: "#555",
                                                            textTransform: "none",
                                                            borderRadius: 2,
                                                            whiteSpace: "nowrap",
                                                            "&:hover": { background: "#ddd" },
                                                        }}
                                                    >
                                                        I Don't Want Cleaning
                                                    </Button>
                                                </Box>
                                            </Box>

                                            <Typography
                                                sx={{
                                                    position: "absolute",
                                                    right: 12,
                                                    bottom: 5,
                                                    fontSize: 65,
                                                }}
                                            >
                                                🧤
                                            </Typography>
                                        </Box>
                                    </Grid>
                                </Grid>

                                {/* AVAILABILITY AND TIME */}
                                <Grid container spacing={4}>

                                    {/* AVAILABILITY */}
                                    <Grid item xs={12} md={6}>
                                        <Typography
                                            sx={{
                                                fontWeight: 600,
                                                fontSize: 14,
                                                mb: 1,
                                                color: "#444",
                                            }}
                                        >
                                            Availability
                                        </Typography>

                                        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                                            {[
                                                { name: "Everyday", days: "Mon-Sun" },
                                                { name: "Weekday", days: "Mon-Fri" },
                                                { name: "Weekend", days: "Sat,Sun" },
                                            ].map((item) => (
                                                <Button
                                                    key={item.name}
                                                    variant="outlined"
                                                    onClick={() =>
                                                        updatePropertyDetail({
                                                            target: {
                                                                name: "availability",
                                                                value: item.name,
                                                            },
                                                        })
                                                    }
                                                    sx={{
                                                        minWidth: 80,
                                                        height: 40,
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        borderRadius: 1,
                                                    
                                                        borderColor:
                                                            propertyDetails.availability === item.name
                                                                ? teal
                                                                : "#ccc",
                                                        color:
                                                            propertyDetails.availability === item.name
                                                                ? teal
                                                                : "#555",
                                                        background:
                                                            propertyDetails.availability === item.name
                                                                ? "#f0faf9"
                                                                : "#fff",
                                                        textTransform: "none",
                                                        fontSize: 14,
                                                    }}
                                                >
                                                    {item.name}
                                                    <Typography sx={{ fontSize: 10 }}>
                                                        {item.days}
                                                    </Typography>
                                                </Button>
                                            ))}
                                        </Box>
                                    </Grid>

                                    {/* TIME SCHEDULE */}
                                    <Grid item xs={12} md={6}>

                                        <Typography
                                            sx={{
                                                fontWeight: 600,
                                                fontSize: 14,
                                                mb: 1,
                                                color: "#444",
                                            }}
                                        >
                                            Select Time Schedule
                                        </Typography>

                                        <Grid container spacing={2}>
                                            <Grid item xs={6}>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    type="time"
                                                    value={propertyDetails.startTime || ""}
                                                    onChange={updatePropertyDetail}
                                                    name="startTime"
                                                    disabled={Boolean(propertyDetails.availableAllDay)}
                                                    sx={{
                                                        "& .MuiOutlinedInput-root": {
                                                            borderRadius: 1,
                                                            background: "#fff",
                                                            height: 48,
                                                        },
                                                    }}
                                                />
                                            </Grid>

                                            <Grid item xs={6}>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    type="time"
                                                    value={propertyDetails.endTime || ""}
                                                    onChange={updatePropertyDetail}
                                                    name="endTime"
                                                    disabled={Boolean(propertyDetails.availableAllDay)}
                                                    sx={{
                                                        "& .MuiOutlinedInput-root": {
                                                            borderRadius: 1,
                                                            background: "#fff",
                                                            height: 48,
                                                        },
                                                    }}
                                                />
                                            </Grid>
                                        </Grid>

                                        <FormControlLabel
                                            sx={{ mt: 0.5 }}
                                            control={
                                                <Checkbox
                                                    checked={Boolean(propertyDetails.availableAllDay)}
                                                    onChange={(e) =>
                                                        updatePropertyDetail({
                                                            target: {
                                                                name: "availableAllDay",
                                                                value: e.target.checked,
                                                            },
                                                        })
                                                    }
                                                    sx={{
                                                        "&.Mui-checked": {
                                                            color: teal,
                                                        },
                                                    }}
                                                />
                                            }
                                            label={
                                                <Typography sx={{ fontSize: 14, color: "#555" }}>
                                                    Available All Day
                                                </Typography>
                                            }
                                        />
                                    </Grid>
                                </Grid>
                            </Box>
                        )}

                    </Box>
                </Paper>

                {/* RIGHT SIDEBAR */}
            
                <Paper
                    square
                    elevation={0}
                    sx={{
                        p: 2,
                        height: "fit-content",
                        width: "100%",
                        border: "1px solid #ddd",
                        display: { xs: "none", md: "block" },
                    }}
                >
                    <Typography
                        sx={{
                            color: "#45617c",
                            fontSize: 14,
                            mb: 1,
                        }}
                    >
                        Rental Agreement
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 11,
                            ml: 1,
                            color: "#555",
                        }}
                    >
                        Home Delivered
                    </Typography>

                    <Box
                        component="img"
                        src="https://assets.nobroker.in/nb-new/public/Pyp-Form/rentalAgreement.png"
                        alt="Rental Agreement"
                        sx={{
                            width: "100%",
                            maxHeight: 120,
                            objectFit: "contain",
                            my: 1,
                        }}
                    />

                    <Typography
                        sx={{
                            fontSize: 11,
                            ml: 1,
                            color: "#555",
                        }}
                    >
                        No need to visit Government office
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 13,
                            lineHeight: 1.8,
                            mt: 2,
                        }}
                    >
                        Get Tenants Faster
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 12,
                            lineHeight: 1.8,
                            fontWeight: 400,
                        }}
                    >
                        Subscribe to our owner plans and find tenants quickly
                        and with ease.
                    </Typography>

                    {[
                        {
                            name: "Privacy",
                            image: "https://assets.nobroker.in/nb-new/public/Pyp-Form/privacyLogo.svg",
                        },
                        {
                            name: "Promoted Listing",
                            image: "https://assets.nobroker.in/nb-new/public/Pyp-Form/promotedListing.svg",
                        },
                        {
                            name: "Social Marketing",
                            image: "https://assets.nobroker.in/nb-new/public/Pyp-Form/facebookLogo.svg",
                        },
                        {
                            name: "Price Consultation",
                            image: "https://assets.nobroker.in/nb-new/public/Pyp-Form/rentConsultation.svg",
                        },
                    ].map((item) => (
                        <Box
                            key={item.name}
                            sx={{
                                textAlign: "center",
                                my: 2,
                            }}
                        >
                            <Box
                                component="img"
                                src={item.image}
                                alt={item.name}
                                sx={{
                                    width: 50,
                                    height: 50,
                                    objectFit: "contain",
                                    display: "block",
                                    mx: "auto",
                                }}
                            />

                            <Typography
                                sx={{
                                    fontSize: 13,
                                    color: "#45617c",
                                }}
                            >
                                {item.name}
                            </Typography>
                        </Box>
                    ))}

                    <Button
                        fullWidth
                        variant="contained"
                        sx={{
                            background: teal,
                            textTransform: "none",
                            "&:hover": {
                                background: "#00796b",
                            },
                        }}
                    >
                        Show Interest
                    </Button>
                </Paper>
            </Box>

            {/* ================================== */}
            {/* BOTTOM BUTTONS */}
            {/* ================================== */}

            <Paper
                square
                elevation={3}
                sx={{
                    position: "sticky",
                    bottom: 0,
                    py: 1.5,
                    display: "flex",
                    justifyContent: "center",
                    gap: 2,
                    zIndex: 10,
                    background: "#fff",
                }}
            >
                {activeStep > 0 && (
                    <Button
                        onClick={handleBack}
                        variant="contained"
                        sx={{
                            background: "#888",
                            minWidth: 100,
                            textTransform: "none",
                            "&:hover": {
                                background: "#666",
                            },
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
                        background: pink,
                        minWidth: 190,
                        py: 1.2,
                        fontWeight: 600,
                        textTransform: "none",
                        "&:hover": {
                            background: "#e92346",
                        },
                    }}
                >
                    {activeStep === sections.length - 1
                        ? submitting
                            ? "Posting..."
                            : "Finish Posting"
                        : "Save & Continue"}
                </Button>
            </Paper>
        </Box>
    );
}

export default ResidentialResale;
