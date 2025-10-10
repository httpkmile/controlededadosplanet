import { useState } from "react";
import "./style.css";
import mascote from "./assets/mascoteplanet.png";
import logo from "./assets/meulogo.png";
import fechado from "./assets/hidden.png";
import aberto from "./assets/show.png";


function App() {
  const [email, setEmail] = useState(false);
  const [password, setPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password, remember });
    // aqui você poderia integrar com API real
  };

  return (
    <div className="containerpai">
      <div className="retangulo2">
        <img className="mascote" src={mascote} alt="mascoteplanet" />
      </div>

      <div className="retangulo">
        <div className="inputspai">
          <img className="imglogo" src={logo} alt="meulogo" />
          <div className="titulos">
            <h1>OLÁ, DE NOVO!</h1>
            <h2>ENTRE NA SUA CONTA PLANET.</h2>
          </div>

          {/* Email */}
          <input
            type="text"
            placeholder="DIGITE SEU E-MAIL"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Senha com "olho" */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="DIGITE SUA SENHA"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button 
            className="olho"
              type="button"
              onClick={() => setShowPassword(!showPassword)}>
             <img className="icone" src= {showPassword ? aberto : fechado} />
            </button>
          </div>

          {/* Lembrar de mim */}
          <label>
            <input
              type="checkbox"
              checked={remember}
              onChange={() => setRemember(!remember)}
            />
            LEMBRAR DE MIM
          </label>

          <button className="ENTRE" type="submit" onClick={handleSubmit}>
            ENTRAR
          </button>
          <a href="#" className="remember">
            ESQUECI MINHA SENHA
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
