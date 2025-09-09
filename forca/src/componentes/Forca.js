import React, { useState } from "react";
function Forca(){
    const palavraSecreta = "REACT";
    const [letrasTentadas, setLetrasTentadas] = useState([]);
    const [erros, setErros] = useState(0);

    const maxErros = 6;

    const handleTentativa = (letra) => {
        if (letrasTentadas.includes(letra)) return;
            setLetrasTentadas([...letrasTentadas, letra]);
        if (!palavraSecreta.includes(letra)) {
            setErros(erros + 1);
        }
    }

    const palavraExibida = palavraSecreta
    .split("")
    .map((letra) => (letrasTentadas.includes(letra) ? letra : "_"))
    .join(" ");
    
    const vitoria = palavraExibida.replace(/\s/g, "") === palavraSecreta;
    const derrota = erros >= maxErros;    
    const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

    return(
        <>
            <h1>Jogo da Forca</h1>
            <p style={{ fontSize: "24px", letterSpacing: "10px" }}>{palavraExibida}</p>
            <p>Erros: {erros} de {maxErros}</p>

            <div style={{ marginTop: "20px" }}>
                {alfabeto.map((letra) => (
                <button
                    key={letra}
                    onClick={() => handleTentativa(letra)}
                    disabled={letrasTentadas.includes(letra) || vitoria || derrota}
                    style={{
                    margin: "5px",
                    padding: "10px",
                    cursor: "pointer",
                    backgroundColor: letrasTentadas.includes(letra) ? "#ccc" : "#eee"
                    }}
                >
                    {letra}
                </button>
                ))}
            </div>

            {vitoria && <p style={{ color: "green", fontWeight: "bold" }}>🎉 Você venceu!</p>}
            {derrota && <p style={{ color: "red", fontWeight: "bold" }}>😢 Você perdeu! A palavra era {palavraSecreta}.</p>}
        </>
    )
}

export default Forca