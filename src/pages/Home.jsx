import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Home() {
  const [profiles, setProfiles] = useState([]);

  // Fetch profiles from backend API
  useEffect(() => {
    axios.get('http://localhost:5000/api/profiles')
      .then(res => setProfiles(res.data))
      .catch(err => console.error(err));
  }, []);

  // Delete profile
  const deleteProfile = (id) => {
    axios.delete(`http://localhost:5000/api/profiles/${id}`)
      .then(() => {
        setProfiles(profiles.filter(p => p._id !== id));
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="container">
      <h2>Profiles</h2>
      <Link to="/add" className="btn">Add New Profile</Link>

      <ul className="profile-list">
        {profiles.map(profile => (
          <li key={profile._id}>
            <div>
              <strong>{profile.name}</strong> | {profile.email}
            </div>
            <div className="actions">
              <Link to={`/edit/${profile._id}`} className="btn-edit">Edit</Link>
              <button className="btn-delete" onClick={() => deleteProfile(profile._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
