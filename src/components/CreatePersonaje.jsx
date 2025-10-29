import React, { Component } from "react";
import Global from "../Global";
import axios from "axios";
import { Navigate } from "react-router-dom";

export default class CreatePersonaje extends Component {
  url = Global.api;
  cajaNombre = React.createRef();
  cajaImagen = React.createRef();
  selectSerie = React.createRef();

  state = {
    series: [],
    status: false,
  };
    loadSeries = () => {
    var request = "api/series";

    axios.get(this.url + request).then((response) => {
      console.log("Leyendo series...");

      this.setState({
        series: response.data,
      });
    });
  }

    componentDidMount = () => {
    this.loadSeries();
    };

    crearPersonaje = (event) => {
    event.preventDefault();
    var nombre = this.cajaNombre.current.value;
    var imagen = this.cajaImagen.current.value;
    var idSerie = this.selectSerie.current.value;
    var personaje = {
      nombre: nombre,
      imagen: imagen,
      idSerie: parseInt(idSerie),
    };
    var request = "api/personajes";

    axios.post(this.url + request, personaje).then((response) => {
      this.setState({
        status: true,
      });
    });
  }

    render() {
    return (
      <div className="container">
        {this.state.status === true && (
          <Navigate to={"/personajesSerie/" + this.selectSerie.current.value} />
        )}
        <h1>Nuevo Personaje</h1>
        <form className="form">
          <label className="form-label">Nombre</label>
          <input className="form-control" type="text" ref={this.cajaNombre} />
          <label className="form-label">Imagen</label>
          <input className="form-control" type="text" ref={this.cajaImagen} />
          <label className="form-label">Serie</label>
          <select className="form-control" ref={this.selectSerie}>
            {this.state.series.map((serie, index) => {
              return (
                <option key={index} value={serie.idSerie}>
                  {serie.nombre}
                </option>
              );
            })}
          </select>
          <br />
          <button className="btn btn-success" onClick={this.crearPersonaje}>
            Crear Personaje
          </button>
        </form>
      </div>
    );
  }
}