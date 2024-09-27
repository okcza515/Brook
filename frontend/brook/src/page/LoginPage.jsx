import { useState } from 'react';
import '../../styles/loginPage.css';

export function LoginPage() {

  function handleSubmitLogin(event) {
    event.preventDefault();
    let username = event.target.username.value;
    console.log(username);
  }

  return <>
    <form className="login" onSubmit={handleSubmitLogin}>
      <div className='container'>
        <h1>Login</h1>
        <input
          className='username'
          name='username'
          type='text'
          placeholder='username'
        />
        <input
          className='password'
          name='password'
          type='password'
          placeholder='password'
        />
        <p className='forgotPassword'>Forget password?</p>
        <button className='loginButton' type='submit'>Login</button>
        <div className='footer'>
          <p>Don't have an account?</p>
          <p>Sign up</p>
        </div>
      </div>
    </form>
  </>
}