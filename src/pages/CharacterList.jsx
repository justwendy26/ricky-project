import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router";
import { DataContext } from "../context/FetchContext";

function CharacterList() {  
  const { characters, loading, errorMessage } = useContext(DataContext);
  
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="loader">
        <span className="load-child"></span>
        <span className="load-child"></span>
        <span className="load-child"></span>
        <span className="load-child"></span>
      </div>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="h-screen flex justify-center items-center">
        <p className="text-red-500">{errorMessage}</p>
      </div>
    )
  }

  return (
    <div className="p-5 space-y-5">
      <h4 className="font-bold text-3xl">Rick and Morty Characters</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {characters.map((char) => (
          <div
            key={char.id}
            className="p-4 space-y-5 rounded-md border border-black">
            <img src={char.image} alt={`Character ${char.id}`} />
            <div className="flex items-center justify-between">
              <p>{char.name}</p>
              <Link to={`/characters/${char.id}`} className="text-sm hover:underline">More</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CharacterList;
