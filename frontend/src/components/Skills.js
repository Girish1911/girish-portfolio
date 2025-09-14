import React, { useEffect, useState } from "react";
import axios from "axios";

const Skills = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/skills")
      .then(res => setSkills(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <ul>
      {skills.length > 0 ? (
        skills.map((skill) => <li key={skill._id}>{skill.name}</li>)
      ) : (
        <p>No skills found</p>
      )}
    </ul>
  );
};

export default Skills;
