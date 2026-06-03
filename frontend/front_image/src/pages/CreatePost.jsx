import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const CreatePost = () => {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    axios.post("http://localhost:5000/create-post", formData)
      .then((response) => {
        navigate("/feed");
        // console.log(response);
        // alert("Post created successfully");
      })
      .catch((error) => {
        console.error(error);
        alert("Error creating post");
      });
    
    
  }
  return (
    <div>
          <section className='create-post-section'>
              <h1>Create Post</h1>
              <form onSubmit={handleSubmit}>
                  <input type="file" name='image' accept='image/*' />
                  <input type="text" name='caption' placeholder='Enter caption' required />
                  <button type='submit'>Submit</button>
              </form>
              
      </section>
    </div>
  )
}

export default CreatePost
