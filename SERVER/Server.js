//EXTERNAL MODULE IMPORTS 

const express = require("express");
require("dotenv").config();
const cors = require("cors")


//INTERNAL MODULE IMPORT


const dbSetup = require("./CONFIG/dbSetup");
const userAuthRoutes = require("./USER/userAuthenticationRoutes");
const authenticateUserRoutes = require("./USER/userAuthorizedRoutes");
const authenticate = require("./MIDDELWARES/userAuth");



//MIDDELWARE
const app = express();
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({extended:true}));



// USER ROUTES 

app.use(`/api/${process.env.APP_VERSION}/user/auth`, userAuthRoutes)


app.use(`/api/${process.env.APP_VERSION}/user`,authenticate, authenticateUserRoutes)



// CONNECT DATABASE 
dbSetup()
    .then(() => {
        app.listen(process.env.PORT, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });
    })
    .catch((err) => {
        console.log(err);
    });