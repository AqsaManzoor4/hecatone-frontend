import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function EditProfile() {
  const { id } = useParams();  // URL se profile id lena
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    education: '',
    skills: '',
    experience: '',
    photo: null,
    photoPreview: null,
  });

  const skillsOptions = ['JavaScript', 'React', 'Node.js', 'MongoDB', 'CSS', 'Python'];

  // Load profile data from backend API when component mounts
  useEffect(() => {
    axios.get(`http://localhost:5000/api/profiles/${id}`)
      .then(res => {
        const profile = res.data;
        setFormData({
          name: profile.name || '',
          email: profile.email || '',
          contact: profile.contact || '',
          education: profile.education || '',
          skills: profile.skills || '',
          experience: profile.experience || '',
          photo: null,
          photoPreview: profile.photoUrl || '', // agar photo URL backend se mile
        });
      })
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        photo: file,
        photoPreview: URL.createObjectURL(file),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Backend ke hisaab se data prepare karo
    const dataToSend = {
      name: formData.name,
      email: formData.email,
      contact: formData.contact,
      education: formData.education,
      skills: formData.skills,
      experience: formData.experience,
      photoUrl: formData.photoPreview || '',
    };

    try {
      await axios.put(`http://localhost:5000/api/profiles/${id}`, dataToSend);
      alert('Profile updated successfully!');
      navigate('/'); // home ya profile list pe wapas le jao
    } catch (err) {
      alert('Error updating profile.');
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h2>Edit Profile</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          {formData.photoPreview ? (
            <img
              src={formData.photoPreview}
              alt="Profile Preview"
              style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover' }}
            />
          ) : (
            <div style={{
              width: 120, height: 120, borderRadius: '50%', backgroundColor: '#ddd',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555'
            }}>
              No Image
            </div>
          )}
        </div>

        <input type="file" accept="image/*" onChange={handleImageChange} />

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="contact"
          placeholder="Contact"
          value={formData.contact}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="education"
          placeholder="Education"
          value={formData.education}
          onChange={handleChange}
        />

        <select
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          required
        >
          <option value="">Select Skill</option>
          {skillsOptions.map(skill => (
            <option key={skill} value={skill}>{skill}</option>
          ))}
        </select>

        <textarea
          name="experience"
          placeholder="Experience"
          value={formData.experience}
          onChange={handleChange}
          rows="4"
        />

        <button type="submit" className="btn">Update Profile</button>
      </form>
    </div>
  );
}

export default EditProfile;


