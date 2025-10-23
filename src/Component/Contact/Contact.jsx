import React from "react";
import "./Contact.css";
import { useState } from "react";
import msg_icon from "../../assets/msg-icon.png";
import mail_icon from "../../assets/mail-icon.png";
import phone_icon from "../../assets/phone-icon.png";
import location_icon from "../../assets/location-icon.png";
import white_arrow from "../../assets/white-arrow.png";

const Contact = () => {
  // State management
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(""); // New state for status message
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  // Form submission handler
  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("Sending..."); // Set sending status

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: accessKey, // Replace with your actual key
          ...formData,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus("Message sent successfully!"); // Set success status
        setFormData({ name: "", phone: "", message: "" }); // Reset form
        // Optional: Clear success message after 5 seconds
        setTimeout(() => {
          setSubmitStatus("");
        }, 5000);
      } else {
        setSubmitStatus("Failed to send message. Please try again.");
      }
    } catch (error) {
      setSubmitStatus("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Input change handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="contact">
      <div className="contact-col">
        <h3>
          Send us a message <img src={msg_icon} alt=""></img>
        </h3>
        <p>
          Feel free to reach out through contact form or find our contact
          information below. Your feedback, questions, and suggestions are
          important to us as we strive to provide exceptional service to our
          university community.
        </p>
        <ul>
          <li>
            <img src={mail_icon} alt="" />
            Contact@GretaStack.dev
          </li>
          <li>
            <img src={phone_icon} alt="" />
            +1 111-111-1111
          </li>
          <li>
            <img src={location_icon} alt="" />
            Massachusetts Ave,Cambridge <br /> Ma 00000, United States
          </li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={handleSubmit}>
          <label>Your name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your mobile number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <label>Write your messages here</label>
          <textarea
            name="message"
            rows="6"
            placeholder="Enter your message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button
            type="submit"
            className="btn dark-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Submit now"}{" "}
            <img src={white_arrow} alt="" />
          </button>
        </form>
        {/* Display status messages */}
        <span
          className={`status-message ${
            submitStatus.includes("successfully") ? "success" : ""
          }`}
        >
          {submitStatus}
        </span>
      </div>
    </div>
  );
};

export default Contact;
