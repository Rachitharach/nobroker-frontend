
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "./Navbar";
import api from "../../api/axios";

import {
    Box,
    Grid,
    Card,
    CardMedia,
    Typography,
    Button,
    IconButton,
    Tabs,
    Tab,
    Paper,
    Divider,
    Switch,
    FormControlLabel,
    Stack,
    Chip
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import BathtubOutlinedIcon from "@mui/icons-material/BathtubOutlined";
import LocalParkingOutlinedIcon from "@mui/icons-material/LocalParkingOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";

// Common styles
const fontFamily = '"Source Sans Pro", sans-serif';
const textColor = "#464646";

const valueStyle = {
    fontSize: "14px",
    fontWeight: 600,
    color: textColor,
    fontFamily
};

const labelStyle = {
    fontSize: "12px",
    fontWeight: 400,
    color: "#555",
    fontFamily
};

// Get saved favorites
function getSavedFavorites() {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
}

// Get favorite ID
function getFavoriteId(property) {
    if (typeof property === "string" || typeof property === "number") {
        return String(property);
    }

    return String(
        property?._favoriteId ||
        property?._id ||
        property?.id ||
        property?.pk ||
        property?.title
    );
}

// Get property field
function getProperty(property, ...keys) {
    for (const key of keys) {
        if (
            property?.[key] !== undefined &&
            property?.[key] !== null
        ) {
            return property[key];
        }
    }

    return "";
}

function Shortlist() {

    const navigate = useNavigate();

    const [savedProperties, setSavedProperties] = useState(
        getSavedFavorites
    );

    const [activeTab, setActiveTab] = useState("All");

    const [availableOnly, setAvailableOnly] = useState(true);

    // Update favorites
    useEffect(() => {

        function updateFavorites() {
            setSavedProperties(getSavedFavorites());
        }

        window.addEventListener(
            "favorites-updated",
            updateFavorites
        );

        return () => {
            window.removeEventListener(
                "favorites-updated",
                updateFavorites
            );
        };

    }, []);

    // Remove favorite
    function removeFavorite(property) {

        const updatedFavorites = savedProperties.filter(
            (item) =>
                getFavoriteId(item) !== getFavoriteId(property)
        );

        localStorage.setItem(
            "favorites",
            JSON.stringify(updatedFavorites)
        );

        setSavedProperties(updatedFavorites);

        window.dispatchEvent(
            new Event("favorites-updated")
        );
    }

    // Get owner details
    function handleGetOwnerDetails(property) {

        const propertyId = property._id || property.id;

        if (!propertyId) {
            alert("Property details not found.");
            return;
        }

        api.get("/api/payment/my-plan")
            .then((planResponse) => {

                const remainingContacts =
                    planResponse.data.remainingContacts || 0;

                if (remainingContacts <= 0) {
                    navigate("/buyer-plans");
                    return;
                }

                api.get(
                    `/api/properties/${propertyId}/owner-details`
                )
                    .then((response) => {

                        navigate("/owner-details", {
                            state: {
                                property: property,
                                ownerDetails: response.data.owner,
                                remainingContacts:
                                    response.data.remainingContacts
                            }
                        });

                    })
                    .catch((error) => {

                        console.error(
                            "Owner details error:",
                            error
                        );

                        alert(
                            error.response?.data?.message ||
                            "Unable to fetch owner details."
                        );

                    });

            })
            .catch((error) => {

                console.error("Plan error:", error);

                alert(
                    error.response?.data?.message ||
                    "Unable to fetch your plan."
                );

            });
    }

    // Property category tabs
    const tabs = [
        "All",
        "Rent",
        "Sale",
        "Commercial-Rent",
        "Commercial-Sale",
        "PG/Hostel",
        "Flatmates",
        "Land/Plot",
        "Projects"
    ];

    // Filter properties
    const filteredProperties = savedProperties.filter(
        (property) => {

            const type = property._listingType || "Buy";

            const propertyType = getProperty(
                property,
                "propertyType",
                "apartmentType"
            );

            if (availableOnly) {

                const availability = String(
                    getProperty(
                        property,
                        "availabilityStatus",
                        "availability"
                    )
                ).toLowerCase();

                if (
                    property.isAvailable === false ||
                    availability === "unavailable" ||
                    availability === "not available"
                ) {
                    return false;
                }
            }

            if (activeTab === "All") return true;

            if (activeTab === "Rent") {
                return type === "Rent";
            }

            if (activeTab === "Sale") {
                return type === "Buy";
            }

            if (activeTab === "Commercial-Rent") {
                return (
                    type === "Commercial" &&
                    (property._adType || property.adType || "Rent") === "Rent"
                );
            }

            if (activeTab === "Commercial-Sale") {
                return (
                    type === "Commercial" &&
                    (property._adType || property.adType) === "Buy"
                );
            }

            if (activeTab === "PG/Hostel") {
                return /pg|hostel/i.test(propertyType);
            }

            if (activeTab === "Flatmates") {
                return /flatmate/i.test(propertyType);
            }

            if (activeTab === "Land/Plot") {
                return /land|plot/i.test(propertyType);
            }

            if (activeTab === "Projects") {
                return false;
            }

            return true;
        }
    );

    return (

        <Box
            sx={{
                minHeight: "100vh",
                backgroundColor: "#f7f7f7",
                fontFamily
            }}
        >

            <Navbar />

            {/* MAIN LAYOUT */}

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "minmax(0, 1fr)",
                        md: "minmax(220px, 22%) minmax(0, 1fr)"
                    },
                    gap: 0,
                    p: { xs: 1, md: 2 },
                    alignItems: "start",
                    width: "100%",
                    boxSizing: "border-box"
                }}
            >

                {/* LEFT ACCOUNT SIDEBAR */}

                <Box sx={{ minWidth: 0, width: "85%" }}>

                    <Paper
                        elevation={0}
                        sx={{
                            p: 2,
                            minHeight: 450,
                            borderRadius: 1
                        }}
                    >

                        <Typography
                            sx={{
                                fontSize: "16px",
                                fontWeight: 600,
                                color: textColor,
                                fontFamily,
                                pb: 2
                            }}
                        >
                            Manage your Account
                        </Typography>

                        <Divider sx={{ mb: 2 }} />

                        <Stack spacing={0.5}>

                            <Button
                                fullWidth
                                sx={{
                                    justifyContent: "flex-start",
                                    color: "#444",
                                    textTransform: "none",
                                    fontFamily,
                                    fontSize: 14
                                }}
                                onClick={() => navigate("/")}
                            >
                                Basic Profile
                            </Button>

                            <Button
                                fullWidth
                                variant="contained"
                                sx={{
                                    justifyContent: "flex-start",
                                    backgroundColor: "#929697",
                                    boxShadow: "none",
                                    textTransform: "none",
                                    fontFamily,
                                    fontSize: 14,
                                    "&:hover": {
                                        backgroundColor: "#929697",
                                        boxShadow: "none"
                                    }
                                }}
                            >
                                Your Shortlists
                            </Button>

                            {[
                                "Owners you Contacted",
                                "Your Payments",
                                "Your Properties",
                                "Interested in your Properties"
                            ].map((item) => (

                                <Button
                                    key={item}
                                    fullWidth
                                    sx={{
                                        justifyContent: "flex-start",
                                        color: "#444",
                                        textTransform: "none",
                                        fontFamily,
                                        fontSize: 14
                                    }}
                                    onClick={() => navigate("/")}
                                >
                                    {item}
                                </Button>

                            ))}

                        </Stack>

                    </Paper>

                </Box>

                {/* RIGHT SHORTLIST SECTION */}

                <Box sx={{ minWidth: 0, width: "100%" }}>

                    <Paper
                        elevation={0}
                        sx={{
                            p: { xs: 1.5, md: 2 },
                            minHeight: 500,
                            borderRadius: 1
                        }}
                    >

                        {/* CATEGORY TABS */}

                        <Tabs
                            value={activeTab}
                            onChange={(event, newValue) =>
                                setActiveTab(newValue)
                            }
                            variant="scrollable"
                            scrollButtons="auto"
                            sx={{
                                mb: 2,
                                minHeight: 32,

                                "& .MuiTab-root": {
                                    minHeight: 30,
                                    minWidth: "auto",
                                    border: "1px solid #898989",
                                    borderRadius: 1,
                                    mr: 1,
                                    px: 1.25,
                                    py: 0.4,
                                    textTransform: "none",
                                    fontSize: "13px",
                                    fontWeight: 400,
                                    fontFamily,
                                    color: "#898989"
                                },

                                "& .Mui-selected": {
                                    color: "#039487 !important",
                                    backgroundColor: "#e9f5f3",
                                    borderColor: "transparent"
                                },

                                "& .MuiTabs-indicator": {
                                    display: "none"
                                },

                                "& .MuiTabs-scrollButtons": {
                                    width: 22
                                }
                            }}
                        >

                            {tabs.map((tab) => (

                                <Tab
                                    key={tab}
                                    value={tab}
                                    label={tab}
                                />

                            ))}

                        </Tabs>

                        {/* HEADING AND AVAILABILITY */}

                        <Box
                            sx={{
                                mb: 1.5
                            }}
                        >

                            <Typography
                                sx={{
                                    fontSize: "18px",
                                    fontWeight: 600,
                                    color: textColor,
                                    fontFamily,
                                    mb: 0.5
                                }}
                            >
                                Shortlisted Properties
                            </Typography>

                            <FormControlLabel
                                sx={{
                                    ml: 0,
                                    gap: 0.5
                                }}
                                control={
                                    <Switch
                                        checked={availableOnly}
                                        onChange={(event) =>
                                            setAvailableOnly(
                                                event.target.checked
                                            )
                                        }
                                        color="success"
                                        size="small"
                                    />
                                }
                                label={
                                    <Typography
                                        sx={{
                                            fontSize: "12px",
                                            fontWeight: 500,
                                            color: textColor,
                                            fontFamily
                                        }}
                                    >
                                        Currently Available
                                    </Typography>
                                }
                            />

                        </Box>

                        {/* PROPERTY CARDS */}

                        {filteredProperties.length === 0 ? (

                            <Box
                                sx={{
                                    textAlign: "center",
                                    py: 6
                                }}
                            >

                                <FavoriteBorderIcon
                                    sx={{
                                        fontSize: 55,
                                        color: "#bbb"
                                    }}
                                />

                                <Typography
                                    sx={{
                                        mt: 2,
                                        fontSize: 18,
                                        fontWeight: 600,
                                        fontFamily
                                    }}
                                >
                                    No shortlisted properties
                                </Typography>

                                <Typography
                                    sx={{
                                        mt: 1,
                                        mb: 2,
                                        fontSize: 14,
                                        color: "text.secondary",
                                        fontFamily
                                    }}
                                >
                                    Properties you like will appear here.
                                </Typography>

                                <Button
                                    variant="contained"
                                    onClick={() => navigate("/")}
                                    sx={{
                                        backgroundColor: "#009688",
                                        textTransform: "none",
                                        fontFamily
                                    }}
                                >
                                    Explore Properties
                                </Button>

                            </Box>

                        ) : (

                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: {
                                        xs: "minmax(0, 1fr)",
                                        md: "repeat(2, minmax(0, 1fr))"
                                    },
                                    gap: 1.25,
                                    width: "100%",
                                    alignItems: "stretch",
                                    color: textColor,
                                    fontFamily
                                }}
                            >

                                {filteredProperties.map((property) => {

                                    const id = getFavoriteId(property);

                                    const title = getProperty(
                                        property,
                                        "title",
                                        "propertyTitle",
                                        "property_name",
                                        "name",
                                        "apartmentType"
                                    );

                                    const location = getProperty(
                                        property,
                                        "location",
                                        "locality",
                                        "address"
                                    );

                                    const city = getProperty(
                                        property,
                                        "city"
                                    );

                                    const price = Number(
                                        getProperty(
                                            property,
                                            "price",
                                            "amount"
                                        ) || 0
                                    );

                                    const bhk = getProperty(
                                        property,
                                        "bhk",
                                        "bhkType",
                                        "bhk_type"
                                    );

                                    const area = getProperty(
                                        property,
                                        "area",
                                        "builtUpArea",
                                        "builtupArea",
                                        "sqft"
                                    );

                                    const bathrooms = getProperty(
                                        property,
                                        "bathrooms",
                                        "bathroom"
                                    );

                                    const facing = getProperty(
                                        property,
                                        "facing"
                                    );

                                    const parking = getProperty(
                                        property,
                                        "parking",
                                        "parkingType"
                                    );

                                    const apartmentType = getProperty(
                                        property,
                                        "apartmentType",
                                        "propertyType"
                                    );

                                    const description = getProperty(
                                        property,
                                        "description"
                                    );

                                    const images = Array.isArray(
                                        property.images
                                    )
                                        ? property.images
                                            .map((img) =>
                                                typeof img === "string"
                                                    ? img
                                                    : img?.url
                                            )
                                            .filter(Boolean)
                                        : [];

                                    const image =
                                        images[0] ||
                                        getProperty(
                                            property,
                                            "image",
                                            "imageUrl",
                                            "image_url"
                                        );

                                    const type =
                                        property._listingType || "Buy";

                                    const listingLabel =
                                        type === "Rent" ||
                                        (
                                            type === "Commercial" &&
                                            (property._adType || property.adType || "Rent") === "Rent"
                                        )
                                            ? "For Rent"
                                            : "For Sale";

                                    const numericArea = Number(
                                        String(area).replace(
                                            /[^0-9.]/g,
                                            ""
                                        )
                                    );

                                    const pricePerSqft =
                                        numericArea > 0 && price > 0
                                            ? Math.round(
                                                price / numericArea
                                            )
                                            : null;

                                    const status = getProperty(
                                        property,
                                        "propertyStatus",
                                        "property_status",
                                        "status"
                                    );

                                    const emi = getProperty(
                                        property,
                                        "estimatedEmi",
                                        "emi",
                                        "monthlyEmi"
                                    );

                                    return (

                                        <Card
                                            key={id}
                                            elevation={0}
                                            sx={{
                                                width: "100%",
                                                minWidth: 0,
                                                borderRadius: 1,
                                                overflow: "hidden",
                                                border: "1px solid #e0e0e0",
                                                boxShadow: "0px 2px 4px rgba(0,0,0,0.16)"
                                            }}
                                        >

                                            {/* PROPERTY TITLE */}

                                            <Box
                                                sx={{
                                                    p: 1,
                                                    backgroundColor: "#f8f8f8",
                                                    minHeight: 55
                                                }}
                                            >

                                                <Typography
                                                    sx={{
                                                        fontSize: "15px",
                                                        fontWeight: 600,
                                                        color: textColor,
                                                        fontFamily,
                                                        lineHeight: 1.4
                                                    }}
                                                >
                                                    {bhk ? `${bhk} ` : ""}
                                                    {title || "Residential Property"}
                                                    {" "}{listingLabel}
                                                </Typography>

                                                <Stack
                                                    direction="row"
                                                    alignItems="center"
                                                    spacing={0.5}
                                                    sx={{ mt: 0.5 }}
                                                >

                                                    <Typography
                                                        sx={{
                                                            fontSize: "13px",
                                                            color: "#777",
                                                            fontFamily,
                                                            overflow: "hidden",
                                                            textOverflow: "ellipsis",
                                                            whiteSpace: "nowrap"
                                                        }}
                                                    >
                                                        {location}
                                                        {city ? `, ${city}` : ""}
                                                    </Typography>

                                                    <LocationOnOutlinedIcon
                                                        sx={{
                                                            fontSize: 17,
                                                            color: "#777",
                                                            flexShrink: 0
                                                        }}
                                                    />

                                                </Stack>

                                            </Box>

                                            <Divider />

                                            {/* PRICE DETAILS */}

                                            <Grid
                                                container
                                                sx={{
                                                    py: 1.5,
                                                    backgroundColor: "#fff"
                                                }}
                                            >

                                                {/* PRICE */}

                                                <Grid
                                                    item
                                                    xs={4}
                                                    sx={{
                                                        textAlign: "center",
                                                        borderRight: "1px solid #eee",
                                                        px: 0.5
                                                    }}
                                                >

                                                    <Typography sx={valueStyle}>
                                                        ₹{price.toLocaleString("en-IN")}
                                                    </Typography>

                                                    <Typography sx={labelStyle}>
                                                        {pricePerSqft
                                                            ? `₹${pricePerSqft.toLocaleString("en-IN")} per sq.ft.`
                                                            : "Listed price"}
                                                    </Typography>

                                                </Grid>

                                                {/* EMI */}

                                                <Grid
                                                    item
                                                    xs={4}
                                                    sx={{
                                                        textAlign: "center",
                                                        borderRight: "1px solid #eee",
                                                        px: 0.5
                                                    }}
                                                >

                                                    <Typography sx={valueStyle}>
                                                        {emi || "—"}
                                                    </Typography>

                                                    <Typography sx={labelStyle}>
                                                        Estimated EMI
                                                    </Typography>

                                                </Grid>

                                                {/* AREA */}

                                                <Grid
                                                    item
                                                    xs={4}
                                                    sx={{
                                                        textAlign: "center",
                                                        px: 0.5
                                                    }}
                                                >

                                                    <Typography sx={valueStyle}>
                                                        {area ? `${area} sqft` : "—"}
                                                    </Typography>

                                                    <Typography sx={labelStyle}>
                                                        Builtup
                                                    </Typography>

                                                </Grid>

                                            </Grid>

                                            <Divider />

                                            {/* IMAGE AND SPECIFICATIONS */}

                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    flexDirection: "row",
                                                    alignItems: "stretch",
                                                    gap: 1.25,
                                                    p: 1.5,
                                                    width: "100%",
                                                    boxSizing: "border-box"
                                                }}
                                            >

                                                {/* PROPERTY IMAGE */}

                                                <Box
                                                    sx={{
                                                        flex: "2.1 1 0%",
                                                        minWidth: 0,
                                                        height: 180
                                                    }}
                                                >

                                                    {image ? (

                                                        <CardMedia
                                                            component="img"
                                                            image={
                                                                typeof image === "string"
                                                                    ? image
                                                                    : image?.url || ""
                                                            }
                                                            alt={title || "Property"}
                                                            sx={{
                                                                width: "100%",
                                                                height: "100%",
                                                                objectFit: "cover",
                                                                borderRadius: 1
                                                            }}
                                                        />

                                                    ) : (

                                                        <Box
                                                            sx={{
                                                                width: "100%",
                                                                height: "100%",
                                                                backgroundColor: "#f1f1f1",
                                                                display: "flex",
                                                                alignItems: "center",
                                                                justifyContent: "center",
                                                                borderRadius: 1
                                                            }}
                                                        >
                                                            <HomeOutlinedIcon
                                                                sx={{
                                                                    fontSize: 45,
                                                                    color: "#aaa"
                                                                }}
                                                            />
                                                        </Box>

                                                    )}

                                                </Box>

                                                {/* SPECIFICATIONS */}

                                                <Box
                                                    sx={{
                                                        flex: "3 1 0%",
                                                        minWidth: 0
                                                    }}
                                                >

                                                    <Grid
                                                        container
                                                        spacing={0}
                                                        sx={{
                                                            border: "3px double #dedede"
                                                        }}
                                                    >

                                                        {/* FACING */}

                                                        <Grid
                                                            item
                                                            xs={6}
                                                        >

                                                            <Paper
                                                                square
                                                                variant="outlined"
                                                                sx={{
                                                                    p: 1,
                                                                    minHeight: 60,
                                                                    display: "flex",
                                                                    alignItems: "center",
                                                                    border: "none",
                                                                    borderRight: "1px solid #ddd",
                                                                    borderBottom: "1px solid #ddd"
                                                                }}
                                                            >

                                                                <Stack
                                                                    direction="row"
                                                                    spacing={1}
                                                                    alignItems="center"
                                                                >

                                                                    <ExploreOutlinedIcon
                                                                        color="action"
                                                                        sx={{ fontSize: 23 }}
                                                                    />

                                                                    <Box sx={{ minWidth: 0 }}>
                                                                        <Typography sx={valueStyle}>
                                                                            {facing || "—"}
                                                                        </Typography>

                                                                        <Typography sx={labelStyle}>
                                                                            Facing
                                                                        </Typography>
                                                                    </Box>

                                                                </Stack>

                                                            </Paper>

                                                        </Grid>

                                                        {/* APARTMENT TYPE */}

                                                        <Grid
                                                            item
                                                            xs={6}
                                                        >

                                                            <Paper
                                                                square
                                                                variant="outlined"
                                                                sx={{
                                                                    p: 1,
                                                                    minHeight: 60,
                                                                    display: "flex",
                                                                    alignItems: "center",
                                                                    border: "none",
                                                                    borderBottom: "1px solid #ddd"
                                                                }}
                                                            >

                                                                <Stack
                                                                    direction="row"
                                                                    spacing={1}
                                                                    alignItems="center"
                                                                >

                                                                    <ApartmentOutlinedIcon
                                                                        color="action"
                                                                        sx={{ fontSize: 23 }}
                                                                    />

                                                                    <Box sx={{ minWidth: 0 }}>
                                                                        <Typography sx={valueStyle}>
                                                                            {bhk || apartmentType || "Apartment"}
                                                                        </Typography>

                                                                        <Typography sx={labelStyle}>
                                                                            Apartment Type
                                                                        </Typography>
                                                                    </Box>

                                                                </Stack>

                                                            </Paper>

                                                        </Grid>

                                                        {/* BATHROOMS */}

                                                        <Grid
                                                            item
                                                            xs={6}
                                                        >

                                                            <Paper
                                                                square
                                                                variant="outlined"
                                                                sx={{
                                                                    p: 1,
                                                                    minHeight: 60,
                                                                    display: "flex",
                                                                    alignItems: "center",
                                                                    border: "none",
                                                                    borderRight: "1px solid #ddd"
                                                                }}
                                                            >

                                                                <Stack
                                                                    direction="row"
                                                                    spacing={1}
                                                                    alignItems="center"
                                                                >

                                                                    <BathtubOutlinedIcon
                                                                        color="action"
                                                                        sx={{ fontSize: 23 }}
                                                                    />

                                                                    <Box sx={{ minWidth: 0 }}>
                                                                        <Typography sx={valueStyle}>
                                                                            {bathrooms || "—"}
                                                                        </Typography>

                                                                        <Typography sx={labelStyle}>
                                                                            Bathrooms
                                                                        </Typography>
                                                                    </Box>

                                                                </Stack>

                                                            </Paper>

                                                        </Grid>

                                                        {/* PARKING */}

                                                        <Grid
                                                            item
                                                            xs={6}
                                                        >

                                                            <Paper
                                                                square
                                                                variant="outlined"
                                                                sx={{
                                                                    p: 1,
                                                                    minHeight: 60,
                                                                    display: "flex",
                                                                    alignItems: "center",
                                                                    border: "none"
                                                                }}
                                                            >

                                                                <Stack
                                                                    direction="row"
                                                                    spacing={1}
                                                                    alignItems="center"
                                                                >

                                                                    <LocalParkingOutlinedIcon
                                                                        color="action"
                                                                        sx={{ fontSize: 23 }}
                                                                    />

                                                                    <Box sx={{ minWidth: 0 }}>
                                                                        <Typography sx={valueStyle}>
                                                                            {parking || "—"}
                                                                        </Typography>

                                                                        <Typography sx={labelStyle}>
                                                                            Parking
                                                                        </Typography>
                                                                    </Box>

                                                                </Stack>

                                                            </Paper>

                                                        </Grid>

                                                    </Grid>

                                                    {/* ACTION BUTTONS */}

                                                    <Box
                                                        sx={{
                                                            display: "flex",
                                                            alignItems: "center",
                                                            gap: 0.75,
                                                            mt: 1
                                                        }}
                                                    >

                                                        <Button
                                                            fullWidth
                                                            variant="contained"
                                                            onClick={() =>
                                                                handleGetOwnerDetails(property)
                                                            }
                                                            sx={{
                                                                backgroundColor: "#ff3654",
                                                                textTransform: "none",
                                                                fontWeight: 600,
                                                                fontFamily,
                                                                fontSize: "14px",
                                                                py: 0.5,
                                                                minHeight: 38,
                                                                whiteSpace: "nowrap",
                                                                boxShadow: "none",
                                                                "&:hover": {
                                                                    backgroundColor: "#e52e49",
                                                                    boxShadow: "none"
                                                                }
                                                            }}
                                                        >
                                                            Get Owner Details
                                                        </Button>

                                                        <IconButton
                                                            onClick={() =>
                                                                removeFavorite(property)
                                                            }
                                                            sx={{
                                                                border: "1px solid #ddd",
                                                                borderRadius: 1,
                                                                color: "#ff3654",
                                                                width: 42,
                                                                height: 38,
                                                                flexShrink: 0
                                                            }}
                                                        >
                                                            <FavoriteIcon
                                                                sx={{ fontSize: 22 }}
                                                            />
                                                        </IconButton>

                                                    </Box>

                                                </Box>

                                            </Box>

                                            {/* DESCRIPTION */}

                                            {description && (

                                                <Box
                                                    sx={{
                                                        px: 1.5,
                                                        pb: 1
                                                    }}
                                                >

                                                    <Typography
                                                        sx={{
                                                            fontSize: "13px",
                                                            color: "#555",
                                                            fontFamily
                                                        }}
                                                    >
                                                        {description}
                                                    </Typography>

                                                </Box>

                                            )}

                                            {/* PROPERTY STATUS */}

                                            {status && (

                                                <Box
                                                    sx={{
                                                        px: 1.5,
                                                        pb: 1
                                                    }}
                                                >

                                                    <Chip
                                                        label={`Property listing · ${status}`}
                                                        size="small"
                                                        sx={{
                                                            fontSize: "12px",
                                                            fontFamily,
                                                            backgroundColor: "#eee",
                                                            color: "#444"
                                                        }}
                                                    />

                                                </Box>

                                            )}

                                        </Card>

                                    );

                                })}

                            </Box>

                        )}

                    </Paper>

                </Box>

            </Box>

        </Box>

    );
}

export default Shortlist;
