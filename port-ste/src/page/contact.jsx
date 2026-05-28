import React from "react";
import "./contact.css";
import { ContactForm } from "../components/contact/formulaireContact";

export function Contact() {
    return (
        <div className="contact-container">
            <h2 className="contact-title">Me Contacter</h2>
            <div className="contact-formulaire">
                <ContactForm />
            </div>
        </div>
    );
}