import React from 'react';
import '../components/style.css';
import'../components/mobile.css'; 
import logo1 from '../components/images/logo1.png'

const Form = () => {
  return (
    <div className="form-container">
      {/* Left side */}
      <div className="left-panel">
       <img src={logo1} alt="Better Market Logo" className="logo1" />
       <div className="description">
         <p>Say hello to global <br/>food and beverage<br/>producers and<br/>suppliers, all in one<br/>
        place</p>
       </div>
      </div>

      {/* Right side */}
      <div className="right-panel">
        <h2>Let's get started</h2>
        <h2>with a few simple steps</h2>
        <form className="signup-form">
          <input type="email" placeholder="Email" />
          <input type="text" placeholder="FullName" />
          <input type="password" placeholder="Password" />
          <button type="submit">Sign up</button>
        </form>
        <p className="login-text">
          By signing up, you agree to our <a href="#">Terms of Service</a>. <br />
          Already have an account? <a href="#">Log in</a>
        </p>
      </div>
    </div>
  );
};

export default Form;
