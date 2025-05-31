'use client'
import React, {useState} from 'react';
import {sendmail} from '@/api/mail';
import SimpleHeader from "@/components/SimpleHeader/SimpleHeader";
import {Footer} from "@/components/Footer/Footer";
import {keycloak} from "@/auth/keycloak";

interface FormEvent extends React.FormEvent<HTMLFormElement> {
}

export default function Contact() {

    let [mail, setMail] = useState({name: '', sender: '', subject: '', body: ''});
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
            <div className="about min-h-screen flex flex-col">
                <SimpleHeader/>
                <div className="container mx-auto p-4">
                    <h1 className="text-6xl font-bold mb-6">Kontakt</h1>
                    <p className="mb-8 text-2xl">
                        Westfälische Hochschule <br/>
                        Standort Bocholt <br/>
                        Fachbereich Wirtschaft und Informationstechnik <br/>
                        Münsterstr. 265 <br/>
                        DE-46397 Bocholt <br/>
                        E-Mail:{" "}
                        <a className={"underline"} href={"mailto:dinaopt@w-hs.de"}>
                            dinaopt@w-hs.de
                        </a>{" "}
                        <br/>
                        Homepage:{" "}
                        <a className="underline"
                           href={"https://www.w-hs.de/win/forschungsprojekt-dinaopt4kmu/ueber-das-projekt/"}>
                            www.dinaopt.w-hs.de
                        </a>
                    </p>
                    <form onSubmit={handleSubmit}>
                        <h2 className="text-5xl font-bold mb-4">Kontaktformular</h2>
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                Name
                            </label>
                            <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={mail?.name}
                                    onChange={(e) => setMail({...mail, name: e.target.value})}
                                    className="mt-1 p-2 w-1/2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                Absender-E-Mail
                            </label>
                            <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={mail.sender}
                                    onChange={(e) => setMail({...mail, sender: e.target.value})}
                                    className="mt-1 p-2 w-1/2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                                Betreff
                            </label>
                            <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={mail.subject}
                                    onChange={(e) => setMail({...mail, subject: e.target.value})}
                                    className="mt-1 p-2 w-1/2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                                Nachricht
                            </label>
                            <textarea
                                    id="message"
                                    name="message"
                                    value={mail.body}
                                    onChange={(e) => setMail({...mail, body: e.target.value})}
                                    className="mt-1 p-2 w-1/2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 h-80 resize-none"
                            />
                        </div>
                        <button
                                type="submit"
                                className="hover:!bg-[var(--wilam-darker-green)] text-white font-bold py-2 px-4 rounded "
                                style={{backgroundColor: "var(--wilma-green)"}}
                        >
                            Senden
                        </button>
                        {isSubmitting && <p>Deine Nachricht wird gesendet...</p>}
                        {message && error ? <p className="text-red-500">{message}</p> :
                                <p className="text-green-500">{message}</p>}
                    </form>
                </div>
                <Footer/>
            </div>)
};