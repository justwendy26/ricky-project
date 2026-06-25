import React, { useState, useEffect, useContext } from "react";
import { Link, useParams } from "react-router";
import { DataContext } from "../context/FetchContext";

function CharacterDetail() {
  const { id } = useParams();
  const { characters, loading, errorMessage } = useContext(DataContext);

  const selectedCharacter = characters.find((char) => {
    return char.id === Number(id)
  });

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
        <p className="text-red-500 text-smx">{errorMessage}</p>
      </div>
    );
  }

  if (!selectedCharacter) return "No character found for this identifier";

  return (
    <section className="p-5">
      <Link to={"/characters"}>Back to Characters List</Link>
      <div className="flex items-center justify-between gap-5 mt-5">
        <img
          src={selectedCharacter.image}
          alt="Image"
          className="size-100 rounded-md border"
        />
        <div className="border w-full h-100 rounded-md p-4">
          <h4 className="uppercase font-bold text-3xl">Stats</h4>
          <ul className="space-y-5 my-5">
            <li className="bg-gray-200 p-4 w-fit border">
              Gender: {selectedCharacter.gender}
            </li>
            <li className="bg-gray-200 p-4 w-fit border">
              Species: {selectedCharacter.species}
            </li>
            <li className="bg-gray-200 p-4 w-fit border">
              Origin: {selectedCharacter.origin?.name}
            </li>
            <li className="bg-gray-200 p-4 w-fit border">
              Location: {selectedCharacter.location?.name}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default CharacterDetail;
