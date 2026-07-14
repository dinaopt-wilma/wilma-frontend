'use client'
import React, {FormEvent, useState} from 'react';
import {sendmail} from '@/api/mail'
import {Footer} from "@/components/Footer/Footer";
import {keycloak} from "@/auth/keycloak";
import "@/app/contact/styles.css"
import {Header} from "@/components/Header/Header";
import {useApiCall} from "@/hooks/useApiCall";

export default function Contact() {
    const [mail, setMail] = useState({name: '', sender: '', subject: '', body: ''});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState(false);
    const call = useApiCall();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        const validationErrors: string[] = [];
        if (!mail?.name.trim()) {
            validationErrors.push('Name darf nicht leer sein');
        }
        if (!mail.sender.trim()) {
            validationErrors.push('E-Mail darf nicht leer sein');
        }
        if (!mail.subject.trim()) {
            validationErrors.push('Betreff darf nicht leer sein');
        }
        if (!mail.body.trim()) {
            validationErrors.push('Nachricht darf nicht leer sein');
        }

        if (validationErrors.length > 0) {
            setMessage(validationErrors.join('\n'));
            setError(true);
            setTimeout(() => {
                setMessage('');
                setError(false);
            }, 4000);
            return;
        }

        setIsSubmitting(true);
        setMessage('');

        const res = await call(() => sendmail(mail, keycloak.token ?? ''), 'Nachricht senden');
        setIsSubmitting(false);

        if (!res.ok) {
            setError(true);
            return;
        }

        setError(false);
        setMessage('Nachricht erfolgreich gesendet');
        setMail({name: '', sender: '', subject: '', body: ''});

        setTimeout(() => {
            setMessage('');
        }, 4000);
    };


    return (
            <div className="contact-page">
                <Header simple/>
                <div className="contact-container">
                    <div className={"contact-info"}>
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
                    </div>
                    <div className={"flex-spacer"}/>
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
                        {isSubmitting && <p>Nachricht wird gesendet...</p>}
                        <p className={error ? 'error' : 'success'}>
                            {message.split('\n').map((msg, index) => (
                                    <span key={index}>{msg}<br/></span>
                            ))}
                        </p>
                    </form>
                </div>
                <Footer/>
            </div>
    )
};