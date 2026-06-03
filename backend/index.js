require('dotenv').config();
const express = require('express');
const multer = require('multer');
const cors = require('cors');

const app = express();

const postModel = require('./src/models/postmodels');
const uploadfile = require('./src/services/storage.service');
const port = 5000;
const connectDB = require('./src/db/db');
connectDB();
app.use(cors());
app.use(express.json());
const upload = multer({ storage: multer.memoryStorage() });

app.post('/create-post', upload.single('image'), async (req, res) => {
    
    // const { image, caption } = req.body;
   
    const result = await uploadfile(req.file.buffer);
   const post = new postModel({
        image: result.url,
        caption: req.body.caption
    })
    await post.save();  
    return res.json({ 
        message: "Post created successfully",
        post
        
     });

    console.log(result);

})
app.get("/posts", async (req, res) => {
    const posts = await postModel.find();
    return res.json({
        message: "Posts fetched successfully",
        posts
        
    })
})

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});


