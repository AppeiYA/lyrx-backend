const express = require("express");

const app = express();

app.set("port", 3000);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.type("text/plain");
  res.status(500);
  res.send("500 - Internal Server Error");
});

app.get('/', (req, res)=>{
    res.type('text/plain');
    res.status(200);
    res.send('The LYRX API');
})

app.get('/about', (req, res)=> {
    res.type('text/plain');
    res.status(200);
    res.send("About Lyrx API");
})

app.use((req, res)=> {
    res.type('text/plain');
    res.status(404);
    res.send("404 - NOT FOUND");
})


app.listen(app.get("port"), () => {
  console.log(
    "Server running at http://localhost:" +
      app.get("port") +
      ". Ctrl+C to terminate"
  );
});




