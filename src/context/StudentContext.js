import { createContext, useState } from "react";

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  const addToFavourite = (student) => {
    const exists = favourites.find(
      (item) => item.id === student.id
    );

    if (!exists) {
      setFavourites([...favourites, student]);
    }
  };

  const removeFavourite = (id) => {
    setFavourites(
      favourites.filter((student) => student.id !== id)
    );
  };

  return (
    <StudentContext.Provider
      value={{
        favourites,
        addToFavourite,
        removeFavourite,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};