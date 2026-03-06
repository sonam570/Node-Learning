const http = require('http');



const server=http.createServer ((req, res) => {
    console.log(req);
    process.exit()// stop event loop
});


const port=3000;
server.listen(port,()=>{
    console.log(`Server is running on http://localhost:3000`)
});