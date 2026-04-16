import React, { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { useLocation } from "react-router-dom";
import '/src/pages/Email.css';

function UseEmail({ textoExtra = "" }) {
  const location = useLocation();
  const mensagemRecebida = location.state?.mensagem || "";

  const [form, setForm] = useState({
    nome: "",
    email: "",
    mensagem: "",
  });

  useEffect(() => {
    if (mensagemRecebida) {
      setForm((prevForm) => ({
        ...prevForm,
        mensagem: mensagemRecebida,
      }));
    }
  }, [mensagemRecebida]);

  const handleChangeForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const enviarEmail = (event) => {
    event.preventDefault();

    if (!form.nome || !form.email || !form.mensagem) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    const mensagemCompleta = form.mensagem + "\n\n" + textoExtra;

    const templateParams = {
      title: "Email enviado pelo sistema",
      name: form.nome,
      message: mensagemCompleta,
      reply_to: form.email,
    };

    emailjs
      .send(
        "service_vb4m25t",
        "template_1amob8k",
        templateParams,
        "lwBH13HTKAHv2B0Tp"
      )
      .then((response) => {
        console.log(
          "Email enviado com sucesso!",
          response.status,
          response.text
        );
        alert("Email enviado com sucesso!");
        setForm({ nome: "", email: "", mensagem: "" });
      })
      .catch((error) => {
        console.error("Erro ao enviar email:", error);
        alert("Erro ao enviar email");
      });
  };

  return (
    <section id="container-box">
        <div className="FullForm">
        <h2>Fale conosco</h2>
        <form onSubmit={enviarEmail}>
          <div className="formItem"> 
          <label>Nome</label><br />
          <input
            type="text"
            name="nome"
            value={form.nome}
            onChange={handleChangeForm}
          />
          </div>
          <div className="formItem"> 
          <label>Email:</label><br />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChangeForm}  
          />
          </div>

          <div className="formItem"> 
          <label>Mensagem:</label><br />
          <textarea
            name="mensagem"
            value={form.mensagem}
            onChange={handleChangeForm}
          />
          </div>
          <div className="formItem"> 
          <button type="submit">
            Enviar
          </button>
          </div>
        </form>
      </div>
    </section>
  );
}


export default UseEmail;
