const express = require('express');
const urlRoute = require('./routes/url');
const { connectMongoDb } = require('./connection');
const URL = require('./models/url');

const app = express();
const PORT = 8002;

//DB Connection
connectMongoDb('mongodb://localhost:27017/node-short-url').then(() => {
  console.log('Database Connected Successfully...!!');
});

//middlewares
app.use(express.json());

//Routes
app.use('/url', urlRoute);

app.get('/:shortId', async (req, res) => {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    },
  );
  res.redirect(entry.redirectURL);
});

app.listen(PORT, () => {
  console.log(`Server started at PORT: ${PORT}`);
});
