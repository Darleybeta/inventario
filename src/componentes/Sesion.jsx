    import React from 'react'
    import { RiLockPasswordFill } from "react-icons/ri";
    import { IoAccessibility } from "react-icons/io5";
    import './styles/Sesion.css'

    export default class Sesion extends React.Component{
        render(){
            const{onChange,form,onSubmit}=this.props
            return(
                <div className='general'>
                <h1 className='titulo'>Sistema web de inventario</h1>
                    <div className='formulario'>
                    <h2 className='subtitulo'>Login</h2>
                    <p className='descripcion'>Iniciar sesión</p>
                    <form onSubmit={onSubmit}>
                        <div>
                        <input 
                            onChange={onChange} 
                            value={form.usuario} 
                            className='inputformulario' 
                            name='usuario' 
                            type='text' 
                            placeholder='Usuario'
                        />
                        <IoAccessibility />
                        </div>
                        <div>
                        <input 
                            onChange={onChange} 
                            value={form.contraseña} 
                            className='inputformulario' 
                            name='contraseña' 
                            type='password' 
                            placeholder='Contraseña'
                        />
                        <RiLockPasswordFill />
                        </div>
                        <button className='BotonEnv' type='submit'>Ingresar</button>
                    </form>
                    </div>
       
                </div>
            )
        }
    }