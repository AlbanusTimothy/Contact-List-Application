
import { useState } from "react";

const ContactForm = ({ existingContact = {}, updateCallback }) => {
    const [firstName, setFirstName] = useState(existingContact.firstName || "");
    const [lastName, setLastName] = useState(existingContact.lastName || "");
    const [email, setEmail] = useState(existingContact.email || "");

    const updating = Object.entries(existingContact).length !== 0;

    const onSubmit = async (e) => {
        e.preventDefault();

        const data = {
            firstName,
            lastName,
            email
        };

        const url = updating
            ? `http://127.0.0.1:5000/update_contact/${existingContact.id}`
            : "http://127.0.0.1:5000/create_contacts";

        const options = {
            method: updating ? "PATCH" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        };

        try {
            const response = await fetch(url, options);

            if (!response.ok) {
                throw new Error("Failed to save contact");
            }

            updateCallback();

            setFirstName("");
            setLastName("");
            setEmail("");

            alert(updating
                ? "Contact updated successfully!"
                : "Contact created successfully!"
            );

        } catch (error) {
            console.error("Error saving contact:", error);
            alert("Error saving contact. Please try again.");
        }
    };

    return (
        <form onSubmit={onSubmit}>
            <div>
                <label htmlFor="FirstName">First Name</label>
                <input
                    type="text"
                    id="FirstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                />
            </div>

            <div>
                <label htmlFor="LastName">Last Name</label>
                <input
                    type="text"
                    id="LastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                />
            </div>

            <div>
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <button type="submit">
                {updating ? "Update Contact" : "Create Contact"}
            </button>
        </form>
    );
};

export default ContactForm;
