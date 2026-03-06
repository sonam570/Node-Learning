const http = require('http');
const server=http.createServer ((req, res) => {
    console.log(req.url, req.method, req.headers);


    if (req.url ==='/'){

    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Request and response</title></head>')
    res.write('<body><h1>Welcome to home page </h1></body>')
    res.write('</html')
    return res.end();
    } else if(req.url === '/product'){
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Request and response</title></head>')
    res.write('<body><h1>Welcome to Product</h1></body>')
    res.write('</html')
     return res.end();
    }
     res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Request and response</title></head>')
    res.write('<body><h1>Like / share / learn </h1></body>')
    res.write('</html')
     return res.end();

});


const port=3000;
server.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`)
});