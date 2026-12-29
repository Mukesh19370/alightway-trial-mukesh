import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

function EnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    budget: ""
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));

    setError("");
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mobilePattern = /^[6-9][0-9]{9}$/;

    if (!formData.name.trim() || !formData.phone || !formData.budget) {
      setError("All fields are required.");
      return;
    }

    if (!mobilePattern.test(formData.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setError("");
    setMessage("Validation successful. Submission service is not connected yet.");
  };

  return (
    <section className="enquiry-section" id="enquiry">
      <div className="enquiry-content">
        <p className="enquiry-label">GET IN TOUCH</p>

        <h2>Your Dream Plot Awaits.</h2>

        <p>
          Interested in owning a residential plot?
          Fill out the enquiry form to know more.
        </p>

        <ul>
          <li>
            <FaCheckCircle />
            Premium Residential Plots
          </li>

          <li>
            <FaCheckCircle />
            Prime Location in Lucknow
          </li>

          <li>
            <FaCheckCircle />
            Schedule a Site Visit
          </li>
        </ul>
      </div>

      <div className="enquiry-card">
        <h2>Enquire Now</h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Mobile Number</label>

            <input
              type="tel"
              id="phone"
              name="phone"
              inputMode="numeric"
              placeholder="Enter 10-digit mobile number"
              maxLength={10}
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="budget">Select Budget</label>

            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              required
            >
              <option value="">Select your budget</option>
              <option value="Below 25 Lakhs">
                Below ₹25 Lakhs
              </option>
              <option value="25-35 Lakhs">
                ₹25 - ₹35 Lakhs
              </option>
              <option value="35-50 Lakhs">
                ₹35 - ₹50 Lakhs
              </option>
              <option value="Above 50 Lakhs">
                Above ₹50 Lakhs
              </option>
            </select>
          </div>

          {error && (
            <p className="form-error" role="alert">{error}</p>
          )}

          {message && (
            <p className="form-message" role="status">{message}</p>
          )}

          <button type="submit" className="submit-btn">
            Submit Enquiry
          </button>
        </form>
      </div>
    </section>
  );
}

export default EnquiryForm;