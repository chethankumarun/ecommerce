const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Harshith@89",
    database: "ecommerce"
});

db.connect((err) => {
    if(err){
        console.log("Database connection failed");
    } else {
        console.log("Connected to MySQL");
    }
});



// USER REGISTER API

app.post("/register", (req, res) => {

    const { fullname, email, password } = req.body;

    const sql = `
        INSERT INTO users(fullname,email,password)
        VALUES(?,?,?)
    `;

    db.query(sql,
        [fullname, email, password],
        (err, result) => {

        if(err){
            res.send(err);
        } else {
            res.send("User Registered Successfully");
        }
    });
});




// GET PRODUCTS API

app.get("/products", (req, res) => {

    const sql = `SELECT * FROM products`;

    db.query(sql, (err, result) => {

        if(err){
            res.send(err);
        } else {
            res.json(result);
        }
    });
});




// ADD TO CART API

app.post("/add-to-cart", (req, res) => {

    const { user_id, product_id, quantity } = req.body;

    // Fetch price from products table

    const productSql = `
        SELECT price FROM products
        WHERE product_id = ?
    `;

    db.query(productSql, [product_id], (err, productResult) => {

        if(err){
            res.send(err);
        } else {

            const price = productResult[0].price;

            const cartSql = `
                INSERT INTO cart(user_id, product_id, quantity, price)
                VALUES(?,?,?,?)
            `;

            db.query(cartSql,
                [user_id, product_id, quantity, price],
                (err, result) => {

                if(err){
                    res.send(err);
                } else {
                    res.send("Product Added To Cart");
                }
            });
        }
    });
});




app.listen(3000, () => {
    console.log("Server running on port 3000");
});