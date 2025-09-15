const db = require('../config/db')

const Books = {
    getAll : (callback) => {
        const sql = 'SELECT * FROM books'
        db.query(sql,callback)
    },
    insert: (values,callback) => {
        const sql = 'INSERT INTO books (title,description,price,image) VALUES (?,?,?,?)'
        db.query(sql,[values.title,values.description,values.price,values.image],callback)
    },
    delete:(id,callback) => {
        const sql = "DELETE FROM books WHERE id = ?";
        db.query(sql,[id],callback)
    },
    update:(values,callback) => {
        const {title, description, price, image, id} = values
        const sql = 'UPDATE books SET title = ? , description = ?, price = ?, image = ? where id = ?'
        db.query(sql,[title,description,price,image,id],callback)
    }
}


module.exports = Books