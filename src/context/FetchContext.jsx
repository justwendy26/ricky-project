import { createContext, useState, useEffect } from "react";
export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://rickandmortyapi.com/api/character`);
        const data = await res.json();
        setCharacters(data.results);
      } catch (error) {
        setErrorMessage("There was an error fetching the data");
      } finally {
        setLoading(false);
      }
    };
    fetchCharacters();
  }, []);
  return (
    <DataContext.Provider value={{ characters, loading, errorMessage }}>
      {children}
    </DataContext.Provider>
  );
};
