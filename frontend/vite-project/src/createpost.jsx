
// import React from 'react';
import axios from 'axios';

import {useNavigate} from 'react-router-dom'

function CreatePost() {

    let navigate=useNavigate()


    const handleSubmit=async(e)=>{

        e.preventDefault();

        const formData= new FormData(e.target)

        axios.post("http://localhost:3000/create-post",formData)
        .then((res)=>{

            navigate("/feed")

        })
        .catch((err)=>{

            console.log(err)
            alert("Error creating post")
        })

    }

    return (
    
        <section className="create-post">
            <h2>Create Post</h2>
            <form onSubmit={handleSubmit}>
            <input type="file" name="image" accept="image/*" />
            <input type="text" name="caption" placeholder="Enter caption" required />
           <button type="submit" className="btn btn-primary">Submit</button>
        </form>
    </section>
    )

}

export default CreatePost;