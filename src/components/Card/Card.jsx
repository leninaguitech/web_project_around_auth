import { useContext } from "react";
import trashIcon from "../../images/trash.png";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function Card({ card, onCardClick, onCardLike, onCardDeleteClick }) {
  const { currentUser } = useContext(CurrentUserContext);

  // isLiked viene del dato de la tarjeta (así lo entrega la API);
  // aquí lo guardamos en una variable con nombre de sustantivo.
  const { name, link, isLiked: likeStatus } = card;

  // La API puede devolver owner como id o como objeto con _id.
  const ownerId = typeof card.owner === "object" ? card.owner?._id : card.owner;
  const isOwnCard = ownerId === currentUser._id;

  const likeButtonClassName = `cards__content-like ${
    likeStatus ? "cards__content-like_active" : ""
  }`;

  function handleImageClick() {
    onCardClick(card);
  }

  function handleLikeClick() {
    onCardLike(card);
  }

  function handleDeleteClick() {
    onCardDeleteClick(card);
  }

  return (
    <div className="cards__content">
      {isOwnCard && (
        <button
          type="button"
          className="cards__trash-button"
          onClick={handleDeleteClick}
          aria-label="Eliminar tarjeta"
        >
          <img
            src={trashIcon}
            alt="Eliminar tarjeta"
            className="cards__trash-image"
          />
        </button>
      )}
      <img
        className="cards__content-image"
        src={link}
        alt={name}
        onClick={handleImageClick}
      />
      <div className="cards__content-block">
        <h2 className="cards__content-description">{name}</h2>
        <button
          aria-label="Me gusta"
          type="button"
          className={likeButtonClassName}
          onClick={handleLikeClick}
        ></button>
      </div>
    </div>
  );
}

export default Card;
