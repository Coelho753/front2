import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import PostItSection from "./components/PostItSection";
import Gallery from "./components/Gallery";

const API_BASE = process.env.REACT_APP_API || "http://localhost:4500";

export default function App() {
  const [photos, setPhotos] = useState([]);
  const [message, setMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [timerText, setTimerText] = useState("");

  // Carregar fotos
  useEffect(() => {
    fetchPhotos();
  }, []);

  async function fetchPhotos() {
    try {
      const res = await axios.get(`${API_BASE}/api/photos`);
      setPhotos(res.data);
    } catch (err) {
      console.error("Erro ao buscar fotos:", err);
    }
  }

  // CRONÔMETRO COMPLETO (ano, mês, dia, hora, minuto, segundo)
  useEffect(() => {
    function updateTimer() {
      const start = new Date(2024, 9, 27, 19, 30);
      const now = new Date();

      let years = now.getFullYear() - start.getFullYear();
      let months = now.getMonth() - start.getMonth();
      let days = now.getDate() - start.getDate();
      let hours = now.getHours() - start.getHours();
      let minutes = now.getMinutes() - start.getMinutes();
      let seconds = now.getSeconds() - start.getSeconds();

      // Ajustes
      if (seconds < 0) {
        seconds += 60;
        minutes--;
      }
      if (minutes < 0) {
        minutes += 60;
        hours--;
      }
      if (hours < 0) {
        hours += 24;
        days--;
      }
      if (days < 0) {
        months--;
        const lastMonthDays = new Date(
          now.getFullYear(),
          now.getMonth(),
          0
        ).getDate();
        days += lastMonthDays;
      }
      if (months < 0) {
        months += 12;
        years--;
      }

      setTimerText(
        `${years} anos • ${months} meses • ${days} dias • ${hours}h • ${minutes}m • ${seconds}s`
      );
    }

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  // Seleção de arquivo
  function onFileChange(e) {
    setSelectedFile(e.target.files[0]);
  }

  // Upload
  async function onUpload(e) {
    e.preventDefault();
    if (!selectedFile) return alert("Selecione uma foto!");

    const fd = new FormData();
    fd.append("photos", selectedFile);
    fd.append("message", message);

    try {
      await axios.post(`${API_BASE}/api/photos`, fd);
      setMessage("");
      setSelectedFile(null);
      fetchPhotos();
    } catch (err) {
      console.error("Erro ao enviar foto:", err);
      alert("Erro ao enviar foto");
    }
  }

  return (
    <div className="container">
      <Navbar />

      {/* INÍCIO */}
      <section id="timer" className="hero">
        <div className="postit main-postit">
          <h1 className="title">GUSTAVO & ANA JÚLIA</h1>
          <div className="timer-box">{timerText}</div>
        </div>
      </section>

      {/* HISTÓRIA */}
      <PostItSection
        id="historia"
        title="História"
        animated={true}
        content={[
          "Nosso começo foi inesperado.",
          "A cada dia tudo fica mais especial.",
        ]}
      />

      {/* COISAS QUE AMO */}
      <PostItSection
        id="amo"
        title="Coisas que amo em você"
        animated={true}
        content={["Seu sorriso.", "Seu carinho.", "Seu jeito único."]}
      />

      {/* GALERIA */}
      <Gallery
        photos={photos}
        apiBase={API_BASE}
        onUpload={onUpload}
        onFileChange={onFileChange}
        message={message}
        setMessage={setMessage}
      />
    </div>
  );
}
