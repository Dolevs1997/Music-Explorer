import styles from "./Register.module.css";
import { Link, useNavigate } from "react-router";
import Button from "../../components/Button/Button";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import BackgroundMusic from "../../components/BackgroundMusic";
import countryList from "react-select-country-list";
import EyeIconPassword from "../../components/EyeIconPassword/EyeIconPassword";
import { NavDropdown } from "react-bootstrap";
// const SERVER_URL = import.meta.env.VITE_SERVER_URL;
function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [specialChar, setSpecialChar] = useState(false);
  const [numberChar, setNumberChar] = useState(false);
  const [upperChar, setUpperChar] = useState(false);
  const [lowerChar, setLowerChar] = useState(false);
  const [minLength, setMinLength] = useState(false);
  const [countryShortName, setCountryShortName] = useState("");
  const [countryFullName, setCountryFullName] = useState("");
  const options = countryList().getData();
  const selectedCountryLabel = options.find(
    (option) => option.value === countryShortName,
  )?.label;
  console.log("selected country label: ", selectedCountryLabel);
  console.log("selected country short: ", countryShortName);
  const handleRegisteration = async (e) => {
    e.preventDefault();
    if (!email || !password || !confirmPassword || !countryShortName) {
      toast.error("Please fill in all fields");
      return;
    } else if (password.length < 6) {
      toast.error("Password must be at least 8 characters long");
      return;
    } else if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    const payload = {
      email: email,
      password: password,
      country: {
        shortName: countryShortName,
        fullName: countryFullName,
      },
    };

    try {
      await axios.post(`/auth/register`, payload);
      toast.success("Registration successful! Redirecting to login...");
      setTimeout(() => {
        alert("a link has been sent you your email, verify your email address");
        navigate("/login");
      }, 2000);
    } catch (error) {
      const status = error.response?.status;
      if (status === 409) {
        toast.error("User already exists! Please login.");
      } else if (status === 400) {
        toast.error("Bad request! Please check your input.");
      } else toast.error("Registration failed! Please try again.");
    }
  };
  return (
    <>
      <BackgroundMusic />
      <form className={styles.registerForm}>
        <h2>Register</h2>

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label htmlFor="country">Country</label>
        <NavDropdown
          className="settingsInput"
          title={selectedCountryLabel || "Select a country"}
          value={countryShortName}
          onSelect={(countryCode) => {
            const selectedCountry = options.find(
              (opt) => opt.value === countryCode,
            );
            if (selectedCountry) {
              setCountryShortName(selectedCountry.value);
              setCountryFullName(selectedCountry.label);
            }
          }}
        >
          {options.map((option) => (
            <NavDropdown.Item key={option.value} eventKey={option.value}>
              {option.label}
            </NavDropdown.Item>
          ))}
        </NavDropdown>
        <label htmlFor="password">Password:</label>
        <div className="passwordInputContainer">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              const pwd = e.target.value;
              setSpecialChar(/[^A-Za-z0-9]/.test(pwd));
              setNumberChar(/\d/.test(pwd));
              setUpperChar(/[A-Z]/.test(pwd));
              setLowerChar(/[a-z]/.test(pwd));
              setMinLength(pwd.length >= 6);
            }}
            required
          />
          <EyeIconPassword
            size={20}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
          />
        </div>
        <label htmlFor="confirm-password">Confirm Password:</label>
        <div className="passwordInputContainer">
          <input
            type={showConfirmNewPassword ? "text" : "password"}
            id="confirm-password"
            name="confirm-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <EyeIconPassword
            size={20}
            showPassword={showConfirmNewPassword}
            setShowPassword={setShowConfirmNewPassword}
          />
        </div>
        <span> Password Requirements:</span>
        <ol>
          <li>
            Password must contain at least one uppercase letter{" "}
            {upperChar && "✅"}
          </li>

          <li>
            Password must contain at least one lowercase letter{" "}
            {lowerChar && "✅"}
          </li>

          <li>
            Password must contain at least one numeric character{" "}
            {numberChar && "✅"}
          </li>
          <li>
            Password must contain at least one special character{" "}
            {specialChar && "✅"}
          </li>
          <li>
            Password must be at least 6 characters long{minLength && "✅"}
          </li>
        </ol>
        <Link to="/login">
          <Button onClick={handleRegisteration} type="register">
            Register
          </Button>
        </Link>

        <p>
          Already have an account?{" "}
          <Link to="/login" className="link">
            Login here
          </Link>
        </p>
      </form>
    </>
  );
}

export default Register;
