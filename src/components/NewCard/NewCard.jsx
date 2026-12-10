import { useState } from "react";
import Popup from "../Popup/Popup";

function NewCard({ onClose, onAddPlaceSubmit }) {
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");

  function handleTitleChange(event) {
    setTitle(event.target.value);
  }

  function handleLinkChange(event) {
    setLink(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    onAddPlaceSubmit({ name: title, link });
  }

  return (
    <Popup name="add" title="Nueva Ubicación" onClose={onClose}>
      <form
        className="popup__form popup__form_add"
        name="card-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          id="title-input"
          name="title"
          placeholder="Título"
          className="popup__input"
          minLength="2"
          maxLength="30"
          value={title}
          onChange={handleTitleChange}
          required
        />
        <span className="title-input-error popup__error"></span>
        <input
          type="url"
          id="url-input"
          name="url"
          placeholder="Link de imagen"
          className="popup__input"
          value={link}
          onChange={handleLinkChange}
          required
        />
        <span className="url-input-error popup__error"></span>
        <button type="submit" className="popup__submit">
          Crear
        </button>
      </form>
    </Popup>
  );
}

export default NewCard;
