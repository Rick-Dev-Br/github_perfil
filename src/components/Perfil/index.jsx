import styles from './Perfil.module.css' 

const Perfil = ({ nomeUsuario }) => {
    return (
        <header className={styles.header} style={{  width: '100vw' }}>
            <img className={styles.avatar} src={`https://github.com/${nomeUsuario}.png?size=200&fit=crop&cage=200x200`}/>
            <h1 className={styles.name}>
                {nomeUsuario}
            </h1>
        </header>
    )
}

export default Perfil;
