import { useEffect, useState } from "react";
import { Redirect, Route, Switch, useHistory } from "react-router-dom";
import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";
import Login from "./Login/Login";
import Register from "./Register/Register";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import InfoTooltip from "./InfoTooltip/InfoTooltip";
import api from "../utils/api";
import { authorize, checkToken, register } from "../utils/auth";
import { getToken, removeToken, saveToken } from "../utils/token";
import CurrentUserContext from "../contexts/CurrentUserContext";

function App() {
  const history = useHistory();

  const [currentUser, setCurrentUser] = useState({});
  const [cards, setCards] = useState([]);

  // Nombre del popup de formulario abierto: "editProfile", "addCard",
  // "editAvatar" o null cuando no hay ninguno abierto.
  const [openPopup, setOpenPopup] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [cardToRemove, setCardToRemove] = useState(null);

  // Correo del usuario autorizado (se muestra en el encabezado).
  const [email, setEmail] = useState("");

  // Estado del JWT: "checking" (revisando al montar), "valid" o "invalid".
  const [tokenStatus, setTokenStatus] = useState("checking");

  // Resultado que muestra InfoTooltip: "success", "error" o null (cerrado).
  const [tooltipStatus, setTooltipStatus] = useState(null);

  const loggedIn = tokenStatus === "valid";

  // Al montar App: si hay un JWT guardado, se comprueba que siga siendo válido.
  useEffect(() => {
    const token = getToken();

    if (!token) {
      setTokenStatus("invalid");
      return;
    }

    checkToken(token)
      .then((response) => {
        setEmail(response.data.email);
        setTokenStatus("valid");

        // Quien ya tiene sesión no necesita ver el login ni el registro.
        const { pathname } = history.location;
        if (pathname === "/signin" || pathname === "/signup") {
          history.replace("/");
        }
      })
      .catch((error) => {
        console.error(error);
        removeToken();
        setTokenStatus("invalid");
      });
  }, [history]);

  // Información del usuario y tarjetas: una sola solicitud, al montar.
  useEffect(() => {
    api
      .getUserInfo()
      .then((userData) => setCurrentUser(userData))
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    api
      .getCardList()
      .then((cardList) => setCards(cardList))
      .catch((error) => console.error(error));
  }, []);

  function handleRegister({ email: newEmail, password }) {
    register(newEmail, password)
      .then(() => setTooltipStatus("success"))
      .catch((error) => {
        console.error(error);
        setTooltipStatus("error");
      });
  }

  function handleLogin({ email: userEmail, password }) {
    authorize(userEmail, password)
      .then((response) => {
        saveToken(response.token);
        setEmail(userEmail);
        setTokenStatus("valid");
        history.push("/");
      })
      .catch((error) => {
        console.error(error);
        setTooltipStatus("error");
      });
  }

  function handleSignOut() {
    removeToken();
    setEmail("");
    setTokenStatus("invalid");
    history.push("/signin");
  }

  // Tras un registro exitoso, al cerrar el aviso se lleva al usuario a /signin.
  function handleCloseTooltip() {
    if (tooltipStatus === "success") {
      history.push("/signin");
    }
    setTooltipStatus(null);
  }

  function handleOpenPopup(popupName) {
    setOpenPopup(popupName);
  }

  function handleClosePopup() {
    setOpenPopup(null);
    setSelectedCard(null);
    setCardToRemove(null);
  }

  function handleCardClick(card) {
    setSelectedCard(card);
  }

  function handleCardDeleteClick(card) {
    setCardToRemove(card);
  }

  function handleUpdateUser(userData) {
    api
      .setUserInfo(userData)
      .then((updatedUser) => {
        setCurrentUser(updatedUser);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  function handleUpdateAvatar({ avatar }) {
    api
      .setUserAvatar(avatar)
      .then((updatedUser) => {
        setCurrentUser(updatedUser);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  function handleCardLike(card) {
    api
      .changeLikeCardStatus(card._id, !card.isLiked)
      .then((updatedCard) => {
        setCards((state) =>
          state.map((currentCard) =>
            currentCard._id === card._id ? updatedCard : currentCard,
          ),
        );
      })
      .catch((error) => console.error(error));
  }

  function handleCardDelete(card) {
    api
      .deleteCard(card._id)
      .then(() => {
        setCards((state) =>
          state.filter((currentCard) => currentCard._id !== card._id),
        );
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  function handleAddPlaceSubmit(cardData) {
    api
      .addCard(cardData)
      .then((newCard) => {
        setCards((state) => [newCard, ...state]);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  return (
    <CurrentUserContext.Provider
      value={{ currentUser, handleUpdateUser, handleUpdateAvatar }}
    >
      <div className="page">
        <Header email={email} loggedIn={loggedIn} onSignOut={handleSignOut} />

        {/* Mientras se revisa el JWT no se muestra ninguna ruta, así un
            usuario con sesión no ve un parpadeo del login. */}
        {tokenStatus !== "checking" && (
          <Switch>
            <Route path="/signup">
              <Register onRegister={handleRegister} />
            </Route>
            <Route path="/signin">
              <Login onLogin={handleLogin} />
            </Route>
            <ProtectedRoute exact path="/" loggedIn={loggedIn}>
              <Main
                cards={cards}
                openPopup={openPopup}
                selectedCard={selectedCard}
                cardToRemove={cardToRemove}
                onOpenPopup={handleOpenPopup}
                onClosePopup={handleClosePopup}
                onCardClick={handleCardClick}
                onCardLike={handleCardLike}
                onCardDeleteClick={handleCardDeleteClick}
                onCardDelete={handleCardDelete}
                onAddPlaceSubmit={handleAddPlaceSubmit}
              />
            </ProtectedRoute>
            <Route path="*">
              <Redirect to={loggedIn ? "/" : "/signin"} />
            </Route>
          </Switch>
        )}

        <Footer />

        {tooltipStatus && (
          <InfoTooltip status={tooltipStatus} onClose={handleCloseTooltip} />
        )}
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
