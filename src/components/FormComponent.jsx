import React, { useState } from "react";
import "../index.css";

const FormComponent = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    description: "",
  });
  const [cards, setCards] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setCards([...cards, formData]);
    setFormData({ name: "", email: "", description: "" });
  };

  return (
    <div className="form-wrapper">
      <form onSubmit={handleSubmit}>
        <h2>Submit Your Mess Feedback</h2>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea>
        <button type="submit">Submit</button>
      </form>

      <div className="submitted-cards">
        {cards.map((entry, i) => (
          <div key={i} className="form-card">
            <h4>{entry.name}</h4>
            <p>{entry.email}</p>
            <p>{entry.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FormComponent;
