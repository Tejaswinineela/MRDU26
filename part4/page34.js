import express from "express";
import session from "express-session";
import expressLayouts from "express-ejs-layouts"

const app = express();
app.use(expressLayouts)
app.use(express.static("public"))
app.set("layout","layout")
app.set("view engine", "ejs");
app.set("views", "views");

app.listen(8080, () => console.log("Server Started"));

app.use(express.urlencoded({ extended: true }));

app.use(
    session({
        secret: "mySecretKey",
        resave: false,
        saveUninitialized: false,
    })
);

let users = [
    { name: "Bharath", email: "bharath@gmail.com", password: "abcd" },
    { name: "Adhi", email: "adhi@gmail.com", password: "efgh" },
    { name: "Ayeesha", email: "ayeesha@gmail.com", password: "ijkl" },
];

app.get("/login", (req, res) => {
    res.render("login");
});

app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(user => user.email === email);

    if (user) {
        if (user.password === password) {
            req.session.user = user;
            res.redirect("/");
        } else {
            res.render("login", { error: "Invalid password" });
        }
    } else {
        res.render("login", { error: "User not found" });
    }
});

app.get("/register", (req, res) => {
    res.render("register");
});

app.post("/register", (req, res) => {
    users = [...users, req.body];
    res.redirect("/login");
});

app.get("/", (req, res) => {
    if (req.session.user) {
        res.render("dashboard", { users });
    } else {
        res.redirect("/login");
    }
});