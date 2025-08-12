import { useEffect, useState } from "react";
import styles from './ReposList.module.css';

const ReposList = ({ nomeUsuario }) => {
    const [repos, setRepos] = useState([]);
    const [estaCarregando, setEstaCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    useEffect(() => {
        setEstaCarregando(true);
        setErro(null);

        fetch(`https://api.github.com/users/${nomeUsuario}/repos?per_page=10&sort=created:asc`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Usuário não encontrado ou limite de requisições excedido');
                }
                return res.json();
            })
            .then(resJson => {
                setRepos(resJson);
                setEstaCarregando(false);
            })
            .catch(err => {
                setErro(err.message);
                setEstaCarregando(false);
            });
    }, [nomeUsuario]);

    return (
        <div className="container">
            {estaCarregando ? (
                <h1>Carregando...</h1>
            ) : erro ? (
                <h1>{erro}</h1>
            ) : (
                <ul className={styles.list}>
                    {repos.map(({ id, name, language, html_url, full_name }) => (
                        <li className={styles.listItem} key={full_name || id}>
                            <div className={styles.itemName}>
                                <b>Nome:</b> {name}
                            </div>
                            <div className={styles.itemLanguage}>
                                <b>Linguagem:</b> {language || "Não especificada"}
                            </div>
                            <a className={styles.listLink} target="_blank" rel="noopener noreferrer" href={html_url}>
                                Visitar no Github
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default ReposList;