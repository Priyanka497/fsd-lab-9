import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message cannot be empty";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
    } else {
      setErrors({});
      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        message: ""
      });
    }
  };

  return (
    <div className="container">
      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit} noValidate>
        
        {/* Name */}
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          aria-describedby={errors.name ? "nameError" : null}
          aria-invalid={errors.name ? "true" : "false"}
        />
        {errors.name && (
          <div
            id="nameError"
            className="error"
            role="alert"
            aria-live="assertive"
          >
            {errors.name}
          </div>
        )}

        {/* Email */}
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          aria-describedby={errors.email ? "emailError" : null}
          aria-invalid={errors.email ? "true" : "false"}
        />
        {errors.email && (
          <div
            id="emailError"
            className="error"
            role="alert"
            aria-live="assertive"
          >
            {errors.email}
          </div>
        )}

        {/* Message */}
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          aria-describedby={errors.message ? "messageError" : null}
          aria-invalid={errors.message ? "true" : "false"}
        ></textarea>
        {errors.message && (
          <div
            id="messageError"
            className="error"
            role="alert"
            aria-live="assertive"
          >
            {errors.message}
          </div>
        )}

        <button type="submit">Send Message</button>
      </form>

      {/* Success message with ARIA */}
      {submitted && (
        <div
          className="success"
          role="status"
          aria-live="polite"
        >
          ✅ Message sent successfully!
        </div>
      )}
    </div>
  );
}

export default App;