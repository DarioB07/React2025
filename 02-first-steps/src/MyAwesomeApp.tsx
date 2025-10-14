import type { CSSProperties } from "react";

/*Las variables se recomiendan colocarlas afuera del componente */
const name = "DarioF";
const lastName = "Burbano";
const favoriteGames = ["football", "socer", "pinboll"];
const isActive = true;
const address = {
  zipCode: "ABC-123",
  city: "Bogota",
};

const myStyle: CSSProperties = {
  backgroundColor: "blue",
  padding: 10,
  borderRadius: 10,
  marginTop: 40,
};

export function MyAwesomeApp() {
  return (
    <div data-testid="div-app">
      <h1 data-testid="first-name-title">{name}</h1>
      <h3 data-testid="last-name-title">{lastName}</h3>
      <p className="mi-clase-favo">{favoriteGames.join(", ")}</p>
      <h1 data-testid="h1-app">{isActive ? "Activo" : "No Activo"}</h1>
      <p style={myStyle}>{JSON.stringify(address)}</p>
    </div>
  );
}
