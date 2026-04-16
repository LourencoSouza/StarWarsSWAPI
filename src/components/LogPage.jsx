import React, { useState } from 'react';
import '/src/pages/Logpage.css';
import { useNavigate } from 'react-router-dom';  

export const LogPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const correctEmail = 'login@teste.com';
  const correctPassword = 'Lourenco';

  const navigate = useNavigate();  

  const handleSubmit = (e) => {
  e.preventDefault();

  if (email === correctEmail && password === correctPassword) {
    alert('Login bem-sucedido!');
    localStorage.setItem("token", "meu_token"); 
    navigate("/Home"); 
  } else {
    alert('Email ou senha incorretos!');
  }
};


  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Login</h1>
        <div className='emailInput'>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        </div>
        <div className="password-wrapper">
          <p className='escrito'>Digite sua Senha:</p>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            />
          <button
            type="button"
            className="toggle-password-btn"
            onClick={toggleShowPassword}
            tabIndex={-1}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
          <a href="/"> Esqueceu sua senha?  </a>
        </div>

        <button type="submit" className="submit-btn">Entrar</button>
      </form>
    </div>
  );
};
