import { useContext, useRef } from "react";
import Popup from "../Popup/Popup";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function EditAvatar({ onClose }) {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);

  // En vez de un componente gestionado, leemos el valor directo del DOM.
  const avatarInputRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    handleUpdateAvatar({ avatar: avatarInputRef.current.value });
  }

  return (
    <Popup name="avatar" title="Actualizar foto de perfil" onClose={onClose}>
      <form
        className="popup__form popup__form_avatar"
        noValidate
        onSubmit={handleSubmit}
      >
        <input
          type="url"
          id="avatar-input"
          name="avatar"
          placeholder="Link de la nueva foto"
          className="popup__input"
          ref={avatarInputRef}
          required
        />
        <span className="avatar-input-error popup__error"></span>
        <button type="submit" className="popup__submit">
          Guardar
        </button>
      </form>
    </Popup>
  );
}

export default EditAvatar;
