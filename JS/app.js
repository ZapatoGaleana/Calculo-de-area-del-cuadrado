function CalcularArea()
{
    const inputlado = document.getElementById('inputlado');
    const inputmensaje = document.getElementById('inputmensaje');

    let lado = parseFloat(inputlado.value);

    if(isNaN(lado) || lado<0)
    {
        inputmensaje.textContent="Nose puede ingresar numeros negativos o dejar vacio"
        inputmensaje.className="mensaje-error"
    }
    else
    {
        let total;
        total=lado*lado;
        inputmensaje.textContent="El adrea del cuadrado es de: "+total;
        inputmensaje.className="mensaje-ok"
    }
}