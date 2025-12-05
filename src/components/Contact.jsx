import "./Contact.css";
import { useState } from "react";

function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

    const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        const response = await fetch("http://localhost:5000/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });
        const data = await response.json();
        alert(data.message);
    };

    return (
        <section id="contact">
            <div className="background-shapes"></div>

            <div id="contact-box">
                <h1>Contact Us</h1>
                <p className="intro">
                    We're here to help! Fill the form below and we'll get back to you.
                </p>

                <form onSubmit={handleSubmit} id="contact-form">
                    <input type="text" name="name" placeholder="Your Name" required onChange={handleChange}/>
                    <input type="email" name="email" placeholder="Your Email" required onChange={handleChange}/>
                    <input type="text" name="phone" placeholder="Phone (optional)" onChange={handleChange}/>
                    <textarea name="message" placeholder="Your Message" rows="5" required onChange={handleChange}></textarea>
                    <button type="submit">Send Message</button>
                </form>
            </div>
        </section>
    );
}

export default Contact;
