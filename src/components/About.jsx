import "./About.css";

function About() {
    return (
        <section id="about">
            <div className="background-shapes"></div>

            <div id="about-box">
                <h1>About Us</h1>
                <p className="intro">
                    Welcome to <span>Hotel-Booking</span>! We are committed to providing the best hotel experiences worldwide.
                </p>

                <div className="content">
                    <p>
                        <strong>Our Mission:</strong> To make your travel seamless and luxurious. We partner with top hotels globally to offer exclusive deals and services.
                    </p>

                    <p>
                        <strong>Our Services:</strong> Business trips, family vacations, or romantic getaways – we ensure personalized recommendations and hassle-free booking.
                    </p>

                    <p>
                        <strong>Customer Satisfaction:</strong> Our team works 24/7 to make the booking process easy, secure, and reliable.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default About;
