import React, { Component } from "react";
import { NavLink } from "react-router-dom";
import Global from "../Global";
import axios from "axios";
import logo from "../assets/images/logo.png";

export default class Menu extends Component {
  url = Global.api;

  state = {
    series: [],
  };

  loadSeries = () => {
    var request = "api/series";

    axios.get(this.url + request).then((response) => {

      this.setState({
        series: response.data,
      });
    });
  };

  componentDidMount = () => {
    this.loadSeries();
  };

  render() {
    return (
      <nav
        className="navbar navbar-expand-lg navbar-light bg-light"
        data-bs-theme="light"
      >
        <div className="container">
          <img
            src={logo}
            className="img-fluid"
            style={{ width: "100px", height: "auto", marginRight: "10px" }}
            alt="strangerthings"
          />
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link active" aria-current="page" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/createPersonaje">
                  Crear Personaje
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/modificarPersonaje">
                  Modificar Personaje
                </NavLink>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Series
                </a>
                <ul className="dropdown-menu">
                  {this.state.series.map((serie, index) => {
                    return (
                      <li key={index}>
                        <NavLink
                          className="dropdown-item"
                          value={serie.idSerie}
                          to={"/detallesSerie/" + serie.idSerie}
                        >
                          {serie.nombre}
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}
