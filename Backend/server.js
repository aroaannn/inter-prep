require("dotenv").config()
const app= require("./src/app")
const connectToDB= require("./src/config/database")


connectToDB()


app.get('/', (req, res) => {
    res.send('Backend server is running!');
  });

app.listen(3000,()=>{
    console.log("server is running on  port 3000")
})