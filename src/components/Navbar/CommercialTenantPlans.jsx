import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
    Box,
    Container,
    Grid,
    Card,
    CardContent,
    Typography,
    Button,
    Stack,
    Divider,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Avatar,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Alert,
} from "@mui/material";

import {
    ExpandMore,
    Star,
    CalendarMonth,
    ContactPhone,
    FilterAlt,
    NotificationsActive,
    SupportAgent,
    Handshake,
    Groups,
    EventAvailable,
    Description,
    HomeWork,
    DesignServices,
    Person,
} from "@mui/icons-material";

import Navbar from "./Navbar";
import api from "../../api/axios";


const plans = [
    {
        id: "freedom",
        name: "Freedom",
        price: 1499,
        displayPrice: "₹1,499",
        meetingLimit: 2,
        validityDays: 90,
        popular: false,
    },
    {
        id: "relax",
        name: "Relax",
        price: 2999,
        displayPrice: "₹2,999",
        meetingLimit: 3,
        validityDays: 45,
        popular: true,
    },
    {
        id: "super-relax",
        name: "Super Relax",
        price: 7499,
        displayPrice: "₹7,499",
        meetingLimit: 5,
        validityDays: 45,
        popular: false,
    },
];


const benefitsByPlan = {
    Freedom: [
        { icon: <CalendarMonth />, text: "90 Days Plan Validity", active: true },
        { icon: <Groups />, text: "Relationship Manager (RM)", active: false },
        { icon: <ContactPhone />, text: "Get 25 Contacts", active: true },
        { icon: <EventAvailable />, text: "Schedule Meeting On Your Behalf", active: false },
        { icon: <Handshake />, text: "Best Rent Negotiation", active: false },
        { icon: <FilterAlt />, text: "Unlock Premium Filters", active: true },
        { icon: <Description />, text: "Rental Agreement Service", active: true },
        { icon: <DesignServices />, text: "Free Interior Design Consultation", active: false },
        { icon: <NotificationsActive />, text: "Instant Property Alerts", active: true },
        { icon: <SupportAgent />, text: "On Demand Support", active: true },
    ],

    Relax: [
        { icon: <CalendarMonth />, text: "45 Days Plan Validity", active: true },
        { icon: <Groups />, text: "Relationship Manager (RM)", active: true, highlight: true },
        { icon: <ContactPhone />, text: "Get 50 Contacts", active: true },
        { icon: <EventAvailable />, text: "Schedule Meeting On Your Behalf", active: true, highlight: true },
        { icon: <Handshake />, text: "Best Rent Negotiation", active: true, highlight: true },
        { icon: <FilterAlt />, text: "Unlock Premium Filters", active: true },
        { icon: <Description />, text: "Rental Agreement Service", active: true },
        { icon: <DesignServices />, text: "Free Interior Design Consultation", active: true, highlight: true },
        { icon: <NotificationsActive />, text: "Instant Property Alerts", active: true },
        { icon: <SupportAgent />, text: "On Demand Support", active: true },
    ],

    "Super Relax": [
        { icon: <CalendarMonth />, text: "45 Days Plan Validity", active: true },
        { icon: <Groups />, text: "Relationship Manager (RM)", active: true, highlight: true },
        { icon: <Handshake />, text: "Field Relationship Manager (FRM)", active: true, highlight: true },
        { icon: <ContactPhone />, text: "Get 50 Contacts", active: true },
        { icon: <EventAvailable />, text: "Schedule Meeting On Your Behalf", active: true, highlight: true },
        { icon: <Handshake />, text: "Best Rent Negotiation", active: true, highlight: true },
        { icon: <Description />, text: "Rental Agreement Service", active: true },
        { icon: <DesignServices />, text: "Free Interior Design Consultation", active: true, highlight: true },
        { icon: <SupportAgent />, text: "On Demand Support", active: true },
    ],
};


const faqs = [
    {
        question: "How do I make Payment to subscribe to one of the paid plans for property search?",
        answer: "Select the plan you want and proceed with the payment process. Once payment is successful, your subscription benefits will be activated.",
    },
    {
        question: "How do MoneyBack / Relax / Freedom Plan compare?",
        answer: "Each plan offers different levels of assistance and services. Choose the plan according to your commercial property search requirements.",
    },
    {
        question: "What services do you provide after I subscribe to Relax plan?",
        answer: "You can receive assistance with property contacts, relationship management, scheduling meetings, rental agreements and other plan benefits.",
    },
    {
        question: "What if I do not find a property after subscribing to Relax plan?",
        answer: "You can contact the support team for assistance with property search and available subscription benefits.",
    },
    {
        question: "How soon can I get the property after I subscribe?",
        answer: "The time required depends on property availability, your requirements and the location you are searching in.",
    },
    {
        question: "Will you help me in negotiating the rent?",
        answer: "Yes, rent negotiation assistance is included among the services shown for the commercial tenant plans.",
    },
    {
        question: "Can you get me the property in some specific area?",
        answer: "You can share your preferred location and property requirements with the relationship manager.",
    },
    {
        question: "Are there any hidden charges in the subscription plans?",
        answer: "Please review the applicable plan terms and conditions before making a payment.",
    },
];


