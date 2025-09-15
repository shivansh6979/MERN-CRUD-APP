const Books = require("../models/booksModel")

const addBooks = (req,res) =>{
    if(!req.body.title || !req.body.description || !req.body.price || !req.body.image) return res.status(400).json({status:'FAILED',message:'All fields are required'})
    const {title, description, price, image} = req.body

    Books.insert({title, description, price, image},(err,result) => {
        if(err){
            res.status(500).json({status:'ERROR',error:err.message})
        }
        res.status(201).json({message:'Books Created Successfully!',result,status:'SUCCESS'})
    })
}
const getBookByid = () => {}
const getAllBooks = (req,res) =>{
    Books.getAll((err,result)=>{
        if(err) return res.status(500).json({status:'ERROR',error:err.message})
            res.json({message:'Books Fetched Successfully!',status:'SUCCESS',data:result})
    })
}

const deleteBook = (req,res) => {
    const {id} = req.body
    Books.delete(id,(err,result)=>{
        if(err) return res.status(500).json({status:'ERROR',message:err.message})
        res.status(200).json({status:'SUCCESS',message:'Book Deleted Successfully!'})
    })
}

const updateBook = (req,res) => {
    Books.update(req.body,((err,result)=>{
        if(err) return res.status(500).json({status:'ERROR',message: err.message})
            res.status(200).json({status:'SUCCESS',message:'Book Updated Successfully!'})
    }))
}


module.exports = {
    addBooks,
    deleteBook,
    getAllBooks,
    getBookByid,
    updateBook
}
