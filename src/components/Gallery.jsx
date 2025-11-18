import React, { useState } from "react";

export default function Gallery({
  photos,
  apiBase,
  onUpload,
  onFileChange,
  message,
  setMessage,
}) {
  const [mainIndex, setMainIndex] = useState(0);

  return (
    <section id="galeria">
      <h2>Galeria</h2>

      {/* POST-IT DE UPLOAD  */}
      <div className="postit upload-postit">
        <form className="upload-form" onSubmit={onUpload}>
          <h3 style={{ marginBottom: "10px" }}>Adicionar Foto</h3>

          <input
            type="file"
            accept="image/*"
            className="file-input"
            onChange={onFileChange}
          />

          <input
            type="text"
            placeholder="Mensagem da foto"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="msg-input"
          />

          <button className="btn" type="submit">
            Enviar foto
          </button>
        </form>
      </div>

      {/* GALERIA EM SI */}
      <div className="postit">
        <div className="gallery">
          <div className="main">
            {photos.length > 0 ? (
              <div className="main-img-wrapper">
                <img
                  src={`${apiBase}${photos[mainIndex].url}`}
                  alt=""
                />
                <div className="img-overlay">{photos[mainIndex].message}</div>
              </div>
            ) : (
              <div className="placeholder">Nenhuma foto ainda</div>
            )}
          </div>

          <div className="gallery-grid">
            {photos.map((p, i) => (
              <div
                key={p._id}
                className="thumb"
                onClick={() => setMainIndex(i)}
              >
                <img src={`${apiBase}${p.url}`} alt="" />
                <div className="thumb-overlay">{p.message}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
