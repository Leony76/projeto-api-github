import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { GoStar, GoRepo, GoRepoForked } from "react-icons/go";
import { FiCode } from "react-icons/fi";
import type { RepoProps } from "../types/repos";

import styles from "./Repos.module.css";

const Repos = () => {
  const { login } = useParams();
  const [repos, setRepos] = useState<RepoProps[]>([]);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    const loadRepos = async() => {
      const response = await fetch(`https://api.github.com/users/${login}/repos`);
      const data = await response.json();

      const sorted = data.sort((a:RepoProps, b:RepoProps) => b.stargazers_count - a.stargazers_count);

      setRepos(sorted.slice(0, 10));
      setLoading(false);
    }

    loadRepos();
  },[login]);

  if (loading) {
    return <p>Carregando...</p>;
  }

  return (
    <div>
      <h2 className={styles.repos_h2}>Explore os repositórios do usuário: {login}</h2>
      <div className={styles.repos_container}>
        {repos.length === 0 ? (
          <p>Este usuário não possui repositórios atualmente!</p>
        ) : (
          repos.map((repo) => (
            <div key={repo.id} className={styles.cards}>
              <h3>{repo.name}</h3>
              <p className={styles.code_icon}><FiCode/> {repo.language || "Indefinido"}</p>
              <div className={styles.stars_forks_div}>
                <p><GoStar/><span>{repo.stargazers_count}</span></p>
                <p><GoRepoForked/><span>{repo.forks_count}</span></p>
              </div>
              <a className={styles.see_resouce_code} href={repo.html_url} target="_blank">Ver código <GoRepo/></a>
            </div>
          ))
        )}
      </div>
      <br/>
      <Link to="/" className={styles.previous_page}>Voltar</Link>
    </div>
  )
}

export default Repos