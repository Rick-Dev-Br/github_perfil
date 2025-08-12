import { useState, useEffect } from "react";

const Formulario = () => {
    const [materiaA, setMateriaA] = useState(0);
    const [materiaB, setMateriaB] = useState(0);
    const [materiaC, setMateriaC] = useState(0);
    const [nome, setNome] = useState("");

    // mount quando o componente é montado
    // unmount quando o componente é desmontado
    // update quando o componente é atualizado

    useEffect(() => {
        console.log('o componente inicio')

        return () => {
            console.log('o componente finalizou')
        }

    }, []);

    useEffect(() => {
        console.log('o estado nome mudou')
    }, [nome]);

    useEffect(() => {
        console.log('materia A mudou para: ' + materiaA)
    }, [materiaA, materiaB, materiaC]);

    const alteraNome = (e) => {

        // setNome(e.target.value)
        setNome(estadoAnterior => {
            return e.target.value;
        })
    }

    const renderizaResultado = () => {
        const some = materiaA + materiaB + materiaC;
        const media = some / 3;

        if (media >= 7) {
            return (
                <p>Olá {nome}, você foi aprovado!</p>
            )
        } else {
            return (
                <p>Olá {nome}, você foi reprovado!</p>
            )
        }

    }

    return (
        <form>
            <ul>
                {[1, 2, 3, 4, 5].map(item => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
            <input type="text" placeholder="Seu nome" onChange={alteraNome} />
            <input type="number" placeholder="Nota matéria A" onChange={e => setMateriaA(parseInt(e.target.value))} />
            <input type="number" placeholder="Nota matéria B" onChange={e => setMateriaB(parseInt(e.target.value))} />
            <input type="number" placeholder="Nota matéria C" onChange={e => setMateriaC(parseInt(e.target.value))} />
            {renderizaResultado()}
        </form>
    )
}

export default Formulario;
