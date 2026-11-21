
import React, { useState } from "react";
import {
    Box,
    Button,
    MenuItem,
    TextField,
    Typography,
    LinearProgress,
    Divider,
    Checkbox,
    FormControlLabel,
} from "@mui/material";
import {
    Phone,
    ShieldCheck,
    Award,
    MapPin,
    ImagePlus,
    Video,
    Mail,
    Upload,
    Handshake,
} from "lucide-react";

function LandPlot({
    propertyDetails,
    updatePropertyDetail,
    propertyDetailsErrors = {},
    onContinue,
    submitting = false,
    city = "Bangalore",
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
            label: "Locality Details",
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
                htmlFor={`lp-${name}`}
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
                    <Box component="span"> *</Box>
                )}
            </Typography>

            <TextField
                id={`lp-${name}`}
                name={name}
                select={Boolean(options)}
                type={type}
                fullWidth
                size="small"
                value={propertyDetails[name] ?? ""}
                onChange={(event) => updatePropertyDetail(event)}
                placeholder={placeholder}
                error={Boolean(propertyDetailsErrors[name])}
                helperText={propertyDetailsErrors[name] || " "}
                InputLabelProps={
                    type === "date" ? { shrink: true } : undefined
                }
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
                        minHeight: 18,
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

    const grid = {
        display: "grid",
        gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
        },
        columnGap: 5,
        rowGap: 1,
        alignItems: "start",
    };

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

    const sectionValid = () => {
        const requiredFields = {
            property: ["plotType", "plotArea", "boundaryWall"],
            locality: ["location", "address"],
            resale: ["price", "availableFrom", "description"],
            amenities: [],
            gallery: [],
            additional: [],
            schedule: [],
        };

        const missing = requiredFields[activeSection].filter((name) => {
            const value = propertyDetails[name];

            return (
                value === undefined ||
                value === null ||
                String(value).trim() === ""
            );
        });

        if (missing.length > 0) {
            const labels = {
                plotType: "Plot Type",
                plotArea: "Plot Area",
                boundaryWall: "Boundary Wall",
                location: "Locality",
                address: "Street / Area",
                price: "Expected Price",
                availableFrom: "Available From",
                description: "Description",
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

    const toggleArrayValue = (name, value, checked) => {
        const current = Array.isArray(propertyDetails[name])
            ? propertyDetails[name]
            : [];

        const updated = checked
            ? [...current, value]
            : current.filter((item) => item !== value);

        updateValue(name, updated);
    };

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
                            minWidth: 55,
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

    const yesNoField = (name, label) => (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 1,
                border: "1px solid #ddd",
                p: 1,
                minHeight: 48,
                width: "100%",
                boxSizing: "border-box",
            }}
        >
            <Typography sx={{ fontSize: 14, color: "#444" }}>
                {label}
                {label.includes("*") && (
                    <Box component="span"> *</Box>
                )}
            </Typography>

            {optionButtons(name, ["No", "Yes"])}
        </Box>
    );

    const callbackBanner = () => (
        <Box
            sx={{
                mt: 5,
                p: 2,
                background: "#fff0d9",
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "40px 1fr 180px",
                },
                alignItems: "center",
                gap: 2,
            }}
        >
            <Phone size={25} color="#009688" />

            <Typography sx={{ fontSize: 14, color: "#444" }}>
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
                    fontWeight: 600,
                    "&:hover": {
                        borderColor: "#00796b",
                    },
                }}
            >
                I'm interested
            </Button>
        </Box>
    );

    const renderActiveSection = () => {
        switch (activeSection) {

            // PROPERTY DETAILS
            case "property":
                return (
                    <Box>
                        {sectionTitle("Property Details")}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 3 }}>
                            <Box sx={grid}>
                                {field(
                                    "plotType",
                                    "Plot Type*",
                                    [
                                        "Residential Plot",
                                        "Commercial Plot",
                                        "Industrial Land",
                                        "Agricultural Land",
                                        "Farm Land",
                                    ]
                                )}

                                {field(
                                    "plotArea",
                                    "Plot Area* (sq.ft.)",
                                    null,
                                    "Plot Area",
                                    "number"
                                )}

                                {field(
                                    "length",
                                    "Length (ft.)",
                                    null,
                                    "Length",
                                    "number"
                                )}

                                {field(
                                    "width",
                                    "Width (ft.)",
                                    null,
                                    "Width",
                                    "number"
                                )}

                                {field(
                                    "floors",
                                    "Floors allowed for construction",
                                    null,
                                    "Enter number of floors",
                                    "number"
                                )}

                                {yesNoField(
                                    "boundaryWall",
                                    "Boundary Wall*"
                                )}

                                {yesNoField(
                                    "cornerPlot",
                                    "Corner Plot"
                                )}

                                {yesNoField(
                                    "gatedProject",
                                    "Is the Land/Plot inside a gated project?"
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
                            </Box>

                            {callbackBanner()}
                        </Box>
                    </Box>
                );

            // LOCALITY DETAILS
            case "locality":
                return (
                    <Box>
                        {sectionTitle("Locality Details")}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 3 }}>
                            <Box sx={grid}>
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
                                        size="small"
                                        value={city}
                                        InputProps={{ readOnly: true }}
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                borderRadius: 0,
                                                minHeight: 46,
                                            },
                                        }}
                                    />
                                </Box>

                                {field(
                                    "location",
                                    "Locality*",
                                    null,
                                    "Enter location / society name"
                                )}

                                {field(
                                    "address",
                                    "Landmark / Street*",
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
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                        mb: 1,
                                    }}
                                >
                                    <MapPin size={23} color="#888" />

                                    <Typography sx={{ fontSize: 16 }}>
                                        Mark Locality on Map
                                    </Typography>
                                </Box>

                                <Typography
                                    sx={{
                                        color: "#888",
                                        fontSize: 14,
                                        mb: 2,
                                    }}
                                >
                                    Set property location by using the map.
                                </Typography>

                                <Box
                                    sx={{
                                        height: { xs: 280, md: 400 },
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

                                <Typography
                                    sx={{
                                        color: "#888",
                                        fontSize: 12,
                                        mt: 1,
                                    }}
                                >
                                    This map currently shows Bengaluru as a
                                    reference location. It does not save a
                                    selected map pin.
                                </Typography>
                            </Box>

                            {callbackBanner()}
                        </Box>
                    </Box>
                );

            // RESALE DETAILS
            case "resale":
                return (
                    <Box>
                        {sectionTitle("Resale Details")}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 4 }}>
                            <Box sx={grid}>
                                {field(
                                    "price",
                                    "Expected Price*",
                                    null,
                                    "Enter Amount",
                                    "number"
                                )}

                                {field(
                                    "availableFrom",
                                    "Available From*",
                                    null,
                                    "Select date",
                                    "date"
                                )}
                            </Box>

                            <Box sx={{ mt: 2 }}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                propertyDetails.priceNegotiable ===
                                                true
                                            }
                                            onChange={(event) =>
                                                updateValue(
                                                    "priceNegotiable",
                                                    event.target.checked
                                                )
                                            }
                                            sx={{
                                                color: "#999",
                                                "&.Mui-checked": {
                                                    color: "#009688",
                                                },
                                            }}
                                        />
                                    }
                                    label={
                                        <Typography fontSize={14}>
                                            Price Negotiable
                                        </Typography>
                                    }
                                />
                            </Box>

                            <Box sx={{ mt: 2 }}>
                                {field(
                                    "description",
                                    "Description*",
                                    null,
                                    "Write a few lines about your property"
                                )}
                            </Box>
                        </Box>
                    </Box>
                );

            // AMENITIES
            case "amenities":
                return (
                    <Box>
                        {sectionTitle(
                            "Provide additional details about your property to get maximum visibility"
                        )}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 4 }}>
                            <Box sx={grid}>
                                {field(
                                    "waterSupply",
                                    "Water Supply",
                                    [
                                        "Corporation",
                                        "Borewell",
                                        "Both",
                                        "No Water Supply",
                                    ]
                                )}

                                {field(
                                    "electricityConnection",
                                    "Electricity Connection",
                                    ["Electricity Board", "Solar", "Both", "None"]
                                )}

                                {field(
                                    "sewageConnection",
                                    "Sewage Connection",
                                    ["Open", "Underground", "None"]
                                )}

                                {field(
                                    "roadWidth",
                                    "Width of Facing Road (ft.)",
                                    null,
                                    "Width of facing road",
                                    "number"
                                )}
                            </Box>

                            <Box sx={{ mt: 2, maxWidth: 500 }}>
                                {yesNoField(
                                    "similarProperties",
                                    "Do you have more similar units/properties available?"
                                )}
                            </Box>

                            <Box sx={{ mt: 2, maxWidth: 500 }}>
                                {yesNoField(
                                    "gatedSecurity",
                                    "Gated Security"
                                )}
                            </Box>

                            <Box sx={{ mt: 4 }}>
                                {field(
                                    "directionsTip",
                                    "Add Directions Tip for your buyers",
                                    null,
                                    "Take the road opposite to the college..."
                                )}
                            </Box>

                            <Divider sx={{ my: 4 }} />

                            <Typography
                                sx={{
                                    fontSize: 14,
                                    fontWeight: 600,
                                    color: "#777",
                                    mb: 2,
                                }}
                            >
                                Select the available amenities
                            </Typography>

                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: {
                                        xs: "1fr",
                                        sm: "repeat(2, minmax(0, 1fr))",
                                    },
                                    columnGap: 3,
                                }}
                            >
                                {[
                                    "Lift",
                                    "Swimming Pool",
                                    "Club House",
                                    "Power Backup",
                                    "Park",
                                    "Shopping Center",
                                    "House Keeping",
                                    "Intercom",
                                    "Gas Pipeline",
                                    "Sewage Treatment Plant",
                                    "Visitor Parking",
                                    "Fire Safety",
                                ].map((item) => (
                                    <FormControlLabel
                                        key={item}
                                        control={
                                            <Checkbox
                                                checked={
                                                    (
                                                        propertyDetails.amenities ||
                                                        []
                                                    ).includes(item)
                                                }
                                                onChange={(event) =>
                                                    toggleArrayValue(
                                                        "amenities",
                                                        item,
                                                        event.target.checked
                                                    )
                                                }
                                                sx={{
                                                    color: "#999",
                                                    "&.Mui-checked": {
                                                        color: "#009688",
                                                    },
                                                }}
                                            />
                                        }
                                        label={
                                            <Typography fontSize={14}>
                                                {item}
                                            </Typography>
                                        }
                                        sx={{ mb: 1 }}
                                    />
                                ))}
                            </Box>
                        </Box>
                    </Box>
                );

            // GALLERY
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
                                <ImagePlus
                                    size={36}
                                    color="#777"
                                    strokeWidth={1.5}
                                />

                                <Typography sx={{ fontWeight: 600 }}>
                                    Add photos to get more responses.
                                </Typography>

                                <Typography sx={{ color: "#777", fontSize: 14 }}>
                                    Select property images from your device.
                                </Typography>

                                <Button
                                    component="label"
                                    variant="contained"
                                    startIcon={<Upload size={18} />}
                                    sx={{
                                        background: "#009688",
                                        textTransform: "none",
                                        mt: 1,
                                        "&:hover": {
                                            background: "#00796b",
                                        },
                                    }}
                                >
                                    Add Photos

                                    <input
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        hidden
                                        onChange={(event) =>
                                            updateValue(
                                                "images",
                                                Array.from(
                                                    event.target.files || []
                                                )
                                            )
                                        }
                                    />
                                </Button>

                                <Typography sx={{ fontSize: 13 }}>
                                    {(propertyDetails.images || []).length} photo(s)
                                    selected
                                </Typography>
                            </Box>

                            <Box sx={{ my: 4, textAlign: "center" }}>
                                <Divider>
                                    <Typography
                                        sx={{
                                            color: "#888",
                                            fontSize: 13,
                                            px: 1,
                                        }}
                                    >
                                        OR
                                    </Typography>
                                </Divider>

                                <Typography sx={{ fontWeight: 600, mt: 3 }}>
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
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                            textAlign: "left",
                                        }}
                                    >
                                        <Phone color="#25D366" size={25} />

                                        <Box>
                                            <Typography fontSize={14}>
                                                WhatsApp us on
                                            </Typography>
                                            <Typography fontWeight={600}>
                                                0-9241-700-000
                                            </Typography>
                                        </Box>
                                    </Box>

                                    <Box
                                        sx={{
                                            border: "1px solid #ddd",
                                            p: 2,
                                            minWidth: 220,
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                            textAlign: "left",
                                        }}
                                    >
                                        <Mail color="#ff914d" size={25} />

                                        <Box>
                                            <Typography fontSize={14}>
                                                Email to
                                            </Typography>
                                            <Typography fontWeight={600}>
                                                photos@nobroker.in
                                            </Typography>
                                        </Box>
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
                                <Video
                                    size={36}
                                    color="#777"
                                    strokeWidth={1.5}
                                />

                                <Typography sx={{ fontWeight: 600 }}>
                                    Add videos to get more responses.
                                </Typography>

                                <Typography sx={{ color: "#777", fontSize: 14 }}>
                                    Select property videos from your device.
                                </Typography>

                                <Button
                                    component="label"
                                    variant="contained"
                                    startIcon={<Upload size={18} />}
                                    sx={{
                                        background: "#009688",
                                        textTransform: "none",
                                        "&:hover": {
                                            background: "#00796b",
                                        },
                                    }}
                                >
                                    Add Videos

                                    <input
                                        type="file"
                                        accept="video/*"
                                        multiple
                                        hidden
                                        onChange={(event) =>
                                            updateValue(
                                                "videos",
                                                Array.from(
                                                    event.target.files || []
                                                )
                                            )
                                        }
                                    />
                                </Button>

                                <Typography sx={{ fontSize: 13 }}>
                                    {(propertyDetails.videos || []).length} video(s)
                                    selected
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                );

            // ADDITIONAL INFORMATION
            case "additional":
                return (
                    <Box>
                        {sectionTitle("Additional Information")}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 4 }}>
                            <Typography
                                sx={{
                                    fontSize: 14,
                                    fontWeight: 600,
                                    mb: 1.5,
                                }}
                            >
                                Ownership
                            </Typography>

                            {optionButtons("ownership", [
                                "Freehold",
                                "Leasehold",
                                "Co-operative Society",
                                "Power of Attorney",
                            ])}

                            <Box sx={{ ...grid, mt: 3 }}>
                                {field(
                                    "saleDeed",
                                    "Do you have Sale Deed Certificate?",
                                    ["Yes", "No"]
                                )}

                                {field(
                                    "encumbrance",
                                    "Do you have Encumbrance Certificate?",
                                    ["Yes", "No"]
                                )}

                                {field(
                                    "conversion",
                                    "Do you have Conversion Certificate?",
                                    ["Yes", "No"]
                                )}

                                {field(
                                    "reraApproved",
                                    "Is the property RERA Approved?",
                                    ["Yes", "No"]
                                )}

                                {field(
                                    "khata",
                                    "Do you have Khata Certificate?",
                                    ["A Khata", "B Khata", "No"]
                                )}
                            </Box>
                        </Box>
                    </Box>
                );

            // SCHEDULE
            case "schedule":
                return (
                    <Box>
                        {sectionTitle(
                            "Make property visits hassle-free by providing your availability"
                        )}

                        <Box sx={{ px: { xs: 2, sm: 4 }, pb: 4 }}>
                            <Box sx={grid}>
                                {field(
                                    "propertyShownBy",
                                    "Who will show the plot?",
                                    [
                                        "Owner",
                                        "Family Member",
                                        "Caretaker",
                                        "Broker",
                                    ]
                                )}

                                {field(
                                    "secondaryNumber",
                                    "Secondary Number",
                                    null,
                                    "Enter secondary number",
                                    "tel"
                                )}
                            </Box>

                            <Divider sx={{ my: 3 }} />

                            <Typography
                                sx={{
                                    fontSize: 14,
                                    fontWeight: 600,
                                    mb: 2,
                                }}
                            >
                                Availability
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 2,
                                    mb: 3,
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
                                                propertyDetails.visitDays ===
                                                item.label
                                                    ? "#009688"
                                                    : "#555",
                                            borderColor:
                                                propertyDetails.visitDays ===
                                                item.label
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
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                propertyDetails.availableAllDay ===
                                                true
                                            }
                                            onChange={(event) =>
                                                updateValue(
                                                    "availableAllDay",
                                                    event.target.checked
                                                )
                                            }
                                            sx={{
                                                color: "#999",
                                                "&.Mui-checked": {
                                                    color: "#009688",
                                                },
                                            }}
                                        />
                                    }
                                    label={
                                        <Typography fontSize={14}>
                                            Available All Day
                                        </Typography>
                                    }
                                />
                            </Box>
                        </Box>
                    </Box>
                );

            default:
                return null;
        }
    };

    return (
        <Box
            sx={{
                background: "#f1f1f1",
                minHeight: "100vh",
                pb: 10,
            }}
        >
            <Box
                sx={{
                    width: "75%",
                    maxWidth: 1500,
                    minHeight: "100vh",
                    background: "#f1f1f1",
                    pb: 10,
                    mx: "auto",
                    "@media (max-width: 900px)": {
                        width: "100%",
                    },
                }}
            >
                {/* TOP BAR */}
                <Box
                    sx={{
                        minHeight: 60,
                        width: "100%",
                        background: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        px: { xs: 1.5, md: 3 },
                        mb: 1,
                        borderBottom: "1px solid #eee",
                        gap: 2,
                    }}
                >
                    <Box
                        component="img"
                        src="https://assets.nobroker.in/nb-new/public/Pyp-Form/commercial.png"
                        alt="Land plot"
                        sx={{
                            height: 30,
                            width: 30,
                            objectFit: "contain",
                            flexShrink: 0,
                        }}
                    />

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: { xs: 1, md: 2 },
                            width: { xs: "75%", sm: "50%" },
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
                            onClick={() =>
                                window.alert("Preview will be connected later.")
                            }
                            sx={{
                                background: "#ff3154",
                                textTransform: "none",
                                borderRadius: 0,
                                whiteSpace: "nowrap",
                                "&:hover": {
                                    background: "#e32949",
                                },
                            }}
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
                            md: "200px minmax(0, 1fr) 200px",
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
                                    px: 1.5,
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
                                        fontSize: 14,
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
                                Get Buyers Faster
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
                                quickly and with ease
                            </Typography>

                            {[
                                {
                                    label: "Privacy",
                                    Icon: ShieldCheck,
                                },
                                {
                                    label: "Promoted Listing",
                                    Icon: Award,
                                },
                                {
                                    label: "Social Marketing",
                                    Icon: Facebook,
                                },
                                {
                                    label: "Price Consultation",
                                    Icon: Handshake,
                                },
                            ].map(({ label, Icon }) => (
                                <Box key={label} sx={{ mb: 2 }}>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "center",
                                            mb: 0.5,
                                        }}
                                    >
                                        <Icon
                                            size={46}
                                            color="#526d8a"
                                            strokeWidth={1.2}
                                        />
                                    </Box>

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
                                    borderRadius: 0,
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
                                "&:hover": {
                                    background: "#777",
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

export default LandPlot;
