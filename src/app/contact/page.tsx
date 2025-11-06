'use client'
import React, {useState} from 'react';
import {sendmail} from '@/api/mail';
import SimpleHeader from "@/components/SimpleHeader/SimpleHeader";
import {Footer} from "@/components/Footer/Footer";
import {keycloak} from "@/auth/keycloak";
import "@/app/contact/contact.css"

interface FormEvent extends React.FormEvent<HTMLFormElement> {
}

export default function Contact() {
    const [mail, setMail] = useState({name: '', sender: '', subject: '', body: ''});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // Basic validation
        const validationErrors: string[] = [];
        if (!mail?.name.trim()) {
            validationErrors.push('Name ist erforderlich');
        } else if (!mail.sender.trim()) {
            validationErrors.push('E-Mail ist erforderlich');
        } else if (!mail.subject.trim()) {
            validationErrors.push('Betreff ist erforderlich');
        } else if (!mail.body.trim()) {
            validationErrors.push('Nachricht ist erforderlich');
        }

        if (validationErrors.length > 0) {
            setMessage(validationErrors.join('\n'));
            return;
        }

        setIsSubmitting(true);
        setMessage('');

        try {
            await sendmail(mail, keycloak.token ?? '');
            setError(false);
            setMessage('Deine Nachricht wurde erfolgreich gesendet!');
            setMail({name: '', sender: '', subject: '', body: ''});
        } catch (error) {
            console.error(error);
            setError(true);
            setMessage('Beim Senden der Nachricht ist ein Fehler aufgetreten.');
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
            <div className="contact-page">
                <SimpleHeader/>
                <div className="contact-container container">
                    <h1>Kontakt</h1>
                    <p>
                        Westfälische Hochschule <br/>
                        Standort Bocholt <br/>
                        Fachbereich Wirtschaft und Informationstechnik <br/>
                        Münsterstr. 265 <br/>
                        DE-46397 Bocholt <br/>
                        E-Mail:{" "}
                        <a className={"contact-link"} href={"mailto:dinaopt@w-hs.de"}>
                            dinaopt@w-hs.de
                        </a>
                        <br/>
                        Homepage:{" "}
                        <a className={"contact-link"}
                           href={"https://www.w-hs.de/win/forschungsprojekt-dinaopt4kmu/ueber-das-projekt/"}>
                            www.dinaopt.w-hs.de
                        </a>
                    </p>
                    <form onSubmit={handleSubmit}>
                        <h1>Kontaktformular</h1>
                        <div className="section">
                            <label htmlFor="name">
                                Name
                            </label>
                            <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={mail?.name}
                                    onChange={(e) => setMail({...mail, name: e.target.value})}
                            />
                        </div>
                        <div className="section">
                            <label htmlFor="email">
                                Absender-E-Mail
                            </label>
                            <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={mail.sender}
                                    onChange={(e) => setMail({...mail, sender: e.target.value})}
                            />
                        </div>
                        <div className="section">
                            <label htmlFor="subject">
                                Betreff
                            </label>
                            <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={mail.subject}
                                    onChange={(e) => setMail({...mail, subject: e.target.value})}
                            />
                        </div>
                        <div className="section">
                            <label htmlFor="message">
                                Nachricht
                            </label>
                            <textarea
                                    id="message"
                                    name="message"
                                    value={mail.body}
                                    onChange={(e) => setMail({...mail, body: e.target.value})}
                            />
                        </div>
                        <button type="submit" className={"submit-btn"}>
                            Senden
                        </button>
                        {isSubmitting && <p>Deine Nachricht wird gesendet...</p>}
                        {message && error ? <p className="error">{message}</p> :
                                <p className="success">{message}</p>}
                    </form>
                </div>
                <Footer/>
            </div>)
};