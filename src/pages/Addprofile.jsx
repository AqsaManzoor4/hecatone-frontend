import React, { useState } from 'react';
import axios from 'axios';

function AddProfile() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    education: '',
    skills: '',
    experience: '',
    photo: null, // For image file
    photoPreview: null, // For preview display
  });

  // Skills options
  const skillsOptions = ['JavaScript', 'React', 'Node.js', 'MongoDB', 'CSS', 'Python'];

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle image upload & preview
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

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple form data to send (without image upload)
    // For real image upload, backend needs to handle multipart/form-data (skip here)
    const dataToSend = {
      name: formData.name,
      email: formData.email,
      contact: formData.contact,
      education: formData.education,
      skills: formData.skills,
      experience: formData.experience,
      photoUrl: formData.photoPreview || '', // Just storing preview URL for demo
    };

    try {
      await axios.post('http://localhost:5000/api/profiles', dataToSend);
      alert('Profile added successfully!');
      // Reset form
      setFormData({
        name: '',
        email: '',
        contact: '',
        education: '',
        skills: '',
        experience: '',
        photo: null,
        photoPreview: null,
      });
    } catch (err) {
      alert('Error adding profile.');
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h2>Add Profile</h2>
      <form onSubmit={handleSubmit}>

        {/* Circle Image Preview */}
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

        {/* Skills Dropdown */}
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

        <button type="submit" className="btn">Add Profile</button>
      </form>
    </div>
  );
}

export default AddProfile;
