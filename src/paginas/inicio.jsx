import React from "react";
import Sesion from "../componentes/Sesion";

export default class Inicio extends React.Component 
{
  state = {
    form: {
      usuario: "",
      contraseña: ""
    }
  };

  handleChange = (e) => {
    this.setState({
      form: {
        ...this.state.form,
        [e.target.name]: e.target.value
      }
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos enviados:", this.state.form);
  };

  render() {
    return (
      <Sesion
        onChange={this.handleChange}
        onSubmit={this.handleSubmit}
        form={this.state.form}
      />
    );
  }
}
