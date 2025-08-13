import express from 'express';
import Book from '../models/Book.js';

const router = express.Router();

router.post('/', async(req, res)=>{
    try{
        const {title,authorId,CategoryIds,price}= req.body;
        const book = new Book({title,author:authorId,categories:CategoryIds,price});
        await book.save();
        res.status(201).json(book);
    }catch(err){
        res.status(400).json({error:err.message});
    }
});

router.get('/',async(req,res)=>{
    try{
        const books =await Book.find()
        .populate('author','name', 'country')
        .populate('categories','name')
    }catch(err){
        console.log("error in getting data")
    }
});

export default router