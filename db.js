const sql = require('mssql');

// Введіть свої дані:
// configuration for connecting to a local SQL Express instance
// make sure TCP/IP is enabled in SQL Server Configuration Manager and
// the SQL Server service is running. If you use Windows authentication
// you can either specify `authentication` or use a driver such as
// `msnodesqlv8` with `trustedConnection: true`.
const config = {
    // use plain host name here; instanceName is provided separately
    server: "192.168.0.214",
    database: "UserDatabase",
    // uncomment and set user/password if you prefer SQL login
    user: "sa",
    password: "452577",
    options: {
        // for a named instance (SQLEXPRESS) specify the instanceName
        instanceName: "SQLEXPRESS",
        trustServerCertificate: true,
        encrypt: false,
        // you may also specify port: 1433 if you configured a fixed port
        // port: 1433
    },
    // for Windows (integrated) authentication with the tedious driver;
    // omit this block if you supply user/password above
    // authentication: {
    //     type: "default"
    // }
};

// Підключення
async function connectDB() {
    try {
        const pool = await sql.connect(config);
        console.log(' Підключення до бази успішне!');
        return pool;
    } catch (err) {
        console.error(' Помилка підключення:', err);
    }
}

module.exports = { connectDB, sql };