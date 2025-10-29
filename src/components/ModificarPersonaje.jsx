import React, { Component } from "react";
import Global from "../Global";
import axios from "axios";
import { Navigate } from "react-router-dom";

export default class ModificarPersonaje extends Component {
  url = Global.api;
  selectSerie = React.createRef();
  selectPersonaje = React.createRef();

  state = {
    series: [],
    personajes: [],
    status: false,
  };

  loadPersonajes = () => {
    var request = "api/personajes";

    axios.get(this.url + request).then((response) => {
      console.log("Leyendo personajes...");
      this.setState({
        personajes: response.data,
      });
    });
  };

  loadSeries = () => {
    var request = "api/series";

    axios.get(this.url + request).then((response) => {
      console.log("Leyendo series...");
      this.setState({
        series: response.data,
      });
    });
  };

  modificarPersonajeSerie = (event) => {
    event.preventDefault();

    var request =
      "api/personajes/" + this.selectPersonaje.current.value + "/" + this.selectSerie.current.value;

    axios.put(this.url + request).then((response) => {

      this.setState({
        status: true,
      });
    });
  };

  componentDidMount = () => {
    this.loadPersonajes();
    this.loadSeries();
  };

  render() {
    return (
      <div className="container">
        {this.state.status === true && (
          <Navigate to={"/personajesSerie/" + this.selectSerie.current.value} />
        )}
        <form>
          <label className="form-label">Seleccione una serie</label>
          <select className="form-control" ref={this.selectSerie}>
            {this.state.series.map((serie, index) => {
              return (
                <option key={index} value={serie.idSerie}>
                  {serie.nombre}
                </option>
              );
            })}
          </select>
          <label className="form-label">Seleccione un personaje</label>
          <select className="form-control" ref={this.selectPersonaje}>
            {this.state.personajes.map((personaje, index) => {
              return (
                <option key={index} value={personaje.idPersonaje}>
                  {personaje.nombre}
                </option>
              );
            })}
          </select>
          <br />
          <button
            className="btn btn-info"
            onClick={this.modificarPersonajeSerie}
          >
            Guardar Cambios
          </button>
        </form>
      </div>
    );
  }
}
