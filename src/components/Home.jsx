import React, { Component } from "react";
import seriestv from "../assets/images/seriestv.jpg";

export default class Home extends Component {
  render() {
    return (
      <div className="container">
        <img
          style={{ width: "1000px", height: "auto" }}
          src={seriestv}
          alt=""
        />
      </div>
    );
  }
}
