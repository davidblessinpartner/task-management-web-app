const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const tasksRouter = require('./routes/tasks');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use('/api/tasks', tasksRouter);

app.listen(PORT, () => {
  console.log(Server running on http://localhost:);
});
