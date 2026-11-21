
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

import {
    Box,
    Card,
    CardContent,
    Typography,
    Avatar,
    Grid,
    Divider,
    Chip,
    CircularProgress,
    Alert,
    Stack,
    Button
} from "@mui/material";

import {
    Person,
    Phone,
    Email,
    Event,
    AccessTime,
    Business,
    ArrowBack
} from "@mui/icons-material";

function Profile() {

    const navigate = useNavigate();

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("user")) || {};
        } catch {
            return {};
        }
    });

    const [meetings, setMeetings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch user's meeting requests
    useEffect(() => {

        api.get("/api/meetings/my-requests")
            .then((response) => {
                setMeetings(response.data.requests || []);
                setLoading(false);
            })
            .catch((error) => {
                console.log("Meeting fetch error:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load meeting requests."
                );

                setLoading(false);
            });

    }, []);

    // Status colors
    const getStatusColor = (status) => {
        switch (status) {
            case "Confirmed":
                return "success";

            case "Pending":
                return "warning";

            case "AwaitingUserResponse":
                return "info";

            case "Cancelled":
                return "error";

            case "Completed":
                return "success";

            default:
                return "default";
        }
    };

    // Display friendly status names
    const getStatusLabel = (status) => {
        if (status === "AwaitingUserResponse") {
            return "Awaiting Your Response";
        }

        return status || "Pending";
    };

    return (

        <Box
            sx={{
                maxWidth: "1000px",
                mx: "auto",
                my: 4,
                px: 2
            }}
        >

            {/* BACK TO HOME BUTTON */}

            <Button
                variant="outlined"
                startIcon={<ArrowBack />}
                onClick={() => navigate("/")}
                sx={{
                    mb: 2,
                    color: "#16a34a",
                    borderColor: "#16a34a",
                    textTransform: "none",
                    "&:hover": {
                        borderColor: "#15803d",
                        backgroundColor: "#f0fdf4"
                    }
                }}
            >
                Back to Home
            </Button>


            {/* PROFILE HEADING */}

            <Typography
                variant="h4"
                fontWeight="bold"
                mb={3}
            >
                My Profile
            </Typography>


            {/* PERSONAL INFORMATION CARD */}

            <Card
                elevation={2}
                sx={{
                    borderRadius: 3,
                    mb: 4
                }}
            >

                <CardContent sx={{ p: 3 }}>

                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={2}
                        mb={3}
                    >

                        <Avatar
                            sx={{
                                width: 65,
                                height: 65,
                                bgcolor: "#16a34a"
                            }}
                        >
                            <Person fontSize="large" />
                        </Avatar>

                        <Box>

                            <Typography
                                variant="h5"
                                fontWeight="bold"
                            >
                                {user.name || "User"}
                            </Typography>

                            <Typography color="text.secondary">
                                Personal Information
                            </Typography>

                        </Box>

                    </Stack>

                    <Divider sx={{ mb: 3 }} />


                    <Grid container spacing={3}>

                        {/* NAME */}

                        <Grid item xs={12} md={4}>

                            <Stack direction="row" spacing={1.5}>

                                <Person color="action" />

                                <Box>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Full Name
                                    </Typography>

                                    <Typography fontWeight="medium">
                                        {user.name || "Not available"}
                                    </Typography>

                                </Box>

                            </Stack>

                        </Grid>


                        {/* MOBILE NUMBER */}

                        <Grid item xs={12} md={4}>

                            <Stack direction="row" spacing={1.5}>

                                <Phone color="action" />

                                <Box>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Mobile Number
                                    </Typography>

                                    <Typography fontWeight="medium">
                                        {user.phone || user.mobile || "Not available"}
                                    </Typography>

                                </Box>

                            </Stack>

                        </Grid>


                        {/* EMAIL */}

                        <Grid item xs={12} md={4}>

                            <Stack direction="row" spacing={1.5}>

                                <Email color="action" />

                                <Box>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Email Address
                                    </Typography>

                                    <Typography fontWeight="medium">
                                        {user.email || "Not available"}
                                    </Typography>

                                </Box>

                            </Stack>

                        </Grid>

                    </Grid>

                </CardContent>

            </Card>


            {/* ABOUT MEETINGS */}

            <Typography
                variant="h5"
                fontWeight="bold"
                mb={2}
            >
                About Meetings
            </Typography>

            <Typography
                color="text.secondary"
                mb={3}
            >
                View your commercial property meeting requests and updates from our team.
            </Typography>


            {/* LOADING */}

            {loading && (

                <Box textAlign="center" py={4}>

                    <CircularProgress />

                    <Typography mt={1}>
                        Loading your meetings...
                    </Typography>

                </Box>

            )}


            {/* ERROR */}

            {!loading && error && (

                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>

            )}


            {/* NO MEETINGS */}

            {!loading && !error && meetings.length === 0 && (

                <Card sx={{ borderRadius: 3 }}>

                    <CardContent
                        sx={{
                            textAlign: "center",
                            py: 5
                        }}
                    >

                        <Event
                            sx={{
                                fontSize: 50,
                                color: "text.secondary",
                                mb: 1
                            }}
                        />

                        <Typography
                            variant="h6"
                            fontWeight="bold"
                        >
                            No Meeting Requests Yet
                        </Typography>

                        <Typography color="text.secondary">
                            Your commercial property meeting requests will appear here.
                        </Typography>

                    </CardContent>

                </Card>

            )}


            {/* MEETING LIST */}

            {!loading && meetings.map((meeting) => (

                <Card
                    key={meeting._id}
                    elevation={2}
                    sx={{
                        borderRadius: 3,
                        mb: 3
                    }}
                >

                    <CardContent sx={{ p: 3 }}>

                        {/* PROPERTY TITLE AND STATUS */}

                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            flexWrap="wrap"
                            gap={2}
                            mb={2}
                        >

                            <Typography
                                variant="h6"
                                fontWeight="bold"
                            >
                                {meeting.propertyId?.title ||
                                    "Commercial Property"}
                            </Typography>

                            <Chip
                                label={getStatusLabel(meeting.status)}
                                color={getStatusColor(meeting.status)}
                            />

                        </Stack>


                        {/* PROPERTY DETAILS */}

                        <Stack spacing={1.5} mb={3}>

                            <Stack direction="row" spacing={1}>

                                <Business color="action" />

                                <Typography>
                                    {meeting.propertyId?.location ||
                                        meeting.propertyId?.city ||
                                        "Location not available"}
                                </Typography>

                            </Stack>


                            <Stack direction="row" spacing={1}>

                                <Event color="action" />

                                <Typography>
                                    Requested Date: {meeting.preferredDate || "Not available"}
                                </Typography>

                            </Stack>


                            <Stack direction="row" spacing={1}>

                                <AccessTime color="action" />

                                <Typography>
                                    Requested Time: {meeting.preferredTime || "Not available"}
                                </Typography>

                            </Stack>

                        </Stack>


                        <Divider sx={{ mb: 2 }} />


                        {/* ADMIN RESPONSE */}

                        <Box
                            sx={{
                                bgcolor: "#f5f7f6",
                                borderRadius: 2,
                                p: 2
                            }}
                        >

                            <Typography
                                fontWeight="bold"
                                color="success.dark"
                                mb={1}
                            >
                                Admin Response
                            </Typography>

                            <Typography color="text.primary">
                                {meeting.adminResponse ||
                                    "Our team will contact you with an update shortly."}
                            </Typography>


                            {/* SUGGESTED DATE */}

                            {meeting.suggestedDate && (

                                <Typography mt={1}>
                                    Suggested Date: {meeting.suggestedDate}
                                </Typography>

                            )}


                            {/* SUGGESTED TIME */}

                            {meeting.suggestedTime && (

                                <Typography>
                                    Suggested Time: {meeting.suggestedTime}
                                </Typography>

                            )}


                            {/* CONFIRMED DATE */}

                            {meeting.confirmedDate && (

                                <Typography mt={1}>
                                    Confirmed Date: {meeting.confirmedDate}
                                </Typography>

                            )}


                            {/* CONFIRMED TIME */}

                            {meeting.confirmedTime && (

                                <Typography>
                                    Confirmed Time: {meeting.confirmedTime}
                                </Typography>

                            )}

                        </Box>

                    </CardContent>

                </Card>

            ))}

        </Box>

    );

}

export default Profile;
