import React, { useState } from 'react';
import styles from './EmailConsentForm.module.css';

interface EmailConsentFormProps {
    onSubmit: (email: string) => void;
}

const EmailConsentForm: React.FC<EmailConsentFormProps> = ({ onSubmit }) => {
    const [email, setEmail] = useState('');
    const [isConsentChecked, setIsConsentChecked] = useState(false);
    const [error, setError] = useState('');

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        setError('');
    };

    const handleConsentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setIsConsentChecked(e.target.checked);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!email) {
            setError('Email is required');
            return;
        }
        if (!isConsentChecked) {
            setError('You must consent to continue');
            return;
        }
        onSubmit(email);
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <div>
                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={handleEmailChange}
                    required
                />
            </div>
            <div>
                <label>
                    <input
                        type="checkbox"
                        checked={isConsentChecked}
                        onChange={handleConsentChange}
                    />
                    I consent to the processing of my email
                </label>
            </div>
            {error && <p className={styles.error}>{error}</p>}
            <button type="submit">Submit</button>
        </form>
    );
};

export default EmailConsentForm;
