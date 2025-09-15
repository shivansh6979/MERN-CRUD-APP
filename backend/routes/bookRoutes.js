const express = require('express')
const { getAllBooks, getBookByid, addBooks, deleteBook, updateBook } = require('../controller/booksController')
const router = express.Router()


router.get('/books',getAllBooks)
router.post('/bookById',getBookByid)
router.post('/addbook',addBooks)
router.post('/removeBook',deleteBook)
router.post('/updateBook',updateBook)

module.exports =  router 
