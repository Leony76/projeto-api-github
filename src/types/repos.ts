export type RepoProps = {
  id:number;
  name:string;
  html_url:string;
  stargazers_count:number;
  forks_count:number;
  language:string | null;
};