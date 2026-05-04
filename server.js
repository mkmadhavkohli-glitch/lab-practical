// we are importing Express
const express = require("express"); 
const app = express();

const PORT = 3000;

// for reading json data. this is used to read JSON data from request body
app.use(express.json()); 

// simple middleware time print kar raha hai
// method + URL print kar raha hai (GET /users)
app.use((req, res, next) => {
    let time = new Date();
    console.log("Request received at:", time);
    console.log(req.method + " " + req.url);
    next();
});

// simple array (like database) ,data temporarily store hota hai (server band → data gaya)
let users = [];

// home route
app.get("/", (req, res) => {
    res.json({
        message: "Server Running",
        time: new Date()
    });
});

// get all users ,Yeh sab users return karega
app.get("/users", (req, res) => {
    res.json({
        message: "All users",
        time: new Date(),
        data: users
    });
});

// add user ,
app.post("/users", (req, res) => {
    let name = req.body.name;
    let email = req.body.email;

    // check empty
    if (!name || !email) {
        return res.json({
            message: "Name or email missing",
            time: new Date()
        });
    }

    // check duplicate email
    let found = false;
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email) {
            found = true;
        }
    }

    if (found) {
        return res.json({
            message: "Email already exists",
            time: new Date()
        });
    }

    let user = {
        id: users.length + 1,
        name: name,
        email: email
    };

    users.push(user);

    res.json({
        message: "User added",
        time: new Date(),
        data: user
    });
});

// delete user
app.delete("/users/:id", (req, res) => {
    let id = parseInt(req.params.id);

    let index = -1;

    for (let i = 0; i < users.length; i++) {
        if (users[i].id === id) {
            index = i;
        }
    }

    if (index === -1) {
        return res.json({
            message: "User not found",
            time: new Date()
        });
    }

    users.splice(index, 1);

    res.json({
        message: "User deleted",
        time: new Date()
    });
});

// get user by id (bonus)
app.get("/users/:id", (req, res) => {
    let id = parseInt(req.params.id);

    let user = null;

    for (let i = 0; i < users.length; i++) {
        if (users[i].id === id) {
            user = users[i];
        }
    }

    if (!user) {
        return res.json({
            message: "User not found",
            time: new Date()
        });
    }

    res.json({
        message: "User found",
        time: new Date(),
        data: user
    });
});

// login route
app.post("/login", (req, res) => {
    let email = req.body.email;
    let password = req.body.password;

    if (!email || !password) {
        return res.json({
            message: "All fields required",
            time: new Date()
        });
    }

    if (email === "admin@gmail.com" && password === "1234") {
        res.json({
            message: "Login Success",
            time: new Date()
        });
    } else {
        res.json({
            message: "Invalid Credentials",
            time: new Date()
        });
    }
});

// start server
app.listen(PORT, () => {
    console.log("Server started on port 3000");
});