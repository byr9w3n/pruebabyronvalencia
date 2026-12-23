import login_image from "../assets/images/Login.jpg";
import "./Login.css";

const Login = () => {

    return (
        <div className="login">
            <div className="login__image">
                <img src={login_image}/>
            </div>
            <div className="login__content">
                <div className="login__form">
                    <h1>Welcome</h1>
                    <form><input type="email" placeholder="Email" required/>
                        <input type="password" placeholder="Password" required/>
                        <a href="#" className="login__forgot">Forgot your password?</a>
                        <div className="login__buttons">
                            <button type="submit">Login</button>
                            <button type="button">Register</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login
