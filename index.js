import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import dotenv from "dotenv"

dotenv.config();

const app = express();
const port = 3000;

// Configuration of Data Base
const db = new pg.Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});
db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let currentUserId = 1;


// Function to get user data from postgres Data Base
async function allUsers () {
  const result = await db.query("SELECT * FROM users ORDER BY id ASC");
  return result.rows
}

// Function to get visite_countries table data
async function checkVisisted() {
  const result = await db.query("SELECT country_code FROM visited_countries WHERE user_id = $1",
    [currentUserId]
  );
  let countries = [];
  result.rows.forEach((country) => {
    countries.push(country.country_code);
  });
  return countries;
}

// Page loading time route
app.get("/", async (req, res) => {
  const countries = await checkVisisted();
  const users = await allUsers();
  const index = users.findIndex(user => user.id === Number(currentUserId));
  console.log(users[index])

  res.render("index.ejs", {
    countries: countries,
    total: countries.length,
    users: users,
    color: users[index].color,
  });
});


// Adding items to the database
app.post("/add", async (req, res) => {
  const input = req.body["country"];

  try {
    const result = await db.query(
      "SELECT country_code FROM countries WHERE LOWER(country_name) = $1",
      [input.toLowerCase()]
    );

    const data = result.rows[0];
    const countryCode = data.country_code;
    try {
      await db.query(
        "INSERT INTO visited_countries (country_code, user_id) VALUES ($1, $2)",
        [countryCode, currentUserId]
      );
      res.redirect("/");
    } catch (err) {
      console.log(err);
    }
  } catch (err) {
    console.log(err);
  }
});

// Handles user switch on tab toggle
app.post("/user", async (req, res) => {
  currentUserId = req.body.user
  if (currentUserId) {
      console.log(currentUserId)
      res.redirect("/")
  } else {
    res.render("new.ejs")
  }

});


// To add new users
app.post("/new", async (req, res) => {

  const userName = (req.body["name"]).trim().replace(/\s+/g," ");
  const color = req.body["color"];
  if (!userName || !color) {
    return res.render ("new.ejs", {name: "Enter a Name and Pick a Color"})
  } else {
    const result = await db.query("INSERT INTO users (name,color) VALUES ($1,$2) RETURNING id",[userName,color] )
    currentUserId = result.rows[0].id;
    res.redirect("/")

  }

});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
