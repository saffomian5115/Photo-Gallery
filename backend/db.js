import mysql from "mysql2";

const db = mysql.createConnection({
    host:'127.0.0.1',
    user:'root',
    password:'1256',
    database:'photoGallery'
})

export const promiseDb = db.promise();
export default db;