function CommercialTenantPlans() {

    const navigate = useNavigate();
    const location = useLocation();

const [hasActiveCommercialPlan, setHasActiveCommercialPlan] = useState(
    () => new URLSearchParams(window.location.search).get("payment") === "success"
);

const [checkingCommercialPlan, setCheckingCommercialPlan] = useState(
    () => new URLSearchParams(window.location.search).get("payment") !== "success"
);
const [stripeReturnPending, setStripeReturnPending] = useState(
    () => new URLSearchParams(window.location.search).get("payment") === "success"
);

const showCommercialRent = hasActiveCommercialPlan;

    const [selectedPlan, setSelectedPlan] = useState(
        plans.find((plan) => plan.popular)
    );

    const selectedBenefits =
        benefitsByPlan[selectedPlan?.name] || [];

    // Commercial properties
    const [commercialProperties, setCommercialProperties] = useState([]);
    const [commercialLoading, setCommercialLoading] = useState(false);
    const [commercialError, setCommercialError] = useState("");

    // Meeting form
    const [meetingOpen, setMeetingOpen] = useState(false);
    const [selectedMeetingProperty, setSelectedMeetingProperty] = useState(null);
    const [meetingNotice, setMeetingNotice] = useState("");

    const [meetingForm, setMeetingForm] = useState({
        preferredDate: "",
        preferredTime: "",
        name: "",
        phone: "",
        message: "",
    });

    
    const [rescheduleMeetingId, setRescheduleMeetingId] = useState(null); 


    // Meeting updates shown in the right sidebar
    const [meetings, setMeetings] = useState([]);
    const [meetingsLoading, setMeetingsLoading] = useState(false);
    const [meetingsError, setMeetingsError] = useState("");
    const [meetingLimit, setMeetingLimit] = useState(0);
    const [requestedCount, setRequestedCount] = useState(0);
    const [subscriptionPlanName, setSubscriptionPlanName] = useState("");
    const [limitReached, setLimitReached] = useState(false);

const requestLimitReached =
    meetingLimit > 0 && requestedCount >= meetingLimit;


    const fetchMyMeetings = () => {
        setMeetingsLoading(true);
        return api.get("/api/meetings/my-requests?currentPlan=true")
            .then((response) => {
                const requests = Array.isArray(response.data?.requests)
                    ? response.data.requests
                    : [];
                setMeetings(requests);
                setMeetingsError("");
                return requests;
            })
            .catch((error) => {
                console.error("Meeting updates fetch error:", error);
                setMeetingsError(
                    error.response?.data?.message ||
                    "Unable to load meeting updates."
                );
                return [];
            })
            .finally(() => setMeetingsLoading(false));
    };

    const getMeetingStatusColor = (status) => {
        switch (status) {
            case "Confirmed":
            case "Completed":
                return "success";
            case "Pending":
                return "warning";
            case "AwaitingUserResponse":
                return "info";
            case "Cancelled":
                return "error";
            default:
                return "default";
        }
    };

    const getMeetingStatusLabel = (status) =>
        status === "AwaitingUserResponse"
            ? "Awaiting Your Response"
            : status || "Pending";



    // Open meeting form for selected property
    const openMeetingForm = (property) => {
        setSelectedMeetingProperty(property);

        setMeetingForm({
            preferredDate: "",
            preferredTime: "",
            name: "",
            phone: "",
            message: "",
        });

        setMeetingNotice("");
        setMeetingOpen(true);
    };


    // Open the original meeting form for an alternative date
const openRescheduleMeetingForm = (meeting, property) => {
    setRescheduleMeetingId(meeting._id);
    setSelectedMeetingProperty(property);

    setMeetingForm({
        preferredDate: "",
        preferredTime: "",
        name: meeting.name || "",
        phone: meeting.phone || "",
        message: meeting.message || "",
    });

    setMeetingNotice("");
    setMeetingOpen(true);
};


    // Close meeting form
    const closeMeetingForm = () => {
        setMeetingOpen(false);
        setSelectedMeetingProperty(null);
        setMeetingNotice("");
    };


    // Fetch commercial rental properties from all cities
    useEffect(() => {

        if (!showCommercialRent) return;

        setCommercialLoading(true);
        setCommercialError("");

        api.post("/api/properties/search", {
            type: "Commercial",
            adType: "Rent",
        })
            .then((response) => {

                const data = response.data;

                const list = Array.isArray(data)
                    ? data
                    : data?.properties || data?.results;

                if (!Array.isArray(list)) {
                    throw new Error(
                        data?.message || "Unexpected property response."
                    );
                }

                const rentProperties = list.filter((property) => {

                    return (
                        String(property?.type || "")
                            .trim()
                            .toLowerCase() === "commercial" &&

                        String(property?.adType || "")
                            .trim()
                            .toLowerCase() === "rent"
                    );
                });

                setCommercialProperties(rentProperties);
            })
            .catch((error) => {

                console.error(
                    "Commercial rental search failed:",
                    error
                );

                setCommercialError(
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to load commercial rental properties."
                );

                setCommercialProperties([]);
            })
            .finally(() => {
                setCommercialLoading(false);
            });

    }, [showCommercialRent]);

    // Load meeting updates and check subscription status periodically.
// The backend changes the subscription to LimitReached only after every
// requested property's admin response has been saved.
// Load meeting updates and check subscription status periodically.
useEffect(() => {
    if (!showCommercialRent) return undefined;

    const refreshMeetingAndPlanStatus = () => {
        fetchMyMeetings();

        api.get("/api/payment/commercial-tenant/my-plan")
            .then((response) => {
                const data = response.data || {};
                const subscription = data.subscription || {};

                const count = Number(
                    data.requestedCount ??
                    subscription.requestedPropertyIds?.length ??
                    0
                );

                const limit = Number(
                    data.meetingLimit ??
                    subscription.meetingLimit ??
                    0
                );

                setRequestedCount(count);
                setMeetingLimit(limit);

                setSubscriptionPlanName(
                    data.planName || subscription.planName || ""
                );

                // Wait for Stripe to activate the newly purchased plan.
                if (
                    stripeReturnPending &&
                    data.hasActivePlan === true &&
                    subscription.status === "Active"
                ) {
                    setStripeReturnPending(false);
                    setHasActiveCommercialPlan(true);
                    setLimitReached(false);
                    return;
                }

                // Do not allow an old subscription response to hide
                // properties while the new Stripe payment is activating.
                if (stripeReturnPending) {
                    return;
                }

                if (
                    data.hasActivePlan === false &&
                    subscription.status === "LimitReached"
                ) {
                    setLimitReached(true);
                    setHasActiveCommercialPlan(false);
                } else if (
                    data.hasActivePlan === false &&
                    subscription.status === "Expired"
                ) {
                    setHasActiveCommercialPlan(false);
                }
            })
            .catch((error) => {
                console.error(
                    "Unable to refresh Commercial Tenant plan:",
                    error
                );
            });
    };

    refreshMeetingAndPlanStatus();

    const refreshTimer = window.setInterval(
        refreshMeetingAndPlanStatus,
        15000
    );

    return () => window.clearInterval(refreshTimer);

}, [showCommercialRent, stripeReturnPending]);

// Check the Commercial Tenant subscription when the page opens or Stripe returns.
// Check the Commercial Tenant subscription when the page opens or Stripe returns.
useEffect(() => {
    const paymentStatus = new URLSearchParams(location.search).get("payment");

    const isStripeSuccess = paymentStatus === "success";

    if (isStripeSuccess) {
        // Show properties immediately after Stripe redirects successfully.
        setHasActiveCommercialPlan(true);
        setCheckingCommercialPlan(false);
        setStripeReturnPending(true);
    }

    api.get("/api/payment/commercial-tenant/my-plan", {
        timeout: 10000
    })
        .then((response) => {
            const data = response.data || {};
            const subscription = data.subscription || {};

            const count = Number(
                data.requestedCount ??
                subscription.requestedPropertyIds?.length ??
                0
            );

            const limit = Number(
                data.meetingLimit ??
                subscription.meetingLimit ??
                0
            );

            setRequestedCount(count);
            setMeetingLimit(limit);

            setSubscriptionPlanName(
                data.planName || subscription.planName || ""
            );

            if (isStripeSuccess) {
                // Only finish waiting when the backend confirms
                // that the newly purchased subscription is active.
                if (
                    data.hasActivePlan === true &&
                    subscription.status === "Active"
                ) {
                    setStripeReturnPending(false);
                    setHasActiveCommercialPlan(true);
                    setLimitReached(false);
                }

                // Ignore an old LimitReached response during Stripe activation.
                return;
            }

            // Normal page visit, without a Stripe success redirect.
            setHasActiveCommercialPlan(data.hasActivePlan === true);

            if (subscription.status === "LimitReached") {
                setLimitReached(true);
            } else {
                setLimitReached(false);
            }
        })
        .catch((error) => {
            console.error(
                "Commercial Tenant subscription check failed:",
                error.response?.data || error.message
            );

            // Do not hide properties after a successful Stripe redirect
            // just because subscription activation is still being checked.
            if (!isStripeSuccess) {
                setHasActiveCommercialPlan(false);
            }
        })
        .finally(() => {
            setCheckingCommercialPlan(false);
        });

}, [location.search]);


    const formatPrice = (value) => {

        const amount = Number(value);

        return Number.isFinite(amount) && amount > 0
            ? `₹${amount.toLocaleString("en-IN")}`
            : "Price on request";
    };


    // Navigate to payment
    const handleUpgrade = (plan) => {

        navigate("/payment", {
            state: {
                planType: "CommercialTenant",
                planId: plan.id,
                planName: plan.name,
                price: plan.price,
                meetingLimit: plan.meetingLimit,
                validityDays: plan.validityDays,
                returnTo: "/commercial-rental-properties",
            },
        });
    };


    // Validate meeting form

            const handleMeetingSubmit = () => {
                if (!selectedMeetingProperty?._id && !selectedMeetingProperty?.id) {
                    setMeetingNotice("Please select a property.");
                    return;
                }

                if (!meetingForm.preferredDate) {
                    setMeetingNotice("Please select your preferred date.");
                    return;
                }

                if (!meetingForm.preferredTime) {
                    setMeetingNotice("Please select your preferred time.");
                    return;
                }

                if (!meetingForm.name.trim()) {
                    setMeetingNotice("Please enter your name.");
                    return;
                }

                if (!/^\d{10}$/.test(meetingForm.phone)) {
                    setMeetingNotice("Please enter a valid 10-digit contact number.");
                    return;
                }


                

                const propertyId =
                    selectedMeetingProperty._id || selectedMeetingProperty.id;

                setMeetingNotice("");

                api.post("/api/meetings/request", {
                    propertyId: propertyId,
                    meetingRequestId: rescheduleMeetingId,
                    preferredDate: meetingForm.preferredDate,
                    preferredTime: meetingForm.preferredTime,
                    name: meetingForm.name.trim(),
                    phone: meetingForm.phone,
                    message: meetingForm.message,
                })
                    .then((response) => {
                        setMeetingNotice(response.data?.message || "Meeting request submitted successfully.");

                        setMeetingForm({
                            preferredDate: "",
                            preferredTime: "",
                            name: "",
                            phone: "",
                            message: "",
                        });

                        fetchMyMeetings();

                        // Refresh the sidebar and usage, but keep the properties page
                        // open while the admin responses are still pending.
                        api.get("/api/payment/commercial-tenant/my-plan")
                            .then((planResponse) => {
                                const planData = planResponse.data || {};
                                const subscription = planData.subscription || {};
                                setRequestedCount(Number(
                                    planData.requestedCount ?? subscription.requestedPropertyIds?.length ?? 0
                                ));
                                setMeetingLimit(Number(
                                    planData.meetingLimit ?? subscription.meetingLimit ?? meetingLimit
                                ));

                                if (subscription.status === "LimitReached") {
                                    setLimitReached(true);
                                    setHasActiveCommercialPlan(false);
                                }
                            })
                            .catch((error) => {
                                console.error("Unable to refresh meeting-plan usage:", error);
                            })
                            .finally(() => {
                                setTimeout(() => setMeetingOpen(false), 1500);
                            });
                    })
                    .catch((error) => {
                        setMeetingNotice(
                            error.response?.data?.message ||
                            "Could not submit meeting request. Please try again."
                        );
                    });
            };

            



    // ------------------------------------------------
    // COMMERCIAL RENTAL PROPERTIES PAGE
    // ------------------------------------------------
// Wait until the backend checks the subscription
if (checkingCommercialPlan) {
    return (
        <>
            <Navbar />

            <Box
                sx={{
                    minHeight: "70vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Typography>
                    Checking your Commercial Tenant subscription...
                </Typography>
            </Box>
        </>
    );
}
    if (showCommercialRent) {

        return (
            <>
                <Navbar />

                <Box
                    sx={{
                        minHeight: "100vh",
                        bgcolor: "#f7f8fa",
                        py: 4,
                    }}
                >
                    <Container maxWidth="lg">

                        <Typography
                            variant="h5"
                            fontWeight={700}
                            sx={{
                                mb: 1,
                                color: "#263746",
                            }}
                        >
                            Available Commercial Rental Properties
                        </Typography>

                        <Typography
                            sx={{
                                color: "#687887",
                                mb: 3,
                            }}
                        >
                            Explore commercial properties available for rent across all cities.
                        </Typography>

                        {requestLimitReached && (
    <Alert
        severity="warning"
        sx={{ mb: 3 }}
        action={
            <Button
                color="inherit"
                variant="outlined"
                onClick={() => {
                    setLimitReached(true);
                    setHasActiveCommercialPlan(false);

                    window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                    });
                }}
                sx={{
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                }}
            >
                Choose Another Plan
            </Button>
        }
    >
        <Typography fontWeight={700}>
            Your meeting request limit has been reached!
        </Typography>

        Please choose another plan to continue. Your existing
        meeting requests and pending admin responses will be
        preserved in your Profile.
    </Alert>
)}


                        <Grid container spacing={3} alignItems="flex-start">
                            <Grid item xs={12} md={8}>
                        {commercialLoading && (
                            <Typography
                                sx={{
                                    py: 4,
                                    textAlign: "center",
                                }}
                            >
                                Loading commercial rental properties...
                            </Typography>
                        )}


                        {!commercialLoading && commercialError && (
                            <Alert severity="error" sx={{ mb: 2 }}>
                                {commercialError}
                            </Alert>
                        )}


                        {!commercialLoading &&
                            !commercialError &&
                            commercialProperties.length === 0 && (

                                <Box
                                    sx={{
                                        p: 4,
                                        bgcolor: "#fff",
                                        borderRadius: 2,
                                        textAlign: "center",
                                    }}
                                >
                                    <Typography fontWeight={600}>
                                        No commercial rental properties found.
                                    </Typography>

                                    <Typography
                                        color="text.secondary"
                                        sx={{ mt: 1 }}
                                    >
                                        Please check again later.
                                    </Typography>
                                </Box>
                            )}


                        <Grid container spacing={2}>

                            {commercialProperties.map((property) => {

                                const image =
                                    property.imageUrl || property.image;

                                const locationText = [
                                    property.location,
                                    property.locality,
                                    property.city,
                                ]
                                    .filter(Boolean)
                                    .join(", ");

                                const area =
                                    property.area || property.plotArea;

                                const propertyKind =
                                    property.commercialType ||
                                    property.propertyType ||
                                    "Commercial property";


                                return (

                                    <Grid
                                        item
                                        xs={12}
                                        key={property._id || property.id}
                                    >

                                        <Card
                                            sx={{
                                                display: "flex",
                                                flexDirection: {
                                                    xs: "column",
                                                    sm: "row",
                                                },
                                                borderRadius: 2,
                                                overflow: "hidden",
                                                boxShadow:
                                                    "0 2px 10px rgba(0,0,0,0.08)",
                                            }}
                                        >

                                            {image ? (

                                                <Box
                                                    component="img"
                                                    src={image}
                                                    alt={property.title || "Commercial property"}
                                                    sx={{
                                                        width: {
                                                            xs: "100%",
                                                            sm: 260,
                                                        },
                                                        height: 210,
                                                        objectFit: "cover",
                                                        bgcolor: "#eee",
                                                    }}
                                                />

                                            ) : (

                                                <Box
                                                    sx={{
                                                        width: {
                                                            xs: "100%",
                                                            sm: 260,
                                                        },
                                                        height: 210,
                                                        display: "grid",
                                                        placeItems: "center",
                                                        bgcolor: "#edf1f4",
                                                        color: "#748391",
                                                    }}
                                                >
                                                    <HomeWork
                                                        sx={{ fontSize: 58 }}
                                                    />
                                                </Box>
                                            )}


                                            <CardContent
                                                sx={{
                                                    flex: 1,
                                                    minWidth: 0,
                                                    p: 2.5,
                                                }}
                                            >

                                                <Stack
                                                    direction={{
                                                        xs: "column",
                                                        sm: "row",
                                                    }}
                                                    justifyContent="space-between"
                                                    spacing={1}
                                                >

                                                    <Box>

                                                        <Typography
                                                            variant="h6"
                                                            fontWeight={700}
                                                            sx={{
                                                                color: "#263746",
                                                            }}
                                                        >
                                                            {property.title || propertyKind}
                                                        </Typography>

                                                        <Typography
                                                            sx={{
                                                                color: "#687887",
                                                                mt: 0.5,
                                                            }}
                                                        >
                                                            {locationText ||
                                                                property.address ||
                                                                "Location not provided"}
                                                        </Typography>

                                                    </Box>

                                                    <Chip
                                                        label="For Rent"
                                                        color="success"
                                                        variant="outlined"
                                                        sx={{
                                                            alignSelf: "flex-start",
                                                        }}
                                                    />

                                                </Stack>


                                                <Divider sx={{ my: 1.5 }} />


                                                <Grid container spacing={2}>

                                                    <Grid item xs={6} sm={3}>
                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            Rent
                                                        </Typography>

                                                        <Typography fontWeight={700}>
                                                            {formatPrice(property.price)}
                                                        </Typography>
                                                    </Grid>


                                                    <Grid item xs={6} sm={3}>
                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            Area
                                                        </Typography>

                                                        <Typography fontWeight={600}>
                                                            {area
                                                                ? `${Number(area).toLocaleString("en-IN")} sq.ft.`
                                                                : "Not specified"}
                                                        </Typography>
                                                    </Grid>


                                                    <Grid item xs={6} sm={3}>
                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            Property type
                                                        </Typography>

                                                        <Typography fontWeight={600}>
                                                            {propertyKind}
                                                        </Typography>
                                                    </Grid>


                                                    <Grid item xs={6} sm={3}>
                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            Bathrooms
                                                        </Typography>

                                                        <Typography fontWeight={600}>
                                                            {property.bathrooms || "Not specified"}
                                                        </Typography>
                                                    </Grid>

                                                </Grid>


                                                {property.description && (

                                                    <Typography
                                                        sx={{
                                                            mt: 1.5,
                                                            color: "#586775",
                                                            fontSize: 14,
                                                        }}
                                                    >
                                                        {property.description}
                                                    </Typography>
                                                )}


                                                <Stack
                                                    direction="row"
                                                    justifyContent="flex-end"
                                                    sx={{ mt: 2 }}
                                                >
                                                    <Button
                                                        variant="contained"
                                                        disabled={requestLimitReached}
                                                        onClick={() =>
                                                            openMeetingForm(property)
                                                        }
                                                        sx={{
                                                            bgcolor: "#008577",
                                                            textTransform: "none",
                                                            "&:hover": {
                                                                bgcolor: "#006f64",
                                                            },
                                                        }}
                                                    >
                                                        Schedule a Meeting on Your Behalf
                                                    </Button>

                                                </Stack>

                                            </CardContent>

                                        </Card>

                                    </Grid>
                                );
                            })}

                        </Grid>
                            </Grid>

                            {/* RIGHT SIDEBAR: ADMIN MEETING UPDATES */}
                            <Grid item xs={12} md={4}>
                                <Card
                                    elevation={2}
                                    sx={{
                                        borderRadius: 2,
                                        position: { md: "sticky" },
                                        top: { md: 90 },
                                        maxHeight: { md: "calc(100vh - 110px)" },
                                        overflowY: "auto",
                                    }}
                                >
                                    <CardContent sx={{ p: 2.5 }}>
                                        <Typography variant="h6" fontWeight={700} color="#263746">
                                            My Meeting Updates
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
                                            Your meeting requests and updates.                                        </Typography>
                                        <Divider sx={{ mb: 2 }} />
                                        {meetingLimit > 0 && (
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                display="block"
                                                sx={{ mb: 1.5 }}
                                            >
                                                {Math.max(0, meetingLimit - requestedCount)} meeting request
                                                {Math.max(0, meetingLimit - requestedCount) === 1 ? "" : "s"} left
                                            </Typography>
                                        )}

                                        {meetingsLoading && meetings.length === 0 && (
                                            <Typography color="text.secondary" variant="body2">
                                                Loading meeting updates...
                                            </Typography>
                                        )}

                                        {meetingsError && (
                                            <Alert severity="error" sx={{ mb: 2 }}>{meetingsError}</Alert>
                                        )}

                                        {!meetingsLoading && !meetingsError && meetings.length === 0 && (
                                            <Typography color="text.secondary" variant="body2">
                                                You have not requested any meetings yet. Your meeting requests and admin replies will appear here.
                                            </Typography>
                                        )}

                                        <Stack spacing={2}>

{meetings.map((meeting) => {
    const property =
        meeting.propertyId && typeof meeting.propertyId === "object"
            ? meeting.propertyId
            : meeting.property || {};

    const propertyTitle =
        property.title || property.name || "Commercial Property";

    const propertyLocation =
        property.location ||
        property.locality ||
        property.city ||
        property.address ||
        "Location not available";

    return (
        <Box
            key={meeting._id}
            sx={{
                p: 1.5,
                border: "1px solid #e3e8eb",
                borderRadius: 2,
            }}
        >
            <Typography
                fontWeight={700}
                sx={{ color: "#263746", mb: 0.5 }}
            >
                {propertyTitle}
            </Typography>

            <Typography
                variant="caption"
                color="text.secondary"
                display="block"
                sx={{ mb: 1 }}
            >
                {propertyLocation}
            </Typography>

            <Chip
                size="small"
                label={getMeetingStatusLabel(meeting.status)}
                color={getMeetingStatusColor(meeting.status)}
                sx={{ mb: 1 }}
            />

            <Typography variant="body2">
                Requested date: {meeting.preferredDate || "Not available"}
            </Typography>

            <Typography variant="body2" sx={{ mb: 1 }}>
                Requested time: {meeting.preferredTime || "Not available"}
            </Typography>

            {/* Actual admin response only */}
            {meeting.adminResponse?.trim() && (
                <Box sx={{ mt: 1 }}>
                    <Divider sx={{ my: 1 }} />

                    <Typography
                        variant="subtitle2"
                        color="success.dark"
                        fontWeight={700}
                    >
                        Admin Response
                    </Typography>

                    <Typography
                        variant="body2"
                        sx={{ mt: 0.5, overflowWrap: "anywhere" }}
                    >
                        {meeting.adminResponse}
                    </Typography>
                </Box>
            )}

            {/* Reschedule button */}
            {meeting.status === "AwaitingUserResponse" && (
                <Box sx={{ mt: 2 }}>
                    <Button
                        variant="contained"
                        fullWidth
                        onClick={() =>
                            openRescheduleMeetingForm(meeting, property)
                        }
                        sx={{
                            bgcolor: "#008577",
                            textTransform: "none",
                            "&:hover": {
                                bgcolor: "#006f64",
                            },
                        }}
                    >
                        Choose Another Date & Time
                    </Button>
                </Box>
            )}
        </Box>
    );
})}

                                        </Stack>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>

                    </Container>
                </Box>


                {/* ---------------------------------
                    SCHEDULE MEETING POPUP FORM
                --------------------------------- */}

                <Dialog
                    open={meetingOpen}
                    onClose={closeMeetingForm}
                    fullWidth
                    maxWidth="sm"
                >

                    <DialogTitle
                        sx={{
                            fontWeight: 700,
                            color: "#263746",
                        }}
                    >
                        Schedule a Meeting on Your Behalf
                    </DialogTitle>


                    <DialogContent>

                        <Typography
                            sx={{
                                mb: 2,
                                color: "#687887",
                            }}
                        >
                            {selectedMeetingProperty?.title ||
                                selectedMeetingProperty?.commercialType ||
                                "Selected commercial property"}

                            {selectedMeetingProperty?.city
                                ? ` — ${selectedMeetingProperty.city}`
                                : ""}
                        </Typography>


                        <Box
                            component="form"
                            id="commercial-meeting-form"
                            sx={{
                                display: "grid",
                                gap: 2,
                                pt: 1,
                            }}
                        >

                            
                            {/* Preferred Date */}
                            <TextField
                                label="Preferred date"
                                type="date"
                                fullWidth
                                required
                                slotProps={{
                                    inputLabel: {
                                        shrink: true,
                                    },
                                    htmlInput: {
                                        min: new Date().toISOString().split("T")[0],
                                    },
                                }}
                                value={meetingForm.preferredDate}
                                onChange={(event) =>
                                    setMeetingForm({
                                        ...meetingForm,
                                        preferredDate: event.target.value,
                                    })
                                }
                                sx={{
                                    "& .MuiInputBase-input": {
                                        padding: "16px 14px",
                                    },
                                }}
                            />

                            {/* Preferred Time */}
                            <TextField
                                label="Preferred time"
                                type="time"
                                fullWidth
                                required
                                slotProps={{
                                    inputLabel: {
                                        shrink: true,
                                    },
                                }}
                                value={meetingForm.preferredTime}
                                onChange={(event) =>
                                    setMeetingForm({
                                        ...meetingForm,
                                        preferredTime: event.target.value,
                                    })
                                }
                                sx={{
                                    "& .MuiInputBase-input": {
                                        padding: "16px 14px",
                                    },
                                }}
                            />

                            {/* Name */}
                            <TextField
                                label="Your name"
                                fullWidth
                                required
                                value={meetingForm.name}
                                onChange={(event) =>
                                    setMeetingForm({
                                        ...meetingForm,
                                        name: event.target.value,
                                    })
                                }
                            />

                            {/* Contact Number */}
                            <TextField
                                label="Contact number"
                                type="tel"
                                fullWidth
                                required
                                inputProps={{
                                    maxLength: 10,
                                }}
                                value={meetingForm.phone}
                                onChange={(event) =>
                                    setMeetingForm({
                                        ...meetingForm,
                                        phone: event.target.value
                                            .replace(/\D/g, "")
                                            .slice(0, 10),
                                    })
                                }
                            />

                            {/* Additional Requirements */}
                            <TextField
                                label="Additional requirements (optional)"
                                multiline
                                minRows={3}
                                fullWidth
                                value={meetingForm.message}
                                onChange={(event) =>
                                    setMeetingForm({
                                        ...meetingForm,
                                        message: event.target.value,
                                    })
                                }
                            />

                        </Box>


                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                                display: "block",
                                mt: 2,
                            }}
                        >
                            Our relationship manager will review your preferred
                            schedule and contact you to coordinate the visit.
                        </Typography>


                        {meetingNotice && (
                            <Alert
                                severity="info"
                                sx={{ mt: 2 }}
                            >
                                {meetingNotice}
                            </Alert>
                        )}

                    </DialogContent>


                    <DialogActions
                        sx={{
                            px: 3,
                            pb: 2,
                        }}
                    >

                        <Button
                            onClick={closeMeetingForm}
                            color="inherit"
                        >
                            Cancel
                        </Button>


                        <Button
                            variant="contained"
                            disabled={
                                !meetingForm.preferredDate ||
                                !meetingForm.preferredTime ||
                                !meetingForm.name.trim() ||
                                meetingForm.phone.length !== 10
                            }
                            onClick={handleMeetingSubmit}
                            sx={{
                                bgcolor: "#008577",
                                textTransform: "none",
                                "&:hover": {
                                    bgcolor: "#006f64",
                                },
                            }}
                        >
                            Submit Meeting Request
                        </Button>

                    </DialogActions>

                </Dialog>

            </>
        );
    }


    // ------------------------------------------------
    // COMMERCIAL TENANT PLANS PAGE
    // ------------------------------------------------

    return (

        <>
            <Navbar />

            <Box
                sx={{
                    bgcolor: "#fff",
                    minHeight: "100vh",
                    pb: 10,
                    width: "100%",
                }}
            >

                {limitReached && (
                    <Container maxWidth="lg" sx={{ pt: 3 }}>
                        <Alert
                            severity="info"
                            action={
                                <Button color="inherit" size="small" onClick={() => {
                                    document.getElementById("commercial-tenant-plan-cards")?.scrollIntoView({ behavior: "smooth" });
                                }}>
                                    View Plans
                                </Button>
                            }
                        >
                            You have used all {meetingLimit} meeting requests in your {subscriptionPlanName || "current"} plan. Choose a plan to continue requesting meetings. Your previous meeting updates remain available in Profile.
                        </Alert>
                    </Container>
                )}

                {/* TOP SECTION */}

                <Box
                    sx={{
                        background:
                            "linear-gradient(180deg, #ffffff 0%, #eeeeee 100%)",
                        borderRadius: {
                            xs: "0 0 20px 20px",
                            md: "0 0 16px 16px",
                        },
                        pt: 6,
                        pb: 7,
                    }}
                >

                    <Container
                        maxWidth={false}
                        sx={{
                            maxWidth: "1200px",
                            mx: "auto",
                            px: { xs: 2, sm: 2 },
                        }}
                    >

                        <Stack
                            direction={{
                                xs: "column",
                                sm: "row",
                            }}
                            justifyContent="space-between"
                            alignItems={{
                                xs: "flex-start",
                                sm: "center",
                            }}
                            spacing={2}
                        >

                            <Box>

                                <Typography
                                    sx={{
                                        fontSize: {
                                            xs: 20,
                                            md: 24,
                                        },
                                        color: "#34495e",
                                        fontWeight: 400,
                                    }}
                                >
                                    Your next office, shop, or warehouse - found
                                    faster, zero brokerage.
                                </Typography>


                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={1}
                                >

                                    <Stack direction="row">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <Star
                                                key={star}
                                                sx={{
                                                    color: "#ffbf36",
                                                    fontSize: 17,
                                                }}
                                            />
                                        ))}
                                    </Stack>

                                    <Typography
                                        sx={{
                                            fontSize: 11,
                                            color: "#50657a",
                                        }}
                                    >
                                        Trusted by 3 Lacs+ People like you!
                                    </Typography>

                                </Stack>

                            </Box>


                            <Button
                                variant="outlined"
                                sx={{
                                    textTransform: "none",
                                    height: "45px",
                                    fontSize: 15,
                                    fontWeight: 600,
                                    color: "#008577",
                                    borderColor: "#008577",
                                    borderRadius: "8px",
                                    whiteSpace: "nowrap",
                                    "&:hover": {
                                        borderColor: "#006e63",
                                        bgcolor: "#e9f7f5",
                                    },
                                }}
                            >
                                Click here for Commercial Owner Plans
                            </Button>

                        </Stack>


                        {/* PLAN CARDS */}

                        <Grid
                            id="commercial-tenant-plan-cards"
                            container
                            spacing={2}
                            justifyContent="center"
                            alignItems="center"
                            sx={{
                                width: "70vw",
                                maxWidth: "1200px",
                                mx: "auto",
                                mt: 4,
                                "@media (max-width: 900px)": {
                                    width: "90vw",
                                },
                            }}
                        >

                            {plans.map((plan) => {

                                const isSelected =
                                    selectedPlan?.name === plan.name;

                                return (

                                    <Grid
                                        item
                                        xs={12}
                                        sm={4}
                                        key={plan.name}
                                    >

                                        <Card
                                            elevation={0}
                                            onClick={() =>
                                                setSelectedPlan(plan)
                                            }
                                            sx={{
                                                width: "330px",
                                                height: 190,
                                                position: "relative",
                                                overflow: "visible",
                                                borderRadius: "20px",
                                                cursor: "pointer",

                                                border: isSelected
                                                    ? "2px solid #b8e5df"
                                                    : "1px solid #dce7e7",

                                                background: isSelected
                                                    ? `url("https://assets.nobroker.in/nb-new/public/green-box-png-square.webp") center/cover no-repeat`
                                                    : "#fff",

                                                transition: "all 0.3s ease",
                                                boxShadow:
                                                    "0 2px 8px rgba(0,0,0,0.12)",
                                            }}
                                        >

                                            {plan.popular && (

                                                <Chip
                                                    label="MOST POPULAR"
                                                    size="small"
                                                    sx={{
                                                        position: "absolute",
                                                        top: -12,
                                                        right: 24,
                                                        height: 29,
                                                        zIndex: 3,
                                                        fontSize: 10,
                                                        fontWeight: 700,
                                                        bgcolor: "#faefbf",
                                                        color: "#827126",
                                                        border: "1px solid #eadea7",
                                                        borderRadius: "8px",
                                                    }}
                                                />

                                            )}


                                            <CardContent
                                                sx={{
                                                    height: "100%",
                                                    boxSizing: "border-box",
                                                    p: 3,
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    "&:last-child": {
                                                        pb: 3,
                                                    },
                                                }}
                                            >

                                                <Typography
                                                    sx={{
                                                        fontSize: 24,
                                                        fontWeight: 700,
                                                        color: "#354e64",
                                                        mb: 2,
                                                    }}
                                                >
                                                    {plan.name}
                                                </Typography>


                                                <Stack
                                                    direction="row"
                                                    alignItems="center"
                                                    spacing={0.8}
                                                >

                                                    <Typography
                                                        sx={{
                                                            fontSize: 22,
                                                            fontWeight: 700,
                                                            color: "#333",
                                                        }}
                                                    >
                                                        {plan.displayPrice}
                                                    </Typography>

                                                    <Typography
                                                        sx={{
                                                            fontSize: 11,
                                                            color: "rgba(54,54,54,0.6)",
                                                        }}
                                                    >
                                                        +18% GST
                                                    </Typography>

                                                </Stack>


                                                <Button
                                                    fullWidth
                                                    variant={
                                                        isSelected
                                                            ? "contained"
                                                            : "outlined"
                                                    }
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        handleUpgrade(plan);
                                                    }}
                                                    sx={{
                                                        mt: "auto",
                                                        height: 46,
                                                        minHeight: 46,
                                                        fontSize: 16,
                                                        fontWeight: 700,
                                                        textTransform: "none",
                                                        borderRadius: "6px",

                                                        color: isSelected
                                                            ? "#fff"
                                                            : "#363636",

                                                        borderColor: "#cce5e2",

                                                        bgcolor: isSelected
                                                            ? "#008577"
                                                            : "#fff",

                                                        boxShadow: "none",

                                                        "&:hover": {
                                                            bgcolor: isSelected
                                                                ? "#006f64"
                                                                : "#f4fffc",
                                                            borderColor: "#008577",
                                                            boxShadow: "none",
                                                        },
                                                    }}
                                                >
                                                    Upgrade Plan
                                                </Button>

                                            </CardContent>

                                        </Card>

                                    </Grid>
                                );
                            })}

                        </Grid>

                    </Container>

                </Box>


                {/* PLAN BENEFITS */}

                <Box
                    sx={{
                        position: "relative",
                        width: {
                            xs: "95%",
                            md: "74vw",
                        },
                        maxWidth: "1200px",
                        mx: "auto",
                        mt: 2.5,
                    }}
                >

                    {/* TRIANGLE POINTER */}

                    <Box
                        sx={{
                            position: "absolute",
                            top: -28,
                            left:
                                selectedPlan?.name === "Freedom"
                                    ? "16.67%"
                                    : selectedPlan?.name === "Relax"
                                    ? "50%"
                                    : "83.33%",
                            transform: "translateX(-50%)",
                            width: 0,
                            height: 0,
                            borderLeft: "24px solid transparent",
                            borderRight: "24px solid transparent",
                            borderBottom: "30px solid white",
                            zIndex: 2,
                            transition: "left 0.3s ease",
                        }}
                    />


                    <Card
                        elevation={3}
                        sx={{
                            position: "relative",
                            borderRadius: "20px",
                            px: {
                                xs: 2,
                                md: 4,
                            },
                            pt: 3,
                            pb: 6,
                            minHeight: 230,
                            boxShadow: "0 5px 14px rgba(0,0,0,0.12)",
                        }}
                    >

                        <Grid container spacing={2}>

                            {selectedBenefits.map((benefit, index) => (

                                <Grid
                                    item
                                    xs={12}
                                    sm={6}
                                    md={4}
                                    key={index}
                                >

                                    <Stack
                                        direction="row"
                                        spacing={1.5}
                                        alignItems="flex-start"
                                        sx={{
                                            position: "relative",
                                            mb: 1.5,
                                            color: benefit.active
                                                ? "#40566b"
                                                : "#b5b5b5",
                                        }}
                                    >

                                        <Box
                                            sx={{
                                                width: 7,
                                                height: 7,
                                                minWidth: 7,
                                                borderRadius: "50%",
                                                bgcolor: benefit.highlight
                                                    ? "#008577"
                                                    : "transparent",
                                                mt: 0.8,
                                            }}
                                        />


                                        <Box
                                            sx={{
                                                color: benefit.active
                                                    ? "#526c80"
                                                    : "#b5b5b5",
                                                display: "flex",
                                                "& svg": {
                                                    fontSize: 21,
                                                },
                                            }}
                                        >
                                            {benefit.icon}
                                        </Box>


                                        <Typography
                                            sx={{
                                                fontSize: 14,
                                                color: benefit.active
                                                    ? "#40566b"
                                                    : "#b5b5b5",
                                                lineHeight: 1.7,
                                                maxWidth: 180,
                                            }}
                                        >
                                            {benefit.text}
                                        </Typography>

                                    </Stack>

                                </Grid>

                            ))}

                        </Grid>


                        {/* ASSISTANCE NUMBER */}

                        <Stack
                            direction="row"
                            justifyContent="center"
                            alignItems="center"
                            spacing={1}
                            sx={{
                                position: "absolute",
                                bottom: 12,
                                left: 0,
                                right: 0,
                                ml: {
                                    xs: 0,
                                    md: 10,
                                },
                            }}
                        >

                            <Typography
                                sx={{
                                    fontSize: 14,
                                    fontWeight: 600,
                                }}
                            >
                                For assistance call us at :
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 14,
                                    color: "#ed2535",
                                    fontWeight: 700,
                                }}
                            >
                                +91-89-059-996-69
                            </Typography>

                        </Stack>


                        {/* TERMS */}

                        <Typography
                            sx={{
                                position: "absolute",
                                right: 3,
                                bottom: 12,
                                fontSize: 12,
                                color: "#8995a1",
                                textDecoration: "underline",
                                fontWeight: 600,
                            }}
                        >
                            Terms & Conditions Apply
                        </Typography>

                    </Card>

                </Box>


                {/* TESTIMONIAL */}

                <Container
                    maxWidth="md"
                    sx={{
                        mt: 7,
                        mb: 7,
                    }}
                >

                    <Stack alignItems="center">

                        <Avatar
                            sx={{
                                width: 48,
                                height: 48,
                                bgcolor: "#e0f2f1",
                                color: "#008577",
                                border: "3px solid white",
                                boxShadow: 1,
                                mb: -2,
                                zIndex: 1,
                            }}
                        >
                            <Person fontSize="large" />
                        </Avatar>


                        <Card
                            variant="outlined"
                            sx={{
                                width: {
                                    xs: "100%",
                                    sm: 360,
                                },
                                minHeight: 150,
                                borderRadius: 4,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                pt: 2,
                                px: 3,
                                textAlign: "center",
                            }}
                        >

                            <CardContent>

                                <Typography
                                    sx={{
                                        fontSize: 13,
                                        fontStyle: "italic",
                                        color: "#435a70",
                                        lineHeight: 1.7,
                                    }}
                                >
                                    "NoBroker simplified all my commercial
                                    property needs, from search to legal help
                                    and renovation, making it effortless."
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 10,
                                        fontWeight: 700,
                                        color: "#008577",
                                        mt: 1,
                                    }}
                                >
                                    #ZeroBrokerage
                                </Typography>

                            </CardContent>

                        </Card>


                        <Stack
                            direction="row"
                            spacing={0.6}
                            sx={{ mt: 3 }}
                        >

                            {[1, 2, 3].map((item) => (

                                <Box
                                    key={item}
                                    sx={{
                                        width: item === 1 ? 10 : 8,
                                        height: 4,
                                        borderRadius: 2,
                                        bgcolor:
                                            item === 1
                                                ? "#008577"
                                                : "#dedede",
                                    }}
                                />

                            ))}

                        </Stack>

                    </Stack>

                </Container>


                {/* FAQ SECTION */}

                <Container maxWidth="md">

                    <Divider sx={{ mb: 3 }} />


                    <Typography
                        align="center"
                        sx={{
                            fontSize: 18,
                            fontWeight: 500,
                            color: "#555",
                            mb: 2,
                        }}
                    >
                        Frequently Asked Questions
                    </Typography>


                    {faqs.map((faq, index) => (

                        <Accordion
                            key={index}
                            disableGutters
                            elevation={0}
                            sx={{
                                borderBottom: "1px solid #e5e5e5",
                                "&:before": {
                                    display: "none",
                                },
                            }}
                        >

                            <AccordionSummary
                                expandIcon={<ExpandMore />}
                                sx={{
                                    minHeight: 44,
                                    px: 0,
                                    "& .MuiAccordionSummary-content": {
                                        my: 1.2,
                                    },
                                }}
                            >

                                <Typography
                                    sx={{
                                        fontSize: 11,
                                        fontWeight: 600,
                                        color: "#444",
                                    }}
                                >
                                    {faq.question}
                                </Typography>

                            </AccordionSummary>


                            <AccordionDetails
                                sx={{
                                    px: 0,
                                    pt: 0,
                                }}
                            >

                                <Typography
                                    sx={{
                                        fontSize: 12,
                                        color: "#666",
                                        lineHeight: 1.8,
                                    }}
                                >
                                    {faq.answer}
                                </Typography>

                            </AccordionDetails>

                        </Accordion>

                    ))}

                </Container>

            </Box>

        </>
    );
}

export default CommercialTenantPlans;