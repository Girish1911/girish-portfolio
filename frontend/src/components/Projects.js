import React, { useEffect, useState } from "react";
import axios from "axios";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/projects")
      .then(res => setProjects(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      {projects.length > 0 ? (
        projects.map((project) => (
          <div key={project._id} style={{ marginBottom: "15px" }}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))
      ) : (
        <p>No projects found</p>
      )}
    </div>
  );
};

export default Projects;
