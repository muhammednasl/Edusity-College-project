import React from "react";
import "./Contact.css";
import msg_1 from "../../assets/msg-icon.png";
import mail_1 from "../../assets/mail-icon.png";
import phone_1 from "../../assets/phone-icon.png";
import location_1 from "../../assets/location-icon.png";
import white_arrow from "../../assets/white-arrow.png";

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "c6b2ced4-d085-4eca-b9b2-36cc93cecea7");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const res = await response.json();

    if (res.success) {
      setResult("Form Submitted Successfully", res);
      event.target.reset();
    } else {
      console.log("Error", res);
      setResult(res.message);
    }
  };
  return (
    <div className="contact">
      <div className="contact-col">
        <h3>
          Send us a message <img src={msg_1} alt="" />
        </h3>
        <p>
          Feel free to reach out through contact from or find our contact
          information below.Your feedback, questions, and suggestions are
          important to us as we strive to provide exceptional service to our
          university community.
        </p>
        <ul>
          <li>
            <img src={mail_1} alt="" />
            muhammednaslc@gmail.com
          </li>
          <li>
            <img src={phone_1} alt="" />
            +1 123-456-7890
          </li>
          <li>
            <img src={location_1} alt="" /> 77 Massachusetts Ave, cambridge{" "}
            <br /> MA 12034, united States
          </li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label>Your name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your mobile number"
            required
          />
          <label>Write your messages here</label>
          <textarea
            name="message"
            rows="6"
            placeholder="Enter your message"
            required
          ></textarea>
          <button type="submit" className="btn dark-btn">
            Submit now <img src={white_arrow} alt="" />
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contact;
