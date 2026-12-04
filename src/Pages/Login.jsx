
import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Check, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import api from "../api/axios";
import "./Login.css";


// import { auth } from '../firebase'
// import {
//   RecaptchaVerifier,
//   signInWithPhoneNumber,
// } from "firebase/auth";




function Login() {
    const navigate = useNavigate();

    const [step, setStep] = useState("phone");
    const [mobile, setMobile] = useState("");
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [whatsapp, setWhatsapp] = useState(true);
    const [timeLeft, setTimeLeft] = useState(300);
    const [loading, setLoading] = useState(false);
    const location = useLocation();

    const redirectTo = location.state?.from || "/";
    const returnState = location.state?.returnState;

    const otpRefs = useRef([]);

    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const seconds = String(timeLeft % 60).padStart(2, "0");



    // const [confirmationResult, setConfirmationResult] = useState(null);
    // const recaptchaRef = useRef(null);


    // OTP countdown
    useEffect(() => {
        if (step !== "otp" || timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft((previous) => Math.max(previous - 1, 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [step, timeLeft]);

    // Focus the first OTP input
    useEffect(() => {
        if (step === "otp" && otp.every((digit) => digit === "")) {
            otpRefs.current[0]?.focus();
        }
    }, [step, otp]);

    // Submit phone number
    function handlePhoneSubmit(e) {
        e.preventDefault();
        setError("");

        if (!/^[6-9]\d{9}$/.test(mobile)) {
            setError("Enter a valid 10-digit mobile number.");
            return;
        }

        requestOtp();
    }

    // Request OTP
    function requestOtp() {
        setLoading(true);
        setError("");

    console.log("API BASE URL:", api.defaults.baseURL);

    //for backend
    api.post("/api/auth/request-otp", { phone: mobile })

    //for firebase
    // api.post("/api/auth/verify-otp", {
    //     phone: mobile,
    //     otp: enteredOtp,
    //     })
    .then((response) => {
        const data = response.data;

        setOtp(["", "", "", "", "", ""]);
        setTimeLeft(300);
        setStep("otp");

        // if (import.meta.env.DEV && data.devOtp) {
        // console.log("Development OTP:", data.devOtp);
        // }

        if (data.devOtp) {
    console.log("Development OTP:", data.devOtp);
}
    })
    .catch((error) => {
        setError(
        error.response?.data?.message || "Unable to request OTP."
        );
    })
    .finally(() => {
        setLoading(false);
    });
    }



    //firebase  
// const requestOtp = () => {
//   if (!/^[0-9]{10}$/.test(mobile)) {
//     setError("Please enter a valid 10-digit phone number");
//     return;
//   }

//   setLoading(true);
//   setError("");

//   if (!recaptchaRef.current) {
//     recaptchaRef.current = new RecaptchaVerifier(
//       auth,
//       "recaptcha-container",
//       { size: "normal" }
//     );
//   }

//   recaptchaRef.current.render()
//     .then(() => {
//       return signInWithPhoneNumber(
//         auth,
//         `+91${mobile}`,
//         recaptchaRef.current
//       );
//     })
//     .then((result) => {
//       setConfirmationResult(result);
//       setStep("otp");
//       setTimeLeft(300);
//     })
//     .catch((error) => {
//       console.error("Firebase OTP error:", error);
//       setError(error.message || "Could not send OTP");
//     })
//     .finally(() => {
//       setLoading(false);
//     });
// };





    // Handle OTP input and pasting
    function handleOtpChange(index, value) {
        const digits = value.replace(/\D/g, "");
        const updatedOtp = [...otp];

        if (digits.length > 1) {
            const digitsToFill = digits.slice(0, 6 - index);

            digitsToFill.split("").forEach((digit, offset) => {
                updatedOtp[index + offset] = digit;
            });

            setOtp(updatedOtp);
            setError("");

            const nextIndex = Math.min(index + digitsToFill.length, 5);
            otpRefs.current[nextIndex]?.focus();
            return;
        }

        updatedOtp[index] = digits;
        setOtp(updatedOtp);
        setError("");

        if (digits && index < 5) {
            otpRefs.current[index + 1]?.focus();
        }
    }

    // Handle Backspace and arrow keys
    function handleOtpKeyDown(index, e) {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }

        if (e.key === "ArrowLeft" && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }

        if (e.key === "ArrowRight" && index < 5) {
            otpRefs.current[index + 1]?.focus();
        }
    }


    //backend 
    // Verify OTP
        function handleOtpSubmit(e) {
            e.preventDefault();
            setError("");

            if (timeLeft <= 0) {
                setError("OTP expired. Please request a new OTP.");
                return;
            }

            const enteredOtp = otp.join("");

            if (!/^\d{6}$/.test(enteredOtp)) {
                setError("Please enter all 6 digits.");
                return;
            }

            setLoading(true);

            api.post("/api/auth/verify-otp", {
                phone: mobile,
                otp: enteredOtp,
            })
.then((response) => {
    const data = response.data;

    // DEBUG: Check backend response
    console.log("OTP verification response:", data);
    console.log("Existing user:", data.isNewUser);
    console.log("Requires profile:", data.requiresProfile);
    console.log("User details:", data.user);

    if (!data.token) {
        setError("Token not received from backend.");
        return;
    }

    localStorage.setItem("token", data.token);

    if (data.requiresProfile) {
        setName(data.user?.name || "");
        setEmail(data.user?.email || "");
        setStep("profile");
        return;
    }

    if (data.user) {
        localStorage.setItem(
            "user",
            JSON.stringify(data.user)
        );
    }

    window.dispatchEvent(new Event("auth-change"));

    navigate(redirectTo, {
        replace: true,
        state: returnState,
    });
})
                
                .catch((error) => {
                    setError(
                        error.response?.data?.message ||
                        error.message ||
                        "Something went wrong."
                    );
                })
                .finally(() => {
                    setLoading(false);
                });
        }


//for firebase
// function handleOtpSubmit(e) {
//     e.preventDefault();
//     setError("");

//     if (timeLeft <= 0) {
//         setError("OTP expired. Please request a new OTP.");
//         return;
//     }

//     const enteredOtp = otp.join("");

//     if (!/^\d{6}$/.test(enteredOtp)) {
//         setError("Please enter all 6 digits.");
//         return;
//     }

//     if (!confirmationResult) {
//         setError("Please request an OTP first.");
//         return;
//     }

//     setLoading(true);

//     // Step 1: Firebase verifies the OTP
//     confirmationResult.confirm(enteredOtp)
//         .then((result) => {
//             // Step 2: Get the verified phone number from Firebase
//             const firebasePhone = result.user.phoneNumber;
//             const phoneNumber = firebasePhone.replace("+91", "");

//             // Step 3: Send phone number to your Express backend
//             return api.post("/api/auth/firebase-login", {
//                 phone: phoneNumber,
//             });
//         })
//         .then((response) => {
//             // Step 4: Receive your app's JWT from the backend
//             const data = response.data;

//             if (!data.token) {
//                 setError("Token not received from backend.");
//                 return;
//             }

//             localStorage.setItem("token", data.token);

//             if (data.requiresProfile) {
//                 setName(data.user?.name || "");
//                 setEmail(data.user?.email || "");
//                 setStep("profile");
//                 return;
//             }

//             if (data.user) {
//                 localStorage.setItem(
//                     "user",
//                     JSON.stringify(data.user)
//                 );
//             }

//             window.dispatchEvent(new Event("auth-change"));

//             navigate(redirectTo, {
//                 replace: true,
//                 state: returnState,
//             });
//         })
//         .catch((error) => {
//             console.error("OTP login error:", error);

//             setError(
//                 error.response?.data?.message ||
//                 error.message ||
//                 "OTP verification failed. Please try again."
//             );
//         })
//         .finally(() => {
//             setLoading(false);
//         });
// }




        // Save new user's profile
        function handleProfileSubmit(e) {
            e.preventDefault();
            setError("");

            if (!name.trim()) {
                setError("Please enter your full name.");
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                setError("Please enter a valid email address.");
                return;
            }

            if (!localStorage.getItem("token")) {
                setError(
                    "Your session has expired. Please verify your phone number again."
                );
                setStep("phone");
                return;
            }

            setLoading(true);

            api.put("/api/auth/profile", {
                name: name.trim(),
                email: email.trim(),
            })
                .then((response) => {
                    const data = response.data;

                    const user = data.user || {
                        name: name.trim(),
                        email: email.trim(),
                        phone: mobile,
                    };

                    localStorage.setItem("user", JSON.stringify(user));

                    window.dispatchEvent(new Event("auth-change"));

                    navigate(redirectTo, {
                        replace: true,
                        state: returnState,
                    });
                })
                .catch((error) => {
                    setError(
                        error.response?.data?.message ||
                        error.message ||
                        "Something went wrong."
                    );
                })
                .finally(() => {
                    setLoading(false);
                });
        }




    // Save new user's profile
    function handleProfileSubmit(e) {
        e.preventDefault();
        setError("");

        if (!name.trim()) {
            setError("Please enter your full name.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        if (!localStorage.getItem("token")) {
            setError(
                "Your session has expired. Please verify your phone number again."
            );
            setStep("phone");
            return;
        }

            setLoading(true);


        //prfile 
            api.put("/api/auth/profile", {
            name: name.trim(),
            email: email.trim()
            })
            .then((response) => {
            const data = response.data;

            const user = data.user || {
                name: name.trim(),
                email: email.trim(),
                phone: mobile
            };

            localStorage.setItem("user", JSON.stringify(user));
            window.dispatchEvent(new Event("auth-change"));
            navigate(redirectTo, { replace: true });
            })
            .catch((error) => {
                setError(
                    error.response?.data?.message ||
                    error.message ||
                    "Something went wrong."
                );
            })
                .finally(() => {
                    setLoading(false);
                });
            }

            // Change phone number
            function changePhone() {
                setStep("phone");
                setOtp(["", "", "", "", "", ""]);
                setTimeLeft(300);
                setError("");
            }

            // WhatsApp subscription option
            function WhatsAppOption() {
                return (
                    <div className="whatsapp-option">
                        <span className="whatsapp-label">
                            Get updates on
                            <FaWhatsapp className="whatsapp-icon" />
                            WhatsApp
                        </span>

                        <label className="toggle-switch">
                            <input
                                type="checkbox"
                                checked={whatsapp}
                                onChange={(e) => setWhatsapp(e.target.checked)}
                            />
                            <span className="toggle-track"></span>
                            <span className="toggle-circle"></span>
                        </label>
                    </div>
                );
            }

    return (
        <div className="login-overlay">
            <div className="login-modal">
                {/* Close button */}
                <button
                    type="button"
                    onClick={() => navigate("/")}
                    aria-label="Close login"
                    className="login-close"
                >
                    <X size={23} strokeWidth={2.5} />
                </button>

                {/* Left panel */}
                <div className="login-left">
                    <div className="login-illustration">
                        <img
                            src="/signupHome.png"
                            alt="NoBroker house illustration"
                        />
                    </div>

                    <h2>Login / Sign up</h2>

                    <ul className="login-benefits">
                        <li><Check size={14} /> Zero Brokerage.</li>
                        <li><Check size={14} /> Thousands of new listings daily.</li>
                        <li><Check size={14} /> 100 Cr+ Brokerage saved monthly.</li>
                    </ul>
                </div>

                {/* Right panel */}
                <div className="login-right">
                    {/* Phone number screen */}
                    {step === "phone" && (
                        <>
                            <h1>Enter phone to continue</h1>

                            <form onSubmit={handlePhoneSubmit}>
                                <div className="phone-input">
                                    <span className="country-code">🇮🇳 +91</span>

                                    <input
                                        type="tel"
                                        inputMode="numeric"
                                        maxLength={10}
                                        value={mobile}
                                        onChange={(e) => {
                                            setMobile(
                                                e.target.value.replace(/\D/g, "")
                                            );
                                            setError("");
                                        }}
                                        placeholder="Enter Mobile Number"
                                    />
                                </div>

                             {/* <div id="recaptcha-container"></div> */}


                                <WhatsAppOption />

                                {error && (
                                    <p className="login-error">{error}</p>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="login-button phone-button"
                                >
                                    {loading ? "Please wait..." : "Continue"}
                                </button>
                            </form>
                        </>
                    )}

                    {/* OTP screen */}
                    {step === "otp" && (
                        <>
                            <h1>Enter OTP or Password</h1>

                            <div className="phone-summary">
                                <div className="phone-summary-top">
                                    <span>+91 {mobile}</span>

                                    <button
                                        type="button"
                                        onClick={changePhone}
                                        className="change-phone"
                                    >
                                        Change Phone
                                    </button>
                                </div>

                                <WhatsAppOption />
                            </div>

                            <form onSubmit={handleOtpSubmit}>
                                <p className="otp-instruction">Enter OTP here</p>

                                <div className="otp-inputs">
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            ref={(element) => {
                                                otpRefs.current[index] = element;
                                            }}
                                            type="text"
                                            inputMode="numeric"
                                            autoComplete={
                                                index === 0
                                                    ? "one-time-code"
                                                    : "off"
                                            }
                                            maxLength={6}
                                            value={digit}
                                            onChange={(e) =>
                                                handleOtpChange(
                                                    index,
                                                    e.target.value
                                                )
                                            }
                                            onKeyDown={(e) =>
                                                handleOtpKeyDown(index, e)
                                            }
                                            aria-label={`OTP digit ${index + 1}`}
                                        />
                                    ))}
                                </div>

                                <p
                                    className={`otp-timer ${
                                        timeLeft === 0 ? "expired" : ""
                                    }`}
                                    aria-live="polite"
                                >
                                    {timeLeft > 0
                                        ? `${minutes}:${seconds}`
                                        : "OTP expired"}
                                </p>

                                {error && (
                                    <p className="login-error">{error}</p>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading || timeLeft <= 0}
                                    className="login-button"
                                >
                                    {loading ? "Verifying..." : "Continue"}
                                </button>

                                {timeLeft <= 0 && (
                                    <button
                                        type="button"
                                        onClick={requestOtp}
                                        disabled={loading}
                                        className="resend-button"
                                    >
                                        {loading ? "Requesting..." : "Resend OTP"}
                                    </button>
                                )}
                            </form>
                        </>
                    )}

                    {/* New user profile screen */}
                    {step === "profile" && (
                        <>
                            <h1 className="profile-heading">
                                Complete your profile
                            </h1>

                            <p className="profile-description">
                                Your phone number is verified. Please enter
                                your name and email to continue.
                            </p>

                            <div className="verified-phone">
                                +91 {mobile}
                                <span>Verified</span>
                            </div>

                            <form onSubmit={handleProfileSubmit}>
                                <label
                                    className="profile-label"
                                    htmlFor="profile-name"
                                >
                                    Full name
                                </label>

                                <input
                                    id="profile-name"
                                    type="text"
                                    autoComplete="name"
                                    value={name}
                                    onChange={(e) => {
                                        setName(e.target.value);
                                        setError("");
                                    }}
                                    placeholder="Enter your full name"
                                    className="profile-input profile-name-input"
                                    required
                                />

                                <label
                                    className="profile-label"
                                    htmlFor="profile-email"
                                >
                                    Email address
                                </label>

                                <input
                                    id="profile-email"
                                    type="email"
                                    autoComplete="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        setError("");
                                    }}
                                    placeholder="Enter your email address"
                                    className="profile-input"
                                    required
                                />

                                {error && (
                                    <p className="login-error">{error}</p>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="login-button profile-button"
                                >
                                    {loading ? "Saving..." : "Continue"}
                                </button>
                            </form>
                        </>
                    )}

                    <p className="login-terms">
                        By clicking Continue, you agree to subscribe to
                        NoBroker services, including updates and communications
                        as per our{" "}
                        <span>Terms &amp; Conditions.</span>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;
