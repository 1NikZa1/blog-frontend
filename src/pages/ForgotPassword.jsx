import { useState, useRef } from "react";
import userService from "../services/userService.js";
import toast from "react-hot-toast";
import Spinner from "../components/Spinner.jsx";
import './styles/Login.css';

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const formRef = useRef();

    async function handleSubmit(e) {
        e.preventDefault();
        setIsLoading(true);

        try {
            await userService.forgotPassword(email);
            toast.success("Password reset link has been sent to your email");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <section className="login-page">
            <div className="login-wrapper">
                {isLoading && <Spinner />}

                <header className="login-title">
                    <h2>Restore Password</h2>
                </header>

                <form ref={formRef} className="login-form" onSubmit={handleSubmit}>
                    <div className="login-fields">
                        <div className="login-field">
                            <label htmlFor={'email'}>Email address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                            />
                        </div>
                    </div>

                    <div className="login-submit">
                        <button type="submit">Send reset link</button>
                    </div>
                </form>
            </div>
        </section>
    );
}

export default ForgotPassword;
