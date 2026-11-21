import React, { useState } from "react";
import {
    Box,
    Typography,
    Paper,
    TextField,
    MenuItem,
    Button,
    Grid,
    FormControlLabel,
    Radio,
    RadioGroup,
    Checkbox,
    Divider,
    LinearProgress,
} from "@mui/material";

const TEAL = "#009688";
const PINK = "#ff3154";

const sections = [
    {
        label: "Property Details",
        icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/HomeOutlined.png",
    },
    {
        label: "Locality Details",
        icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/PinDropOutlined.png",
    },
    {
        label: "Rental Details",
        icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/Business.png",
    },
    {
        label: "Amenities",
        icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/KitchenOutlined.png",
    },
    {
        label: "Gallery",
        icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/LinkedCameraOutlined.png",
    },
    {
        label: "Schedule",
        icon: "https://assets.nobroker.in/nb-new/public/MaterialIcons/DateRangeOutlined.png",
    },
];

const inputStyle = {
    "& .MuiOutlinedInput-root": {
        minHeight: 46,
        borderRadius: 0,
        backgroundColor: "#fff",
        fontSize: 14,
    },
    "& .MuiOutlinedInput-notchedOutline": {
        borderColor: "#ccc",
    },
    "& .MuiFormHelperText-root": {
        marginLeft: 0,
        minHeight: 18,
    },
};

