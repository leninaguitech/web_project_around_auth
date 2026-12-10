import { useContext, useState } from "react";
import Popup from "../Popup/Popup";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function EditProfile({ onClose }) {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);

  const [name, setName] = useState(currentUser.name);
  const [description, setDescription] = useState(currentUser.about);

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    handleUpdateUser({ name, about: description });
  }

  return (
    <Popup name="edit" title="Editar perfil" onClose={onClose}>
      <form className="popup__form" noValidate onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          className="popup__input"
          id="popup-name"
          minLength="2"
          maxLength="40"
          value={name}
          onChange={handleNameChange}
          required
        />
        <span className="popup-name-error popup__error"></span>
        <input
          type="text"
          name="about"
          placeholder="Acerca de mí"
          className="popup__input"
          id="popup-about"
          minLength="2"
          maxLength="200"
          value={description}
          onChange={handleDescriptionChange}
          required
        />
        <span className="popup-about-error popup__error"></span>
        <button type="submit" className="popup__submit">
          Guardar
        </button>
      </form>
    </Popup>
  );
}

export default EditProfile;
