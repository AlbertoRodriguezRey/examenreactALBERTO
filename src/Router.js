import React, { Component } from "react";
import { BrowserRouter, Route, Routes, useParams } from "react-router-dom";
import Home from "./components/Home";
import Menu from "./components/Menu";
import CreatePersonaje from "./components/CreatePersonaje";
import DetallesSerie from "./components/DetallesSerie";
import ModificarPersonaje from "./components/ModificarPersonaje";
import PersonajesSerie from "./components/PersonajesSerie";

export default class Router extends Component {
  render() {
    function DetallesSerieElement() {
      var { idSerie } = useParams();

      return <DetallesSerie idSerie={idSerie} />;
    }

    function PersonajesSerieElement() {
      var { idSerie } = useParams();

      return <PersonajesSerie idSerie={idSerie} />;
    }

    return (
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/createPersonaje" element={<CreatePersonaje />} />
          <Route
            path="/detallesSerie/:idSerie"
            element={<DetallesSerieElement />}
          />
          <Route path="/modificarPersonaje" element={<ModificarPersonaje />} />
          <Route
            path="/personajesSerie/:idSerie"
            element={<PersonajesSerieElement />}
          />
        </Routes>
      </BrowserRouter>
    );
  }
}
