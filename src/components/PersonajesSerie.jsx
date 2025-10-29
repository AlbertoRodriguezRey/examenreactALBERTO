import React, { Component } from "react";
import { NavLink } from "react-router-dom";
import Global from "../Global";
import axios from "axios";

export default class PersonajesSerie extends Component {
  url = Global.api;

    state = {
        personajes: [],
    };
    loadPersonajes = () => {
    var request = "api/Series/PersonajesSerie/" + this.props.idSerie;
    axios.get(this.url + request).then((response) => {
        this.setState({
        personajes: response.data,
      });
    });
  }

    componentDidMount = () => {
    this.loadPersonajes();
    }



render() {
    return (
      <div className="container">
        <NavLink
          className="btn btn-success mb-3 mt-4"
          to={"/detallesSerie/" + this.props.idSerie}
        >
          Volver
        </NavLink>
        <table className="table table-bordered table-hover">
          <thead>
            <tr>
              <th>Personaje</th>
              <th>Imagen</th>
            </tr>
          </thead>
          <tbody>
            {this.state.personajes.map((personaje, index) => {
              return (
                <tr key={index}>
                  <td>{personaje.nombre}</td>
                  <td>
                    <img
                      style={{ width: "auto", height: "200px" }}
                      src={personaje.imagen}
                      alt=""
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }
}
