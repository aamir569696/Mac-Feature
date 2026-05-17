import React from "react";
import githubData from "../../assets/github.json";
import MacWindow from "./MacWindow";
import './github.scss'

const GitCard = ({
  data = {
    id: 1,
    image: "",
    title: "",
    description: "",
    tags: [],
    repolink: "",
    demolink: "",
  },
}) => {
  return (
    <div className="card">
      <img  src={data.image} alt="" />
      <h3>{data.title}</h3>
      <p>{data.description}</p>

      <div className="tags">
        {data.tags.map((tag) => (
          <p className="tag">{tag}</p>
        ))}
      </div>

      <div className="url">
        <a href={data.repolink}>Repository</a>
        {data.demolink && <a href={data.demolink}>Demo</a>}
      </div>
    </div>
  );
};

const Github = ({windowName,windowKey, windows, setWindows}) => {
  return (
    <MacWindow windowName={windowName} windowKey={windowKey} windows={windows} setWindows={setWindows}>
      <div className="cards">
        {githubData.map((project) => {
          return <GitCard  data={project} />;
        })}
      </div>
    </MacWindow>
  );
};

export default Github;
