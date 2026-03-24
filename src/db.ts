import mysql from "mysql2/promise";

export const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Abcd@123',
    database: 'myapp',
})