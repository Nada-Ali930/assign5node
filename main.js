const mysql2 = require("mysql2")
const express = require("express")
const app = express()

const db = mysql2.createConnection({
    host:'127.0.0.1',
    port:'3306',
    database:'ratail_store',
    user:'root',
    password:''
})

db.connect((error)=>{
    if(error){
        console.log('Fail to connect on db 🤦‍♂️');
    }else{
        console.log('db connected ❤️');
    }
})

app.use(express.json())

// db.execute(`ALTER TABLE products ADD COLUMN Catagory varchar(50) NOT NULL`,(error,result)=>{
//     if(error){
//         console.log(error); 
//     }
// })


// db.execute(`ALTER TABLE products DROP Catagory`,(error,result)=>{
//     if(error){
//         console.log(error); 
//     }
// })


// db.execute(`ALTER TABLE suppliers MODIFY contactNumber VARCHAR(15)`,(error,result)=>{
//     if(error){
//         console.log(error); 
//     }
// })


// db.execute(`ALTER TABLE products MODIFY  productName  VARCHAR(100) NOT NULL`,(error,result)=>{
//     if(error){
//         console.log(error); 
//     }
// })


// db.execute(`INSERT INTO suppliers (supplierName,contactNumber) VALUES ('FreshFoods' ,'01001234567')`,(error,result)=>{
//     if(error){
//         console.log(error); 
//     }
// })



// db.execute(`INSERT INTO products (productName,price,stockQuantity,supplierId) VALUES ('Milk',15.00,50,1),('Bread',10.00,30,1),('Eggs',20.00,40,1)`,(error,result)=>{
//     if(error){
//         console.log(error); 
//     }
// })


// db.execute(`INSERT INTO sales (productId,quantitySold,saleDate) VALUES (1,2,'2025-05-20')`,(error,result)=>{
//     if(error){
//         console.log(error); 
//     }
// })


// db.execute(`UPDATE products SET price=25.00 WHERE productId=2`,(error,result)=>{
//     if(error){
//         console.log(error);
//     }
// })


// db.execute(`DELETE FROM products  WHERE productId=3`,(error,result)=>{
//     if(error){
//         console.log(error);
//     }
// })


// db.execute(`SELECT p.productName, SUM(s.quantitySold) AS TotalSold FROM products p LEFT JOIN sales s ON p.productId = s.productId
//   GROUP BY p.productName;`,(error,result)=>{ 
//     if(error){
//         console.log(error);
//     }
//  console.log(result);
    
// })


// db.execute(`SELECT productName,stockQuantity FROM products ORDER BY stockQuantity DESC LIMIT 1`,(error,result)=>{ 
//     if(error){
//         console.log(error);
//     }
//     console.log(result);
// })


// db.execute(`SELECT * FROM suppliers WHERE supplierName LIKE 'F%'`,(error,result)=>{ 
//     if(error){
//         console.log(error);
//     }
//     console.log(result);
// })


// db.execute(`SELECT p.productName FROM products p LEFT JOIN sales s ON p.productId = s.productId
//   WHERE s.productId IS NULL;`,(error,result)=>{
//     if(error){
//         console.log(error);
//     }
//     console.log(result);
// })



// db.execute(`SELECT p.productName, s.quantitySold, s.saleDate FROM sales s JOIN products p ON s.productId = p.productId;`,(error,result)=>{ 
//     if(error){
//         console.log(error);
//     }
//     console.log(result);
// })


// db.execute(`CREATE USER 'store_manager'@'localhost' IDENTIFIED BY '1234';`,(error,result)=>{ 
//     if(error){
//         console.log(error);
//     }
// })


// db.execute(`GRANT SELECT, INSERT, UPDATE ON ratail_store.* TO 'store_manager'@'localhost';`,(error,result)=>{ 
//     if(error){
//         console.log(error);
//     }
// })


// db.execute(`REVOKE UPDATE ON ratail_store.* FROM 'store_manager'@'localhost'`,(error,result)=>{ 
//     if(error){
//         console.log(error);
//     }
// })


// db.execute(`GRANT DELETE ON ratail_store.sales TO 'store_manager'@'localhost';`,(error,result)=>{ 
//     if(error){
//         console.log(error);
//     }
// })







app.listen(3000,()=>{
    console.log(`server is running in port 3000 🚀`);
})



