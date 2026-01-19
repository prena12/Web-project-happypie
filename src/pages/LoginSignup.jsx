import React from 'react'
import './CSS/LoginSignup.css'

 const LoginSignup = () => {
  return (
    <div className='loginsingnup'>
      <div className="loginsignup-container">
        <h1>Sign up</h1>
        <div className="loginsignup-field">
          <input type="text" placeholder='your name' />
          <input type="email" placeholder='email' />
          <input type="password" placeholder='password'/>
        </div>
        <button>Continue</button>
        <p className="logisingnup-login">Already have a account <span>login here</span></p>
        <p className="loginsingin-agree">
          <input type="checkbox" name='' id='' />
          <p>By continue, I Agree the terms of use privacy policy  </p>
        </p>
      </div>
    </div>
  )
}
export default LoginSignup 

