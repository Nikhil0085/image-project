import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'

const Feed = () => {
    const [posts, setPosts] = useState([{
        id: 1,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        caption: "Beautiful scenery"

    }])
    useEffect(() => {
        axios.get("http://localhost:5000/posts")
            .then((response) => {
                console.log(response.data);
                setPosts(response.data.posts);
               
            })
          
    },[])
  return (
    <div>
      <section className="feed-section">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Feed
