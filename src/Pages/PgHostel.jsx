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
    Radio,
    RadioGroup,
} from "@mui/material";

const TEAL = "#009688";
const PINK = "#ff3154";

const steps = [
    "Room Details",
    "Locality Details",
    "PG Details",
    "Amenities",
    "Gallery",
    "Schedule",
];

const roomTypes = [
    {
        label: "Single",
        value: "Single",
        image: "https://assets.nobroker.in/static/img/postYourProperty/singlebed_line.png",
    },
    {
        label: "Double",
        value: "Double",
        image: "https://assets.nobroker.in/static/img/postYourProperty/doublebed_line.png",
    },
    {
        label: "Three",
        value: "Three",
        image: "https://assets.nobroker.in/static/img/postYourProperty/triplebed_green.png",
    },
    {
        label: "Four",
        value: "Four",
        image: "https://assets.nobroker.in/static/img/postYourProperty/fourbed_line.png",
    },
];

const roomAmenityOptions = [
    "Bedding",
    "Geyser",
    "AC",
    "Attached Bathroom",
];

const ruleOptions = [
    "No Smoking",
    "No Guardians Stay",
    "No Girl's Entry",
    "No Drinking",
    "No Non-Veg",
];

const amenityOptions = [
    "Wi-Fi",
    "Power Backup",
    "Lift",
    "Water Supply",
    "Washing Machine",
    "Refrigerator",
    "Kitchen",
    "Parking",
    "CCTV",
    "Security",
    "Housekeeping",
    "Common TV",
];

