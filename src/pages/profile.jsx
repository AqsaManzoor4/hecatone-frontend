{/* Circle Image Preview */}
{formData.photoPreview ? (
  <img src={formData.photoPreview} alt="Profile Preview" />
) : (
  <div className="no-image">No Image</div>
)}
