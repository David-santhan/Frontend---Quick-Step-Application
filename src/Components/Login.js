import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import AccountCircle from '@mui/icons-material/AccountCircle';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import { borderRadius, height, padding, width } from '@mui/system';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import CircularProgress from '@mui/material/CircularProgress';
import CryptoJS from "crypto-js";
import { Modal } from 'react-bootstrap';
import { Form, Alert } from "react-bootstrap";


function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({ username: false, password: false });
  const [showForgotPassword,setShowForgotPassword] = useState(false)
  const navigate = useNavigate();
  const SECRET_KEY = "kqeowdjsbnjqbsiudqbvwjdbuqwgbdjs sjd sjdsouddinqoiewhdoiwndoiqwhdklnskldjshDJNDWHQDUWBDKJsbd"; // Use a strong secret key (keep this secure)
  const [email, setEmail] = useState("");
    const [enteredOTP, setEnteredOTP] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [otpSent, setOtpSent] = useState(false);
    const [verified, setVerified] = useState(false);
    const [message, setMessage] = useState("");
    const [messageColor, setMessageColor] = useState("black");
    const [confirmPassword,setConfirmPassword] = useState("");

  const handleChange = (e) => {
      setEmail(e.target.value);
  };

  // Send OTP API call
  const sendOtp = async (e) => {
    e.preventDefault();
    if (!email) {
        alert("Please enter an email");
        return;
    }

    try {
        const response = await fetch("http://localhost:9481/send-otp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email }),
        });

        const data = await response.json();
        if (response.ok) {
            setOtpSent(true);
            setMessage("OTP sent successfully!");
            setMessageColor("green");
        } else {
            setOtpSent(false);
            setMessage(data.error);
            setMessageColor("red");
        }
    } catch (error) {
        setOtpSent(false);
        setMessage("Failed to send OTP");
        setMessageColor("red");
    }
};

// Verify OTP API call
const verifyOtp = async (e) => {
  e.preventDefault();
  if (!enteredOTP) {
      alert("Please enter OTP");
      return;
  }

  try {
      const response = await fetch("http://localhost:9481/verify-otp", {
          method: "POST",
          headers: {
              "Content-Type": "application/json",
          },
          body: JSON.stringify({
              email: email, // Ensure the email is being sent
              otp: enteredOTP, // Ensure the entered OTP is being sent
          }),
      });

      const data = await response.json();
      if (response.ok) {
          setVerified(true);
          setMessage("OTP verified! You can now reset your password.");
          setMessageColor("green");
      } else {
          setVerified(false);
          setMessage(data.error);
          setMessageColor("red");
      }
  } catch (error) {
      setVerified(false);
      setMessage("Failed to verify OTP");
      setMessageColor("red");
  }
};