function ResidentialPg({
    propertyDetails,
    updatePropertyDetail,
    propertyDetailsErrors = {},
    onContinue,
    submitting = false,
    city,
    updateCity,
}) {
    const [activeStep, setActiveStep] = useState(0);
    const [selectedRoom, setSelectedRoom] = useState("Single");

    const d = propertyDetails || {};

    // Get array values safely
    const getArray = (name) =>
        Array.isArray(d[name]) ? d[name] : [];

    // Update parent propertyDetails
    const update = (name, value) => {
        updatePropertyDetail({
            target: {
                name,
                value,
            },
        });
    };

    // Add or remove checkbox values
    const toggle = (name, value) => {
        const current = getArray(name);

        const updated = current.includes(value)
            ? current.filter((item) => item !== value)
            : [...current, value];

        update(name, updated);
    };

    const progress = Math.round(
        ((activeStep + 1) / steps.length) * 100
    );

    // Field label
    const label = (text, required = false) => (
        <Typography
            sx={{
                fontSize: 14,
                fontWeight: 600,
                color: "#444",
                mb: 1,
            }}
        >
            {text}
            {required && " *"}
        </Typography>
    );

    // Text field
    const input = (name, placeholder, type = "text") => (
        <TextField
            fullWidth
            size="small"
            type={type}
            placeholder={placeholder}
            value={d[name] ?? ""}
            onChange={(e) =>
                update(name, e.target.value)
            }
            error={Boolean(propertyDetailsErrors[name])}
            helperText={propertyDetailsErrors[name] || ""}
            sx={{
                "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                    background: "#fff",
                },
                "& .MuiInputBase-input": {
                    fontSize: 14,
                    py: 1.4,
                },
            }}
        />
    );

    // Select field
    const select = (name, options) => (
        <TextField
            select
            fullWidth
            size="small"
            value={d[name] ?? ""}
            onChange={(e) =>
                update(name, e.target.value)
            }
            SelectProps={{
                displayEmpty: true,
            }}
            sx={{
                "& .MuiOutlinedInput-root": {
                    borderRadius: "4px",
                },
                "& .MuiInputBase-input": {
                    fontSize: 14,
                    py: 1.4,
                },
            }}
        >
            <MenuItem value="" disabled>
                Select
            </MenuItem>

            {options.map((item) => (
                <MenuItem key={item} value={item}>
                    {item}
                </MenuItem>
            ))}
        </TextField>
    );

    // Checkbox
    const checkbox = (name, value) => (
        <FormControlLabel
            sx={{ m: 0 }}
            control={
                <Checkbox
                    size="small"
                    checked={getArray(name).includes(value)}
                    onChange={() => toggle(name, value)}
                    sx={{
                        color: "#bbb",
                        "&.Mui-checked": {
                            color: TEAL,
                        },
                    }}
                />
            }
            label={
                <Typography
                    sx={{
                        fontSize: 14,
                        color: "#444",
                    }}
                >
                    {value}
                </Typography>
            }
        />
    );

    // Help banner
    const helpBanner = (
        <Box
            sx={{
                mt: 4,
                p: 1.2,
                borderRadius: 2,
                bgcolor: "#ffedd5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: 2,
                width:"80%",
            }}
        >
            <Typography
                sx={{
                    color: TEAL,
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
                Don’t want to fill all the details?
                Let us help you!
            </Typography>

            <Button
                variant="outlined"
                sx={{
                    borderColor: TEAL,
                    color: TEAL,
                    textTransform: "none",
                    fontWeight: 700,
                }}
            >
                I’m interested
            </Button>
        </Box>
    );

    // Right-side promotional panel
    const sidebar = (
        <Paper
            variant="outlined"
            sx={{
                p: 1.5,
                borderColor: "#e5e5e5",
                borderRadius: 0,
                width: "100%",
            }}
        >
            <Typography
                sx={{
                    color: "#31577d",
                    fontSize: 19,
                    mb: 1,
                }}
            >
                Get Tenants Faster
            </Typography>

            <Typography
                sx={{
                    color: "#444",
                    fontSize: 14,
                    lineHeight: 1.7,
                    mb: 1.5,
                }}
            >
                Subscribe to our owner plans and find
                Tenants quickly and with ease
            </Typography>

            {[
                ["♧", "Privacy"],
                ["☆", "Promoted Listing"],
                ["f", "Social Marketing"],
                ["♧", "Price Consultation"],
            ].map(([icon, title]) => (
                <Box
                    key={title}
                    sx={{
                        textAlign: "center",
                        py: 0.8,
                    }}
                >
                    <Typography
                        sx={{
                            color: "#31577d",
                            fontSize: 31,
                            lineHeight: 1.1,
                        }}
                    >
                        {icon}
                    </Typography>

                    <Typography
                        sx={{
                            color: "#31577d",
                            fontSize: 12,
                        }}
                    >
                        {title}
                    </Typography>
                </Box>
            ))}

            <Button
                fullWidth
                variant="contained"
                sx={{
                    mt: 1,
                    bgcolor: TEAL,
                    textTransform: "none",
                    fontWeight: 700,
                }}
            >
                Show Interest
            </Button>
        </Paper>
    );

    // ------------------------------------------------
    // STEP 1: ROOM DETAILS
    // ------------------------------------------------

    const roomDetails = (
        <>
            <Typography
                sx={{
                    fontSize: 20,
                    fontWeight: 600,
                    mb: 4,
                    width:"160px",
                }}
            >
                Provide details about your place to find
                a tenant soon
            </Typography>

            <Divider sx={{ mx: -3, mb: 4 }} />

            <Typography
                sx={{
                    color: "#666",
                    fontSize: 18,
                    mb: 3,
                }}
            >
                Select the type of rooms available in your PG
            </Typography>

            <Grid container spacing={2} sx={{ mb: 4 }}>
                {roomTypes.map((room) => (
                    <Grid
                        item
                        xs={6}
                        sm={3}
                        key={room.value}
                    >
                        <Box
                            onClick={() =>
                                setSelectedRoom(room.value)
                            }
                            sx={{
                                textAlign: "center",
                                cursor: "pointer",
                                p: 1,
                                border:
                                    selectedRoom === room.value
                                        ? `1px solid ${TEAL}`
                                        : "1px solid transparent",
                                borderRadius: 1,
                            }}
                        >
                            <Typography
                                sx={{
                                    whiteSpace: "pre-line",
                                    color: TEAL,
                                    fontSize: 28,
                                    minHeight: 65,
                                }}
                            >
                                <img
                                    src={room.image}
                                    alt={room.label}
                                    style={{
                                        width: "50px",
                                        height: "50px",
                                        objectFit: "contain",
                                    }}
                                />
                            </Typography>

                            <FormControlLabel
                                onClick={(e) =>
                                    e.stopPropagation()
                                }
                                control={
                                    <Checkbox
                                        size="small"
                                        checked={getArray(
                                            "roomTypes"
                                        ).includes(room.value)}
                                        onChange={() =>
                                            toggle(
                                                "roomTypes",
                                                room.value
                                            )
                                        }
                                        sx={{
                                            "&.Mui-checked": {
                                                color: TEAL,
                                            },
                                        }}
                                    />
                                }
                                label={
                                    <Typography
                                        sx={{ fontSize: 14 }}
                                    >
                                        {room.label}
                                    </Typography>
                                }
                            />
                        </Box>
                    </Grid>
                ))}
            </Grid>

            {getArray("roomTypes").length > 0 && (
                <Paper
                    variant="outlined"
                    sx={{
                        p: 2.5,
                        mb: 3,
                    }}
                >
                    <Box
                        sx={{
                            textAlign: "center",
                            color: TEAL,
                            mb: 4,
                        }}
                    >
                        <Typography sx={{ fontSize: 30 }}>
                            <img
                                src="https://assets.nobroker.in/nb-new/public/MaterialIcons/HomeOutlined.png"
                                alt="Home"
                                style={{
                                    width: "30px",
                                    height: "30px",
                                    objectFit: "contain",
                                }}
                            /> 
                        </Typography>

                        <Typography sx={{ fontSize: 14 }}>
                            {selectedRoom} Room Details
                        </Typography>
                    </Box>

                    <Grid container spacing={4}>
                        <Grid item xs={12} md={6}>
                            {label("Expected Rent", true)}
                            {input("price", "Enter Amount", "number")}
                        </Grid>

                        <Grid item xs={12} md={6}>
                            {label("Expected Deposit", true)}
                            {input(
                                "expectedDeposit",
                                "Enter Amount",
                                "number"
                            )}
                        </Grid>
                    </Grid>

                    <Typography
                        sx={{
                            mt: 5,
                            mb: 1,
                            fontSize: 14,
                            fontWeight: 600,
                        }}
                    >
                        Room Amenities
                    </Typography>

                    <Grid container spacing={1}>
                        {roomAmenityOptions.map((item) => (
                            <Grid
                                item
                                xs={6}
                                sm={3}
                                key={item}
                            >
                                {checkbox("roomAmenities", item)}
                            </Grid>
                        ))}
                    </Grid>
                </Paper>
            )}

            {helpBanner}
        </>
    );

    // ------------------------------------------------
    // STEP 2: LOCALITY DETAILS
    // ------------------------------------------------

    const localityDetails = (
        <>
            <Typography
                sx={{
                    fontSize: 20,
                    fontWeight: 600,
                    mb: 3,
                }}
            >
                Provide location details
            </Typography>

            <Divider sx={{ mx: -3, mb: 4 }} />

            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    {label("City", true)}

                    {updateCity ? (
                        <TextField
                            select
                            fullWidth
                            size="small"
                            value={city || "Bangalore"}
                            onChange={(e) =>
                                updateCity(e.target.value)
                            }
                        >
                            {[
                                "Bangalore",
                                "Mumbai",
                                "Delhi",
                                "Hyderabad",
                                "Chennai",
                                "Pune",
                            ].map((item) => (
                                <MenuItem
                                    key={item}
                                    value={item}
                                >
                                    {item}
                                </MenuItem>
                            ))}
                        </TextField>
                    ) : (
                        input("city", "Enter city")
                    )}
                </Grid>

                <Grid item xs={12} md={6}>
                    {label("Locality", true)}
                    {input(
                        "location",
                        "Enter location / society name"
                    )}
                </Grid>

                <Grid item xs={12} md={6}>
                    {label("Landmark / Street", true)}
                    {input(
                        "address",
                        "e.g. Evergreen street"
                    )}
                </Grid>
            </Grid>

            <Box sx={{ mt: 5 }}>
                <Typography
                    sx={{
                        fontSize: 16,
                        color: "#555",
                        mb: 1,
                    }}
                >
                    ◎ Mark Locality on Map
                </Typography>

                <Typography
                    sx={{
                        color: "#888",
                        fontSize: 13,
                    }}
                >
                    Set property location by using search
                    box and move the map
                </Typography>

                <Box
                    sx={{
                        mt: 1,
                        height: 300,
                        bgcolor: "#f2f4f4",
                        border: "1px solid #ddd",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#777",
                        textAlign: "center",
                        p: 2,
                    }}
                >
                    Map preview — connect your Google Maps
                    component/API here.
                </Box>
            </Box>

            {helpBanner}
        </>
    );

    // ------------------------------------------------
    // STEP 3: PG DETAILS
    // ------------------------------------------------

    const pgDetails = (
        <>
            <Typography
                sx={{
                    fontSize: 20,
                    fontWeight: 600,
                    mb: 3,
                }}
            >
                Provide details about your place
            </Typography>

            <Divider sx={{ mx: -3, mb: 4 }} />

            <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                    {label("PG Type", true)}
                    {select("pgType", [
                        "Co-ed",
                        "Boys",
                        "Girls",
                    ])}
                </Grid>

                <Grid item xs={12} md={6}>
                    {label("Preferred Guests", true)}
                    {select("preferredGuests", [
                        "Students",
                        "Working Professionals",
                        "Anyone",
                    ])}
                </Grid>

                <Grid item xs={12} md={6}>
                    {label("Available From", true)}
                    {input("availableFrom", "", "date")}
                </Grid>

                <Grid item xs={12}>
                    {label("Food Included", true)}

                    <RadioGroup
                        row
                        value={d.foodIncluded ?? "No"}
                        onChange={(e) =>
                            update("foodIncluded", e.target.value)
                        }
                    >
                        <FormControlLabel
                            value="Yes"
                            control={
                                <Radio
                                    sx={{
                                        color: TEAL,
                                        "&.Mui-checked": {
                                            color: TEAL,
                                        },
                                    }}
                                />
                            }
                            label="Yes"
                        />

                        <FormControlLabel
                            value="No"
                            control={
                                <Radio
                                    sx={{
                                        color: TEAL,
                                        "&.Mui-checked": {
                                            color: TEAL,
                                        },
                                    }}
                                />
                            }
                            label="No"
                        />
                    </RadioGroup>
                </Grid>
            </Grid>

            <Typography
                sx={{
                    mt: 4,
                    mb: 2,
                    fontSize: 15,
                    fontWeight: 600,
                }}
            >
                PG/Hostel Rules
            </Typography>

            <Grid container spacing={1}>
                {ruleOptions.map((item) => (
                    <Grid
                        item
                        xs={12}
                        sm={6}
                        md={4}
                        key={item}
                    >
                        {checkbox("pgRules", item)}
                    </Grid>
                ))}
            </Grid>

            <Grid container spacing={3} sx={{ mt: 2 }}>
                <Grid item xs={12} md={6}>
                    {label("Gate Closing Time")}
                    {input(
                        "gateClosingTime",
                        "Gate Closing Time",
                        "time"
                    )}
                </Grid>

                <Grid item xs={12}>
                    {label("Description")}

                    <TextField
                        fullWidth
                        multiline
                        minRows={4}
                        placeholder="Write a few lines about your property. Please do not mention your contact details."
                        value={d.description || ""}
                        onChange={(e) =>
                            update("description", e.target.value)
                        }
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "4px",
                            },
                            "& textarea": {
                                fontSize: 14,
                            },
                        }}
                    />
                </Grid>
            </Grid>
        </>
    );

    // ------------------------------------------------
    // STEP 4: AMENITIES
    // ------------------------------------------------

    const amenities = (
        <>
            <Typography
                sx={{
                    fontSize: 20,
                    fontWeight: 600,
                    mb: 3,
                }}
            >
                Select the amenities available in your PG
            </Typography>

            <Divider sx={{ mx: -3, mb: 4 }} />

            <Grid container spacing={1}>
                {amenityOptions.map((item) => (
                    <Grid
                        item
                        xs={12}
                        sm={6}
                        md={4}
                        key={item}
                    >
                        {checkbox("amenities", item)}
                    </Grid>
                ))}
            </Grid>
        </>
    );

    // ------------------------------------------------
    // STEP 5: GALLERY
    // ------------------------------------------------

    const gallery = (
        <>
            <Typography
                sx={{
                    fontSize: 20,
                    fontWeight: 600,
                    color: TEAL,
                    mb: 3,
                }}
            >
                Upload photos &amp; videos
            </Typography>

            <Divider sx={{ mx: -3, mb: 4 }} />

            <Box
                sx={{
                    border: "1px solid #ddd",
                    bgcolor: "#fafafa",
                    p: 4,
                    textAlign: "center",
                    mb: 4,
                }}
            >
                <Typography
                    sx={{
                        fontWeight: 600,
                        color: "#555",
                    }}
                >
                    Add photos to get 5X more responses.
                </Typography>

                <Typography sx={{ color: "#555", mt: 1 }}>
                    90% tenants contact on properties with photos.
                </Typography>

                <Button
                    component="label"
                    variant="contained"
                    sx={{
                        mt: 3,
                        bgcolor: TEAL,
                        textTransform: "none",
                    }}
                >
                    Add Photos

                    <input
                        hidden
                        multiple
                        accept="image/*"
                        type="file"
                        onChange={(e) =>
                            update("images", [
                                ...getArray("images"),
                                ...Array.from(e.target.files || []),
                            ])
                        }
                    />
                </Button>

                <Typography
                    sx={{
                        mt: 1,
                        fontSize: 13,
                        color: "#777",
                    }}
                >
                    {getArray("images").length} photo(s) selected
                </Typography>
            </Box>

            <Divider sx={{ my: 4 }}>OR</Divider>

            <Typography
                sx={{
                    textAlign: "center",
                    fontWeight: 600,
                    color: "#555",
                    mb: 3,
                }}
            >
                We can upload photos on your behalf
            </Typography>

            <Grid
                container
                spacing={3}
                justifyContent="center"
                sx={{ mb: 4 }}
            >
                <Grid item xs={12} sm={5}>
                    <Paper
                        variant="outlined"
                        sx={{
                            p: 2,
                            textAlign: "center",
                        }}
                    >
                        WhatsApp us on
                        <br />
                        <b>0-9241-700-000</b>
                    </Paper>
                </Grid>

                <Grid item xs={12} sm={5}>
                    <Paper
                        variant="outlined"
                        sx={{
                            p: 2,
                            textAlign: "center",
                        }}
                    >
                        Email to
                        <br />
                        <b>photos@nobroker.in</b>
                    </Paper>
                </Grid>
            </Grid>

            <Box
                sx={{
                    border: "1px solid #ddd",
                    bgcolor: "#fafafa",
                    p: 4,
                    textAlign: "center",
                }}
            >
                <Typography
                    sx={{
                        fontWeight: 600,
                        color: "#555",
                    }}
                >
                    Add Videos to get 5X more responses.
                </Typography>

                <Typography sx={{ color: "#555", mt: 1 }}>
                    90% tenants contact on properties with videos.
                </Typography>

                <Button
                    component="label"
                    variant="contained"
                    sx={{
                        mt: 3,
                        bgcolor: TEAL,
                        textTransform: "none",
                    }}
                >
                    Add Videos

                    <input
                        hidden
                        multiple
                        accept="video/*"
                        type="file"
                        onChange={(e) =>
                            update("videos", [
                                ...getArray("videos"),
                                ...Array.from(e.target.files || []),
                            ])
                        }
                    />
                </Button>

                <Typography
                    sx={{
                        mt: 1,
                        fontSize: 13,
                        color: "#777",
                    }}
                >
                    {getArray("videos").length} video(s) selected
                </Typography>
            </Box>
        </>
    );

    // ------------------------------------------------
    // STEP 6: SCHEDULE
    // ------------------------------------------------

    const schedule = (
        <>
            <Typography
                sx={{
                    fontSize: 20,
                    fontWeight: 600,
                    mb: 3,
                }}
            >
                Make house visits hassle-free by providing
                us your availability
            </Typography>

            <Divider sx={{ mx: -3, mb: 4 }} />

            <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid item xs={12} md={6}>
                    <Paper
                        variant="outlined"
                        sx={{ p: 2 }}
                    >
                        <Typography
                            sx={{
                                fontSize: 17,
                                color: "#555",
                            }}
                        >
                            Freshly painted homes get rented
                            out{" "}
                            <b style={{ color: TEAL }}>
                                73% faster
                            </b>
                        </Typography>

                        <Divider sx={{ my: 1 }} />

                        <Typography
                            sx={{
                                color: "#555",
                                fontSize: 14,
                            }}
                        >
                            Get professional painting services
                            at the best prices
                        </Typography>

                        <Button
                            sx={{
                                mt: 2,
                                bgcolor: TEAL,
                                color: "#fff",
                                textTransform: "none",
                            }}
                        >
                            Book Now
                        </Button>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Paper
                        variant="outlined"
                        sx={{ p: 2 }}
                    >
                        <Typography
                            sx={{
                                fontSize: 17,
                                color: "#555",
                            }}
                        >
                            Get your house tenant-ready with{" "}
                            <b style={{ color: TEAL }}>
                                Deep Cleaning
                            </b>
                        </Typography>

                        <Divider sx={{ my: 1 }} />

                        <Typography
                            sx={{
                                color: "#555",
                                fontSize: 14,
                            }}
                        >
                            Trusted by 50,000+ owners
                        </Typography>

                        <Button
                            sx={{
                                mt: 2,
                                bgcolor: TEAL,
                                color: "#fff",
                                textTransform: "none",
                            }}
                        >
                            Book Now
                        </Button>
                    </Paper>
                </Grid>
            </Grid>

            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    {label("Availability")}

                    <Grid container spacing={1}>
                        {[
                            "Everyday",
                            "Weekday",
                            "Weekend",
                        ].map((item) => (
                            <Grid
                                item
                                xs={4}
                                key={item}
                            >
                                <Button
                                    fullWidth
                                    variant={
                                        d.availability === item
                                            ? "contained"
                                            : "outlined"
                                    }
                                    onClick={() =>
                                        update("availability", item)
                                    }
                                    sx={{
                                        minHeight: 50,
                                        textTransform: "none",
                                        color:
                                            d.availability === item
                                                ? "#fff"
                                                : "#555",
                                        bgcolor:
                                            d.availability === item
                                                ? TEAL
                                                : "#fff",
                                        borderColor: "#ccc",
                                    }}
                                >
                                    {item}
                                </Button>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>

                <Grid item xs={12} md={6}>
                    {label("Select Time Schedule")}

                    <Grid container spacing={2}>
                        <Grid item xs={6}>
                            {input(
                                "startTime",
                                "Start time",
                                "time"
                            )}
                        </Grid>

                        <Grid item xs={6}>
                            {input(
                                "endTime",
                                "End time",
                                "time"
                            )}
                        </Grid>
                    </Grid>

                    <FormControlLabel
                        sx={{ mt: 1 }}
                        control={
                            <Checkbox
                                checked={Boolean(d.availableAllDay)}
                                onChange={(e) =>
                                    update(
                                        "availableAllDay",
                                        e.target.checked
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
                </Grid>
            </Grid>
        </>
    );

    const content = [
        roomDetails,
        localityDetails,
        pgDetails,
        amenities,
        gallery,
        schedule,
    ];

    // Next step
    const handleNext = () => {
        if (activeStep < steps.length - 1) {
            setActiveStep((current) => current + 1);
        } else if (onContinue) {
            onContinue();
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "#f4f4f4",
                pb: 10,
            }}
        >
            {/* TOP HEADER */}

                <Box
                sx={{
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                    bgcolor: "#fff",
                    width: { xs: "100%", md: "80%" },
                    mx: "auto",
                    px: { xs: 2, md: 3 },
                    py: 1.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderBottom: "1px solid #e5e5e5",
                }}
>
    <Typography
        sx={{
            fontSize: 28,
            color: "#333",
        }}
    >
        ⌂
    </Typography>

    <Box
        sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            width: { xs: "70%", md: "42%" },
        }}
    >
        <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
                flex: 1,
                height: 6,
                bgcolor: "#eee",
                "& .MuiLinearProgress-bar": {
                    bgcolor: TEAL,
                },
            }}
        />

        <Typography
            sx={{
                fontSize: 13,
                whiteSpace: "nowrap",
                color: "#555",
            }}
        >
            {progress}% Done
        </Typography>

        <Button
            variant="contained"
            sx={{
                bgcolor: PINK,
                textTransform: "none",
            }}
        >
            Preview
        </Button>
    </Box>
                </Box>

            {/* MAIN THREE-COLUMN LAYOUT */}

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "170px minmax(0, 1fr) 200px",
                    },
                    width: { xs: "100%", md: "80%" },
                    maxWidth: "1400px",
                    mx: "auto",
                    minHeight: "calc(100vh - 80px)",
                    alignItems: "stretch",
                    
                }}
            >

            
                {/* LEFT STEP NAVIGATION */}

                <Box sx={{ minWidth: 0 }}>
                    <Paper
                        square
                        elevation={0}
                        sx={{
                            height: "100%",
                            borderRight: "8px solid #f1f1f1",
                        }}
                    >
                        {steps.map((step, index) => (
                            <Box
                                key={step}
                                onClick={() =>
                                    setActiveStep(index)
                                }
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                    px: 2,
                                    py: 2.2,
                                    cursor: "pointer",
                                    borderBottom: "1px solid #eee",
                                    borderLeft:
                                        activeStep === index
                                            ? `4px solid ${TEAL}`
                                            : "4px solid transparent",
                                    bgcolor: "#fff",
                                }}
                            >
                                <Typography
                                    sx={{
                                        color: "#777",
                                        fontSize: 25,
                                    }}
                                >
                                    {
                                        ["⌂", "◎", "▥", "♧", "▣", "▦"][
                                            index
                                        ]
                                    }
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        color:
                                            activeStep === index
                                                ? "#222"
                                                : "#777",
                                        fontWeight:
                                            activeStep === index
                                                ? 700
                                                : 400,
                                    }}
                                >
                                    {step}
                                </Typography>
                            </Box>
                        ))}
                    </Paper>
                </Box>

                {/* CENTER FORM */}

                <Box
                    sx={{
                        minWidth: 0,
                        p: { xs: 1, md: 1.5 },
                        display: "flex",
                        justifyContent: "center",
                    }}
                >
                    <Paper
                        elevation={0}
                        sx={{
                            minHeight: "calc(100vh - 110px)",
                            width: "100%",
                            maxWidth: "100%",
                            mx: "auto",
                            p: { xs: 2, md: 4 },
                            borderRadius: 0,
                        }}
                    >
                        {content[activeStep]}
                    </Paper>
                </Box>

                {/* RIGHT SIDEBAR */}

                <Box
                    sx={{
                        minWidth: 0,
                        p: { xs: 1, md: 1.2 },
                        bgcolor: "#fff",
                    }}
                >
                    {sidebar}
                </Box>
            </Box>

            {/* BOTTOM BUTTONS */}

            <Box
                sx={{
                    position: "fixed",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: 20,
                    bgcolor: "#fff",
                    borderTop: "1px solid #e5e5e5",
                    display: "flex",
                    justifyContent: "center",
                    gap: 2,
                    p: 1.5,
                }}
            >
                {activeStep > 0 && (
                    <Button
                        onClick={() =>
                            setActiveStep((current) =>
                                Math.max(0, current - 1)
                            )
                        }
                        variant="contained"
                        sx={{
                            bgcolor: "#888",
                            minWidth: 100,
                            textTransform: "none",
                            fontWeight: 700,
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
                        bgcolor: PINK,
                        minWidth: 190,
                        py: 1.2,
                        textTransform: "none",
                        fontWeight: 700,
                        "&:hover": {
                            bgcolor: "#e92d4e",
                        },
                    }}
                >
                    {activeStep === steps.length - 1
                        ? submitting
                            ? "Submitting..."
                            : "Finish Posting"
                        : "Save & Continue"}
                </Button>
            </Box>
        </Box>
    );
}

export default ResidentialPg;