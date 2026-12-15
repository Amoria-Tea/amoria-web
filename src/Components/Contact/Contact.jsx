import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import bobas from "../SiteImg/bulk order bbt.png";
import "./ContactUs.css";
import ContactConfirmation from "./ContactConfirmation";
import { AnimatePresence } from "framer-motion";
//api

// Google reCAPTCHA v2 ("I'm not a robot") site key. This is the public key;
// set it in .env / the host's build settings as REACT_APP_RECAPTCHA_SITE_KEY.
const RECAPTCHA_SITE_KEY = import.meta.env.REACT_APP_RECAPTCHA_SITE_KEY;

export const Contact = () => {
  const [subject, setSubject] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState("");
  const [messageOptional, setMessageOptional] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const sent = () => {
    setEmailSent(!emailSent);
  };

  //fetch
  const form = useRef();

  // --- reCAPTCHA ---
  const captchaBox = useRef(null);
  const captchaWidgetId = useRef(null);
  const [captchaError, setCaptchaError] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);

  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY) {
      console.warn(
        "REACT_APP_RECAPTCHA_SITE_KEY is not set: the contact form has no captcha."
      );
      return;
    }

    const renderWidget = () => {
      // childElementCount guard avoids a double render (e.g. React StrictMode)
      if (captchaBox.current && captchaBox.current.childElementCount === 0) {
        captchaWidgetId.current = window.grecaptcha.render(captchaBox.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          callback: () => setCaptchaError(false),
        });
      }
    };

    if (window.grecaptcha && window.grecaptcha.render) {
      renderWidget();
      return;
    }

    window.onRecaptchaLoad = renderWidget;
    if (!document.getElementById("recaptcha-script")) {
      const script = document.createElement("script");
      script.id = "recaptcha-script";
      script.src =
        "https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit";
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }
  }, []);

  // A reCAPTCHA token is single-use, so clear the widget after every attempt.
  const resetCaptcha = () => {
    if (RECAPTCHA_SITE_KEY && window.grecaptcha) {
      window.grecaptcha.reset(captchaWidgetId.current);
    }
  };

  const sendEmails = (e) => {
    e.preventDefault();

    // Block submit until the captcha has been completed. The token is also
    // sent along as "g-recaptcha-response" (the widget adds it to the form),
    // which EmailJS verifies server-side once reCAPTCHA is enabled there.
    if (RECAPTCHA_SITE_KEY) {
      const token = window.grecaptcha
        ? window.grecaptcha.getResponse(captchaWidgetId.current)
        : "";
      if (!token) {
        setCaptchaError(true);
        return;
      }
    }

    setShowErrorModal(false);
    // send email to mike@amoriatea.com
    emailjs
    .sendForm(
        "email-confirmation",
        "template_fcln5dn",
        form.current,
        "EOzFT-eo3WR3e7NyL"
      )
      .then(
        (result) => {
          setEmailSent(true);
          setShowModal(true);
          setEmailSent(true);
          setName("");
          setEmail("");
          setPhone("");
          setMessage("");
          setLocation("");
          setGuests("");
          setMessageOptional("");
          resetCaptcha();
        },
        (error) => {
          console.log(error);
          setShowErrorModal(true);
          resetCaptcha();
        }
      );
  };

  return (
    <div class="flex justify-center">
      <div class="max-w-screen-2xl mt-6">
        <div id="background_bulkorder">
          <div class="backgroundbubbleanimation flex justify-center">
            <h1 class="text-center absolute text-2xl sm:text-4xl font-semibold poppin_contact sm:top-80 text-gray-600">
              {" "}
              INTERESTED IN HAVING <br /> AMORIA AT YOUR EVENT?{" "}
            </h1>
            <img
              src={bobas}
              class="threebobas relative top-24 sm:top-52"
              alt="three bobas"
            />
          </div>
        </div>
        <p class="mt-24 sm:mt-52 text-center px-20 font-normal sm:text-2xl text-gray-500 poppin_contact">
          We offer on-site catering and large delivery! For more information on
          catering, fill out this form and we’ll be in touch soon!
        </p>
        <div class="grid mt-4 px-4">
          <form
            class="space-y-4 shadow-lg p-4 sm:p-6 m-8 rounded-lg min-w-2xl"
            onSubmit={sendEmails}
            ref={form}
          >
            <div>
              <label class="sr-only" for="Name">
                Name
              </label>
              <input
                class="w-full rounded-lg shadow-md p-3 text-sm border-2 border-gray-100"
                pattern="^[A-Za-z]+(?:\s[A-Za-z]+)*$"
                placeholder="Name*"
                type="text"
                id="name"
                name="from_name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label class="sr-only" for="email">
                Email
              </label>
              <input
                class="w-full rounded-lg shadow-md p-3 text-sm border-2 border-gray-100"
                placeholder="Email address*"
                type="email"
                id="to_email"
                pattern="^\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b$"
                name="to_email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label class="sr-only" for="phone">
                Phone
              </label>
              <input
                class="w-full rounded-lg shadow-md p-3 text-sm border-2 border-gray-100"
                placeholder="Phone Number*"
                type="tel"
                id="phone"
                pattern="^\+?\d{1,3}[- ]?\d{3,4}[- ]?\d{4}$"
                name="reply_to_number"
                value={phone}
                required
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div>
              <label class="sr-only" for="phone">
                Location
              </label>
              <input
                class="w-full rounded-lg shadow-md p-3 text-sm border-2 border-gray-100"
                placeholder="Location*"
                type="text"
                id="location"
                required
                name="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div>
              <label class="sr-only" for="guests">
                Number of guests
              </label>
              <input
                class="w-full rounded-lg shadow-md p-3 text-sm border-2 border-gray-100"
                placeholder="Number of guests* (70 guest minimum)"
                type="number"
                id="guests"
                name="guests"
                min="70"
                step="1"
                required
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                onInvalid={(e) =>
                  e.target.setCustomValidity(
                    "We have a 70 guest minimum for catering."
                  )
                }
                onInput={(e) => e.target.setCustomValidity("")}
              />
            </div>

            <div>
              <label class="sr-only" for="Subject">
                Subject
              </label>
              <input
                class="w-full rounded-lg shadow-md p-3 text-sm border-2 border-gray-100"
                placeholder="Subject / Type of event*"
                type="text"
                id="subject"
                name="from_subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div>
              <label class="sr-only" for="message">
                Message
              </label>

              <textarea
                class="w-full rounded-lg shadow-md p-3 text-sm border-2 border-gray-100 resize-none"
                placeholder="Please indicate desired event date, time, and location.*"
                rows="8"
                id="message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
            </div>

            <div>
              <label class="sr-only" for="message">
                Message
              </label>

              <textarea
                class="w-full rounded-lg shadow-md p-3 text-sm border-2 border-gray-100 resize-none"
                placeholder="Questions and specific request."
                rows="9"
                id="questions_comments"
                name="questions_comments"
                value={messageOptional}
                onChange={(e) => setMessageOptional(e.target.value)}
              ></textarea>
            </div>

            {RECAPTCHA_SITE_KEY && (
              <div class="flex flex-col items-end">
                <div ref={captchaBox}></div>
                {captchaError && (
                  <p class="text-sm text-red-500 mt-2" role="alert">
                    Please confirm you're not a robot.
                  </p>
                )}
              </div>
            )}

            <div class="mt-4 p-2 flex justify-end">
              <button type="submit" className="rounded-md p-2">
                <span onSubmit={sent} className="ContactConfirm">
                  {emailSent ? "Sent" : "Submit"}
                </span>
              </button>
            </div>
          </form>
          <AnimatePresence>
            {showModal && <ContactConfirmation setShowModal={setShowModal} />}
            {showErrorModal && (
              <ContactConfirmation setShowModal={setShowErrorModal}>
                Oops. Technical Difficulties :') Please send an email to{" "}
                <a class="underline" href="mailto:mike@amoriatea.com">
                  mike@amoriatea.com
                </a>{" "}
                and we'll get to your catering request ASAP!
              </ContactConfirmation>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Contact;
