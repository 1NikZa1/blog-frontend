import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import userService from "../services/userService.js";
import toast from "react-hot-toast";
import Spinner from "../components/Spinner.jsx";
import './styles/Login.css';

function ResetPassword() {
    const { token } = useParams();
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setIsLoading(true);

        try {
            await userService.resetPassword(token, password);
            toast.success("Password reset successfully");
            navigate("/login");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <section className="login-page">
            <div className="login-wrapper">
                {isLoading && <Spinner />}

                <header className="login-title">
                    <h2>Set New Password</h2>
                </header>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="login-fields">
                        <div className="login-field">
                            <label htmlFor={"email"}>New password</label>
                            <input
                                type="password"
                                required
                                minLength="5"
                                maxLength="30"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter new password"
                            />
                        </div>
                    </div>

                    <div className="login-submit">
                        <button type="submit">Reset password</button>
                    </div>
                </form>
            </div>
        </section>
    );
}

export default ResetPassword;