function ResidentialFlatmates({
    propertyDetails,
    updatePropertyDetail,
    propertyDetailsErrors = {},
    onContinue,
    submitting = false,
    city,
    updateCity,
}) {
    const [activeStep, setActiveStep] = useState(0);

    const progress = Math.round(
        (activeStep / (sections.length - 1)) * 100
    );

    // Update property details through the existing parent handler.
    const update = (name, value) => {
        updatePropertyDetail({
            target: { name, value },
        });
    };

    const goToStep = (index) => {
        setActiveStep(index);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const nextStep = () => {
        if (activeStep < sections.length - 1) {
            setActiveStep((previous) => previous + 1);
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (onContinue) {
            onContinue();
        }
    };

    const previousStep = () => {
        setActiveStep((previous) => Math.max(0, previous - 1));
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Reusable select and text input.
    const field = (
        label,
        name,
        options = null,
        required = false,
        type = "text"
    ) => (
        <Box sx={{ width: "100%", minWidth: 0 }}>
            <Typography
                sx={{
                    display: "block",
                    mb: 1,
                    fontSize: 14,
                    fontWeight: 500,
                    color: "#444",
                }}
            >
                {label}{required ? " *" : ""}
            </Typography>

            <TextField
                fullWidth
                size="small"
                select={Boolean(options)}
                type={type}
                name={name}
                value={propertyDetails[name] ?? ""}
                onChange={(event) =>
                    update(name, event.target.value)
                }
                placeholder={`Enter ${label}`}
                error={Boolean(propertyDetailsErrors?.[name])}
                helperText={propertyDetailsErrors?.[name] || " "}
                inputProps={
                    type === "number" ? { min: 0 } : undefined
                }
                InputLabelProps={
                    type === "date" ? { shrink: true } : undefined
                }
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

    // Reusable radio buttons.
    const radioField = (label, name, options) => (
        <Box sx={{ width: "100%", minWidth: 0 }}>
            <Typography
                sx={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#444",
                    mb: 1,
                }}
            >
                {label}
            </Typography>

            <RadioGroup
                row
                value={
                    name === "sharingType"
                        ? propertyDetails.sharingType ||
                          propertyDetails.roomType ||
                          ""
                        : propertyDetails[name] || ""
                }
                onChange={(event) => {
                    const value = event.target.value;

                    update(name, value);

                    // Keep both fields synchronized because
                    // parent validation checks sharingType.
                    if (name === "sharingType") {
                        update("roomType", value);
                    }
                }}
                sx={{
                    flexWrap: "wrap",
                    columnGap: 2,
                    rowGap: 0,
                    "& .MuiFormControlLabel-root": {
                        mr: 1.5,
                        ml: 0,
                    },
                    "& .MuiFormControlLabel-label": {
                        fontSize: 14,
                        color: "#444",
                    },
                    "& .MuiSvgIcon-root": {
                        fontSize: 20,
                    },
                }}
            >
                {options.map((option) => (
                    <FormControlLabel
                        key={option}
                        value={option}
                        control={
                            <Radio
                                size="small"
                                sx={{
                                    color: "#aaa",
                                    "&.Mui-checked": {
                                        color: TEAL,
                                    },
                                }}
                            />
                        }
                        label={option}
                    />
                ))}
            </RadioGroup>

            {propertyDetailsErrors?.[name] && (
                <Typography
                    sx={{
                        color: "#d32f2f",
                        fontSize: 12,
                        mt: 0.5,
                    }}
                >
                    {propertyDetailsErrors[name]}
                </Typography>
            )}
        </Box>
    );

    // Reusable checkbox group.
    const checkboxField = (label, name, options) => (
        <Box sx={{ width: "100%", minWidth: 0 }}>
            <Typography
                sx={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#444",
                    mb: 1,
                }}
            >
                {label}
            </Typography>

            <Grid container spacing={1}>
                {options.map((option) => (
                    <Grid item xs={6} sm={4} md={3} key={option}>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    size="small"
                                    checked={(
                                        propertyDetails[name] || []
                                    ).includes(option)}
                                    onChange={(event) => {
                                        const current =
                                            propertyDetails[name] || [];

                                        const updated = event.target.checked
                                            ? [...current, option]
                                            : current.filter(
                                                  (item) => item !== option
                                              );

                                        update(name, updated);
                                    }}
                                    sx={{
                                        color: "#aaa",
                                        "&.Mui-checked": {
                                            color: TEAL,
                                        },
                                    }}
                                />
                            }
                            label={
                                <Typography sx={{ fontSize: 14 }}>
                                    {option}
                                </Typography>
                            }
                        />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );

    // Section heading.
    const sectionHeading = (title) => (
        <Box
            sx={{
                px: { xs: 2, md: 4 },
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

    // Two-column form layout.
    const twoColumnGrid = {
        display: "grid",
        gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
        },
        columnGap: { xs: 0, sm: 5 },
        rowGap: 2,
        width: "100%",
        alignItems: "start",
    };

    // ------------------------------------------------
    // 1. PROPERTY DETAILS
    // ------------------------------------------------

    const renderPropertyDetails = () => (
        <>
            {sectionHeading("Property Details")}

            <Box sx={{ px: { xs: 2, md: 4 }, pb: 4 }}>
                <Box sx={twoColumnGrid}>
                    {field(
                        "Apartment Type",
                        "apartmentType",
                        [
                            "Apartment",
                            "Independent House",
                            "Independent Floor",
                            "Villa",
                        ],
                        true
                    )}

                    {field(
                        "BHK Type",
                        "bhkType",
                        [
                            "1 BHK",
                            "2 BHK",
                            "3 BHK",
                            "4 BHK",
                            "4+ BHK",
                        ],
                        true
                    )}

                    {field(
                        "Floor",
                        "floor",
                        [
                            "Ground Floor",
                            "1",
                            "2",
                            "3",
                            "4",
                            "5",
                            "6",
                            "7",
                            "8",
                            "9",
                            "10+",
                        ],
                        true
                    )}

                    {field(
                        "Total Floor",
                        "totalFloor",
                        [
                            "1",
                            "2",
                            "3",
                            "4",
                            "5",
                            "6",
                            "7",
                            "8",
                            "9",
                            "10+",
                        ],
                        true
                    )}

                    {radioField("Room Type", "sharingType", [
                        "Single Room",
                        "Shared Room",
                    ])}

                    {radioField("Tenant Type", "tenantType", [
                        "Male",
                        "Female",
                        "Any",
                    ])}

                    {field(
                        "Property Age",
                        "propertyAge",
                        [
                            "Less than 1 year",
                            "1 to 5 years",
                            "5 to 10 years",
                            "10 to 15 years",
                            "Above 15 years",
                        ],
                        true
                    )}

                    {field("Facing", "facing", [
                        "East",
                        "West",
                        "North",
                        "South",
                        "North-East",
                        "North-West",
                        "South-East",
                        "South-West",
                    ])}

                    {field(
                        "Built Up Area (Sq.ft)",
                        "area",
                        null,
                        true,
                        "number"
                    )}

                    {field(
                        "Furnishing",
                        "furnishing",
                        [
                            "Fully Furnished",
                            "Semi Furnished",
                            "Unfurnished",
                        ],
                        true
                    )}
                </Box>

                <Box
                    sx={{
                        mt: 3,
                        width: "100%",
                        minHeight: 67,
                        background: "#fff0d9",
                        borderRadius: 1,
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
                    <Typography sx={{ color: TEAL, fontSize: 22 }}>
                        ☎
                    </Typography>

                    <Typography sx={{ fontSize: 14, color: "#444" }}>
                        Don't want to fill all the details? Let us help you!
                    </Typography>

                    <Button
                        variant="outlined"
                        sx={{
                            color: TEAL,
                            borderColor: TEAL,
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
        </>
    );

    // ------------------------------------------------
    // 2. LOCALITY DETAILS
    // ------------------------------------------------

    const renderLocalityDetails = () => (
        <>
            {sectionHeading("Provide location details")}

            <Box sx={{ px: { xs: 2, md: 4 }, pb: 4 }}>
                <Box sx={twoColumnGrid}>
                    <Box>
                        <Typography
                            sx={{
                                fontSize: 14,
                                fontWeight: 600,
                                mb: 1,
                                color: "#444",
                            }}
                        >
                            City *
                        </Typography>

                        <TextField
                            fullWidth
                            select
                            size="small"
                            value={city || "Bangalore"}
                            onChange={(event) =>
                                updateCity(event.target.value)
                            }
                            sx={inputStyle}
                        >
                            {[
                                "Bangalore",
                                "Chennai",
                                "Mumbai",
                                "Pune",
                                "Hyderabad",
                                "Gurgaon",
                                "Noida",
                                "Delhi",
                            ].map((item) => (
                                <MenuItem key={item} value={item}>
                                    {item}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Box>

                    {field("Locality", "location", null, true)}

                    {field("Landmark / Street", "address", null, true)}
                </Box>

                <Box sx={{ mt: 5 }}>
                    <Typography
                        sx={{
                            fontSize: 17,
                            fontWeight: 500,
                            color: "#444",
                            mb: 1,
                        }}
                    >
                        ◎ Mark Locality on Map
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

                    <Box
                        sx={{
                            width: "100%",
                            height: 350,
                            overflow: "hidden",
                            background: "#e8eeee",
                        }}
                    >
                        <iframe
                            title="Property Location Map"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            loading="lazy"
                            src={`https://maps.google.com/maps?q=${encodeURIComponent(
                                `${
                                    propertyDetails.location ||
                                    city ||
                                    "Bangalore"
                                }, ${city || "Bangalore"}`
                            )}&output=embed`}
                        />
                    </Box>
                </Box>
            </Box>
        </>
    );

    // ------------------------------------------------
    // 3. RENTAL DETAILS
    // ------------------------------------------------

    const renderRentalDetails = () => (
        <>
            {sectionHeading(
                "Provide rental details about your property"
            )}

            <Box sx={{ px: { xs: 2, md: 4 }, pb: 4 }}>
                <Box sx={twoColumnGrid}>
                    {field(
                        "Expected Rent",
                        "price",
                        null,
                        true,
                        "number"
                    )}

                    <Box sx={{ pt: 3 }}>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={Boolean(
                                        propertyDetails.priceNegotiable
                                    )}
                                    onChange={(event) =>
                                        update(
                                            "priceNegotiable",
                                            event.target.checked
                                        )
                                    }
                                    sx={{
                                        "&.Mui-checked": {
                                            color: TEAL,
                                        },
                                    }}
                                />
                            }
                            label="Rent Negotiable"
                        />
                    </Box>

                    {field(
                        "Expected Deposit",
                        "expectedDeposit",
                        null,
                        true,
                        "number"
                    )}

                    {field(
                        "Monthly Maintenance",
                        "monthlyMaintenance",
                        [
                            "Included",
                            "Separate",
                            "No Maintenance",
                        ]
                    )}

                    {field(
                        "Available From",
                        "availableFrom",
                        null,
                        true,
                        "date"
                    )}

                    {field(
                        "Parking",
                        "parking",
                        ["None", "Bike", "Car", "Both"]
                    )}

                    <Box sx={{ gridColumn: { sm: "1 / -1" } }}>
                        {field("Description", "description")}
                    </Box>
                </Box>
            </Box>
        </>
    );

    // ------------------------------------------------
    // 4. AMENITIES
    // ------------------------------------------------

    const renderAmenities = () => (
        <>
            {sectionHeading(
                "Provide additional details about your property"
            )}

            <Box sx={{ px: { xs: 2, md: 4 }, pb: 4 }}>
                <Typography
                    sx={{
                        color: TEAL,
                        fontWeight: 600,
                        mb: 2,
                    }}
                >
                    Room Details
                </Typography>

                <Box sx={twoColumnGrid}>
                    {radioField(
                        "Attached Bathroom",
                        "attachedBathroom",
                        ["No", "Yes"]
                    )}

                    {radioField(
                        "AC Room",
                        "acRoom",
                        ["No", "Yes"]
                    )}

                    {radioField(
                        "Balcony",
                        "balcony",
                        ["No", "Yes"]
                    )}
                </Box>

                <Divider sx={{ my: 3 }} />

                <Typography
                    sx={{
                        color: TEAL,
                        fontWeight: 600,
                        mb: 2,
                    }}
                >
                    Flatmate Preference
                </Typography>

                <Box sx={twoColumnGrid}>
                    {radioField(
                        "Non-Veg Allowed",
                        "nonVegAllowed",
                        ["No", "Yes"]
                    )}

                    {radioField(
                        "Smoking Allowed",
                        "smokingAllowed",
                        ["No", "Yes"]
                    )}

                    {radioField(
                        "Drinking Allowed",
                        "drinkingAllowed",
                        ["No", "Yes"]
                    )}
                </Box>

                <Divider sx={{ my: 3 }} />

                <Typography
                    sx={{
                        color: TEAL,
                        fontWeight: 600,
                        mb: 2,
                    }}
                >
                    Additional Details
                </Typography>

                <Box sx={twoColumnGrid}>
                    {radioField("Gym", "gym", ["No", "Yes"])}

                    {radioField(
                        "Gated Security",
                        "gatedSecurity",
                        ["No", "Yes"]
                    )}

                    {field(
                        "Who will show the property?",
                        "showPropertyBy",
                        ["Owner", "Tenant", "Broker"]
                    )}

                    {field(
                        "Secondary Number",
                        "secondaryNumber",
                        null,
                        false,
                        "tel"
                    )}

                    {field(
                        "Water Supply",
                        "waterSupply",
                        [
                            "Corporation",
                            "Borewell",
                            "Both",
                        ]
                    )}

                    {field("Directions", "directions")}
                </Box>

                <Divider sx={{ my: 3 }} />

                {checkboxField(
                    "Select Available Amenities",
                    "amenities",
                    [
                        "Lift",
                        "Swimming Pool",
                        "Club House",
                        "Power Backup",
                        "Park",
                        "Shopping Center",
                        "House Keeping",
                        "Intercom",
                        "Gas Pipeline",
                        "Visitor Parking",
                        "Fire Safety",
                    ]
                )}
            </Box>
        </>
    );

    // ------------------------------------------------
    // 5. GALLERY
    // ------------------------------------------------

    const renderGallery = () => (
        <>
            {sectionHeading("Upload photos & videos")}

            <Box sx={{ px: { xs: 2, md: 4 }, pb: 4 }}>
                <Box
                    sx={{
                        border: "1px solid #ddd",
                        background: "#fafafa",
                        p: 5,
                        textAlign: "center",
                        mb: 3,
                    }}
                >
                    <Typography fontWeight={600} mb={2}>
                        Add photos to get 5X more responses.
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 14,
                            color: "#555",
                            mb: 3,
                        }}
                    >
                        90% tenants contact on properties with photos.
                    </Typography>

                    <Button
                        component="label"
                        variant="contained"
                        sx={{
                            bgcolor: TEAL,
                            textTransform: "none",
                            "&:hover": {
                                bgcolor: "#00796b",
                            },
                        }}
                    >
                        Add Photos

                        <input
                            hidden
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(event) =>
                                update(
                                    "images",
                                    Array.from(event.target.files || [])
                                )
                            }
                        />
                    </Button>

                    {propertyDetails.images?.length > 0 && (
                        <Typography sx={{ mt: 1, fontSize: 13 }}>
                            {propertyDetails.images.length} photo(s) selected
                        </Typography>
                    )}
                </Box>

                <Divider sx={{ my: 4 }}>
                    OR
                </Divider>

                <Typography
                    sx={{
                        textAlign: "center",
                        fontWeight: 600,
                        mb: 3,
                    }}
                >
                    We can upload photos on your behalf
                </Typography>

                <Grid container spacing={3} justifyContent="center">
                    <Grid item xs={12} sm={6}>
                        <Paper
                            variant="outlined"
                            sx={{ p: 2, textAlign: "center" }}
                        >
                            <Typography fontWeight={600}>
                                Whatsapp us on
                            </Typography>
                            <Typography>
                                0-9241-700-000
                            </Typography>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <Paper
                            variant="outlined"
                            sx={{ p: 2, textAlign: "center" }}
                        >
                            <Typography fontWeight={600}>
                                Email to
                            </Typography>
                            <Typography>
                                photos@nobroker.in
                            </Typography>
                        </Paper>
                    </Grid>
                </Grid>

                <Box
                    sx={{
                        border: "1px solid #ddd",
                        background: "#fafafa",
                        p: 5,
                        textAlign: "center",
                        mt: 4,
                    }}
                >
                    <Typography fontWeight={600} mb={2}>
                        Add Videos to get 5X more responses.
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 14,
                            color: "#555",
                            mb: 3,
                        }}
                    >
                        90% tenants contact on properties with videos.
                    </Typography>

                    <Button
                        component="label"
                        variant="contained"
                        sx={{
                            bgcolor: TEAL,
                            textTransform: "none",
                            "&:hover": {
                                bgcolor: "#00796b",
                            },
                        }}
                    >
                        Add Videos

                        <input
                            hidden
                            type="file"
                            accept="video/*"
                            multiple
                            onChange={(event) =>
                                update(
                                    "videos",
                                    Array.from(event.target.files || [])
                                )
                            }
                        />
                    </Button>

                    {propertyDetails.videos?.length > 0 && (
                        <Typography sx={{ mt: 1, fontSize: 13 }}>
                            {propertyDetails.videos.length} video(s) selected
                        </Typography>
                    )}
                </Box>
            </Box>
        </>
    );

    // ------------------------------------------------
    // 6. SCHEDULE
    // ------------------------------------------------

    const renderSchedule = () => (
        <>
            {sectionHeading(
                "Make house visits hassle-free by providing us your availability"
            )}

            <Box sx={{ px: { xs: 2, md: 4 }, pb: 4 }}>
                <Typography fontWeight={600} mb={2}>
                    Availability
                </Typography>

                {radioField(
                    "Select Days",
                    "availability",
                    [
                        "Everyday",
                        "Weekday",
                        "Weekend",
                    ]
                )}

                <Box sx={{ ...twoColumnGrid, mt: 2 }}>
                    {field(
                        "Start Time",
                        "startTime",
                        null,
                        false,
                        "time"
                    )}

                    {field(
                        "End Time",
                        "endTime",
                        null,
                        false,
                        "time"
                    )}
                </Box>

                <FormControlLabel
                    sx={{ mt: 1 }}
                    control={
                        <Checkbox
                            checked={Boolean(
                                propertyDetails.availableAllDay
                            )}
                            onChange={(event) =>
                                update(
                                    "availableAllDay",
                                    event.target.checked
                                )
                            }
                            sx={{
                                "&.Mui-checked": {
                                    color: TEAL,
                                },
                            }}
                        />
                    }
                    label="Available All Day"
                />
            </Box>
        </>
    );

    const stepContent = [
        renderPropertyDetails,
        renderLocalityDetails,
        renderRentalDetails,
        renderAmenities,
        renderGallery,
        renderSchedule,
    ];

    // ------------------------------------------------
    // MAIN PAGE
    // ------------------------------------------------

    return (
        <Box
            sx={{
                background: "#f3f3f3",
                minHeight: "100vh",
                overflowX: "hidden",
                pb: 10,
            }}
        >
            {/* TOP HEADER */}

            <Paper
                square
                elevation={1}
                sx={{
                    minHeight: 58,
                    width: {
                        xs: "100%",
                        md: "75%",
                    },
                    maxWidth: "1400px",
                    mx: "auto",
                    px: { xs: 2, md: 3 },
                    position: "sticky",
                    top: 0,
                    zIndex: 20,
                    boxSizing: "border-box",
                }}
            >
                <Box
                    sx={{
                        width: "100%",
                        minHeight: 58,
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
                        <Box
                            sx={{
                                width: {
                                    xs: 70,
                                    sm: 150,
                                    md: 230,
                                },
                            }}
                        >
                            <LinearProgress
                                variant="determinate"
                                value={progress}
                                sx={{
                                    height: 6,
                                    background: "#eee",
                                    "& .MuiLinearProgress-bar": {
                                        backgroundColor: TEAL,
                                    },
                                }}
                            />
                        </Box>

                        <Typography
                            sx={{
                                fontSize: 14,
                                whiteSpace: "nowrap",
                            }}
                        >
                            {progress}% Done
                        </Typography>

                        <Button
                            variant="contained"
                            onClick={() =>
                                window.alert(
                                    "Preview will be connected later."
                                )
                            }
                            sx={{
                                background: PINK,
                                borderRadius: 0,
                                textTransform: "none",
                                whiteSpace: "nowrap",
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

            {/* MAIN THREE-COLUMN LAYOUT */}

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "200px minmax(0, 1fr) 205px",
                    },
                    width: {
                        xs: "100%",
                        md: "75%",
                    },
                    maxWidth: "1400px",
                    mx: "auto",
                    gap: 1.5,
                    px: { xs: 1, md: 1.5 },
                    pt: 0.5,
                    alignItems: "start",
                    boxSizing: "border-box",
                }}
            >
                {/* LEFT SIDEBAR */}

                <Paper
                    square
                    elevation={0}
                    sx={{
                        display: {
                            xs: "none",
                            md: "block",
                        },
                        minHeight: 700,
                    }}
                >
                    {sections.map((section, index) => (
                        <Box
                            key={section.label}
                            onClick={() => goToStep(index)}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                                minHeight: 75,
                                px: 1.5,
                                py: 1.5,
                                cursor: "pointer",
                                borderBottom: "1px solid #eee",
                                borderLeft:
                                    activeStep === index
                                        ? `5px solid ${TEAL}`
                                        : "5px solid transparent",
                                color:
                                    activeStep === index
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
                                    fontSize: 14,
                                    fontWeight:
                                        activeStep === index
                                            ? 600
                                            : 400,
                                    lineHeight: 1.5,
                                }}
                            >
                                {section.label}
                            </Typography>
                        </Box>
                    ))}
                </Paper>

                {/* CENTRE FORM */}

                <Paper
                    square
                    elevation={0}
                    sx={{
                        minHeight: "85vh",
                        minWidth: 0,
                        width: "100%",
                    }}
                >
                    {stepContent[activeStep]()}
                </Paper>

                {/* RIGHT PROMOTIONAL SIDEBAR */}

                <Paper
                    square
                    elevation={0}
                    sx={{
                        p: 1.5,
                        height: "fit-content",
                        width: "100%",
                        border: "1px solid #ddd",
                        display: {
                            xs: "none",
                            md: "block",
                        },
                    }}
                >
                    <Typography
                        sx={{
                            color: "#45617c",
                            fontSize: 16,
                            mb: 1,
                        }}
                    >
                        Find Flatmates Faster
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 12,
                            lineHeight: 1.7,
                            color: "#555",
                        }}
                    >
                        Post your property and connect with potential
                        flatmates quickly and with ease.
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
                                    width: 46,
                                    height: 46,
                                    objectFit: "contain",
                                    display: "block",
                                    mx: "auto",
                                }}
                            />

                            <Typography
                                sx={{
                                    fontSize: 12,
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
                            background: TEAL,
                            textTransform: "none",
                            fontWeight: 600,
                            borderRadius: 0,
                            "&:hover": {
                                background: "#00796b",
                            },
                        }}
                    >
                        Show Interest
                    </Button>
                </Paper>
            </Box>

            {/* FIXED BOTTOM BUTTONS */}

            <Paper
                square
                elevation={3}
                sx={{
                    position: "fixed",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    py: 1.5,
                    display: "flex",
                    justifyContent: "center",
                    gap: 2,
                    zIndex: 30,
                    background: "#fff",
                }}
            >
                {activeStep > 0 && (
                    <Button
                        onClick={previousStep}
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
                    onClick={nextStep}
                    disabled={submitting}
                    variant="contained"
                    sx={{
                        background: PINK,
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

export default ResidentialFlatmates;