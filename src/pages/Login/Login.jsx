import React, { useState } from "react";
import "./Login.css";
import logo from "../../assets/logo.png";
import { auth, db, logout, signin, signup } from "../../firebase";
import netflix_spinner from "../../assets/netflix_spinner.gif"

const Login = () => {
  const [signState, setSetsignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const userAuthHandler = async (event) => {
    event.preventDefault();
    setLoading(true);
    if (signState === "Sign In") {
      await signin(email, password);
    } else {
      await signup(name, email, password);
    }
    setLoading(false);
  };

  return (

    loading ? <div className="login-spinner">
      <img src={netflix_spinner} alt="netflix_spinner" />
    </div> :

    <div className="login">
      <img src={logo} className="logo" alt="login-logo" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form>
          {signState === "Sign Up" ? (<input type="text" value={name} placeholder="Your name" onChange={(e) => { setName(e.target.value); }} />) : (<></>)}
          <input type="email" value={email} placeholder="Email" onChange={(e) => { setEmail(e.target.value); }} />
          <input type="password" value={password} placeholder="Password" onChange={(e) => { setPassword(e.target.value); }} />
          <button onClick={userAuthHandler} type="submit">{signState}</button>
          <div className="form-help">
            <div className="remember"><input type="checkbox" /><label htmlFor="">Remember Me</label></div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form-switch">
          {signState === "Sign Up" ? (
            <p>Already have account? <span onClick={() => { setSetsignState("Sign In"); }}>Sign In Now</span></p>
          ) : (
            <p>New to Netflix? <span onClick={() => { setSetsignState("Sign Up"); }}>Sign Up Now</span></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;


