import React, { Component } from 'react'
import Global from '../Global';
import axios from 'axios';
import { NavLink } from 'react-router-dom';

export default class DetallesSerie extends Component {
    url = Global.api;

    state = {
        serie: null
    }

    loadDetallesSerie = () => {
        var request = "api/series/" + this.props.idSerie;

        axios.get(this.url + request).then((response) => {

            this.setState({
                serie: response.data
            });
        })
    }

    componentDidMount = () => {
        this.loadDetallesSerie();
    }

    componentDidUpdate = (oldProps) => {
        if (this.props.idSerie !== oldProps.idSerie) {
            this.loadDetallesSerie();
        }
    }

  render() {
    return (
        <div className='container'>
            {
                this.state.serie !== null && (
                <div>
                    <img src={this.state.serie.imagen} alt=""
                    style={{width:"200px", height:"200px"}}/>
                    <h3>{this.state.serie.nombre}</h3>
                    <p>IMDB: {this.state.serie.puntuacion}</p>
                    <NavLink className="btn btn-primary" to={'/personajesSerie/' + this.state.serie.idSerie}>Personajes</NavLink>
                </div>
            )}
        </div>
    )
  }
}