// Reset password API call
const resetPassword = async (e) => {
  e.preventDefault();

  if (!newPassword || !confirmPassword) {
      alert("Please fill in all fields");
      return;
  }

  if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
  }

  try {
      const response = await fetch("http://localhost:9481/reset-password", {
          method: "POST",
          headers: {
              "Content-Type": "application/json",
          },
          body: JSON.stringify({
              email: email,           // Ensure email is passed
              otp: enteredOTP,        // Ensure OTP is passed
              newPassword: newPassword,  // Ensure newPassword is passed
          }),
      });

      const data = await response.json();
      if (response.ok) {
          setMessage("Password reset successful!");
          setMessageColor("green");
      } else {
          setMessage(data.error || "Failed to reset password");
          setMessageColor("red");
      }
  } catch (error) {
      setMessage("Error during password reset");
      setMessageColor("red");
  }
};

  const handleLogin = async () => {
    if (!username || !password) {
      setError({
        username: !username,
        password: !password,
      });
      return;
    }
  
    try {
      console.log("Sending login request:", { email: username, password });
  
      const response = await axios.post("http://localhost:9481/login", {
        email: username,
        password,
      });
  
      console.log("Login Success:", response.data);
  
      const { usertype, _id } = response.data;
  
      // Encrypt data
      const encryptedUserId = CryptoJS.AES.encrypt(_id, SECRET_KEY).toString();
  
      // Store in localStorage
      localStorage.setItem("userId", encryptedUserId);
  
      if (usertype === "Admin") {
        navigate("/adminhome");
      } else if (usertype === "Staff") {
        navigate("/staffhome");
      } else {
        navigate("/studenthome");
      }
    } catch (error) {
      console.error("Login Failed:", error.response?.data?.message);
      alert(error.response?.data?.message || "Something went wrong.");
    }
  };
  
  
  return (
    <div>

<center>
<Box
      style={{
        backgroundColor: "whitesmoke",
        width: "300px",
        padding: "5px",
        borderRadius: "20px",
        marginTop: "50px",
        height: "45vh",
      }}
      sx={{ "& > :not(style)": { m: 1 } }}
    >
      <img width="270px" src="./Images/logo.png" alt="Logo" />
      <hr />
      <FormControl variant="standard" error={error.username}>
        <Input
          style={{ width: "100%" }}
          placeholder="User Name"
          id="input-with-icon-adornment"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          startAdornment={
            <InputAdornment position="start">
              <AccountCircle />
            </InputAdornment>
          }
        />
        {error.username && (
          <span style={{ color: "red", fontSize: "12px" }}>
            Username is required
          </span>
        )}
      </FormControl>
      <br />
      <FormControl
        style={{ marginTop: "25px" }}
        variant="standard"
        error={error.password}
      >
        <Input
          style={{ width: "100%" }}
          type="password"
          placeholder="Password"
          id="input-with-icon-adornment"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          startAdornment={
            <InputAdornment position="start">
              <LockOpenIcon />
            </InputAdornment>
          }
        /> <br/>
        {error.password && (
          <span style={{ color: "red", fontSize: "12px" }}>
            Password is required
          </span>
        )}
        <a onMouseOut={(e)=>{{e.target.style.color="blue"}}} onMouseMove={(e)=>{{e.target.style.color="red"}}} onClick={()=>setShowForgotPassword(true)} style={{ fontSize: "small",color:"blue",fontWeight:"bold" }} >
          Forgot Password..?
        </a>
      </FormControl>
      <hr />
      <ButtonGroup orientation="horizontal" variant="text">
        <Button
          style={{
            backgroundColor: "darkgreen",
            color: "white",
            fontWeight: "bold",
            width: "200px",
          }}
          onClick={handleLogin}
        >
          Login
        </Button>
      </ButtonGroup>
    </Box>
</center>

<Modal size='sm' show={showForgotPassword} onHide={()=>setShowForgotPassword(false)}>
        <Modal.Header closeButton>
          <Modal.Title style={{fontWeight:"bold"}}>Forgot Password</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <center>
            <Form style={{ backgroundColor: "ButtonShadow", padding: "20px", borderRadius: "10px" }}>
                <Form.Group className="mb-3">
                    <Form.Label style={{ fontWeight: "bold" }}>Enter Email</Form.Label>
                    <Form.Control
                        type="email"
                        name="email"
                        value={email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                        style={{ padding: "10px" }}
                        disabled={otpSent} // Disable email input after OTP is sent
                    />
                </Form.Group>

                {!otpSent ? (
                    <Button variant="primary" type="submit" onClick={sendOtp}>
                        Send OTP
                    </Button>
                ) : (
                    <>
                        <hr />
                        <p style={{ color: messageColor }}>{message}</p>

                        {!verified && (
                            <div>
                                <Form.Group className="mb-3">
                                    <Form.Label style={{ fontWeight: "bold" }}>Enter OTP</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="enteredOTP"
                                        value={enteredOTP}
                                        onChange={(e) => setEnteredOTP(e.target.value)}
                                        placeholder="Enter OTP"
                                        required
                                    />
                                </Form.Group>

                                <Button variant="success" type="button" onClick={verifyOtp}>
                                    Verify OTP
                                </Button>
                            </div>
                        )}

{verified && (
    <>
        <hr />
        <h4>Reset Your Password</h4>
        <Form >
            <Form.Group className="mb-3">
                <Form.Label style={{ fontWeight: "bold" }}>New Password</Form.Label>
                <Form.Control
                    type="password"
                    name="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    required
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label style={{ fontWeight: "bold" }}>Confirm Password</Form.Label>
                <Form.Control
                    type="password"
                    name="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your new password"
                    required
                />
            </Form.Group>

            <Button onClick={resetPassword} variant="primary" type="button">
                Reset Password
            </Button>
        </Form>
    </>
)}

                    </>
                )}
            </Form>
        </center>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={()=>setShowForgotPassword(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default Login