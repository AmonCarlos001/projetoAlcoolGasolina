function calcularMelhorPreco(){
            
    //validar campos
    let precoAlcool = document.getElementById('alcool').value
    let precoGasolina = document.getElementById('gasolina').value

    if(precoAlcool != ""){
        if(precoGasolina != ""){

            // Calcular se é melhor utilizar alcool ou gasolina
            /*
            * Se valorAlcool / valorGasolina >= 0.7 é melhor utilizar Gasolina
            * Se não, é melhor utilizar alcool
            */

            let resultado = precoAlcool / precoGasolina
            if( resultado >= 0.7 ){
                //alert("Melhor utilizar Gasolina")
                document.getElementById('resultado').innerHTML = "Resultado: Melhor utilizar Gasolina"
            }else{
                //alert("Melhor utilizar Alcool")
                document.getElementById('resultado').innerHTML = "Resultado: Melhor utilizar Álcool"
            }



        }else{
            alert("Preencha o preço da Gasolina")
        }

    }else{
        alert("Preencha o preço do Álcool")
    }
}