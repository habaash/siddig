const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json())
app.use(cors());

mongoose.connect(process.env.MONGO_URI,{
  useNewUrlParser:true,
  useUnifiedTopology:true
}).then(()=> console.log("Connected To database")).catch( err => console.log("Error To Connect To Database",err))

app.use("/api/notics", require("./routes/notics"));
app.use("/api/answers", require("./routes/answers"));
app.use("/api/questions", require("./routes/question"));
app.use("/api/users", require("./routes/users"));
app.use("/api/myPost", require("./routes/myPost"));
app.use("/api/mostQ", require("./routes/mostQ"));
app.use("/api/notic_done", require("./routes/notic_done"));
app.use("/api/trans_notic", require("./routes/trans_notic"));


const PORT = process.env.PORT || 500 ;
app.listen(PORT , ()=> console.log(`it working successfully in http://localhost:${PORT}`))
