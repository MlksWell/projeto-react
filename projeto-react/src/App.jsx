import { useState } from 'react'
import './App.css'

function App() {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')
  const [imc, setImc] = useState(null)
  const [classificacao, setClassificacao] = useState('')

  function calcularIMC() {
    let alturaMetros = parseFloat(altura)
    const pesoKg = parseFloat(peso)
    
    // Se a altura for maior que 3 (provavelmente está em cm)
    if (alturaMetros > 3) {
      alturaMetros = alturaMetros / 100
    }
    
    if (alturaMetros > 0 && pesoKg > 0) {
      const resultado = pesoKg / (alturaMetros * alturaMetros)
      setImc(resultado.toFixed(2))
      
      // Classificação
      if (resultado < 18.5) setClassificacao('Abaixo do peso')
      else if (resultado < 25) setClassificacao('Peso normal')
      else if (resultado < 30) setClassificacao('Sobrepeso')
      else if (resultado < 35) setClassificacao('Obesidade grau I')
      else if (resultado < 40) setClassificacao('Obesidade grau II')
      else setClassificacao('Obesidade grau III')
    } else {
      alert('Digite valores válidos!')
    }
  }

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>
      
      <div className="input-group">
        <label>Altura:</label>
        <input 
          type="number"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
          placeholder="Ex: 1.75 ou 175"
          step="any"
        />
        <small>Digite em metros (1.75) ou centímetros (175)</small>
      </div>

      <div className="input-group">
        <label>Peso (kg):</label>
        <input 
          type="number" 
          step="0.1"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
          placeholder="Ex: 70.5"
        />
      </div>

      <button onClick={calcularIMC}>Calcular IMC</button>

      {imc && (
        <div className="resultado">
          <h2>Seu IMC: {imc}</h2>
          <h3>Classificação: {classificacao}</h3>
        </div>
      )}
    </div>
  )
}

export default App