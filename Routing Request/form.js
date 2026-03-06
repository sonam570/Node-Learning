const http = require('http');
const fs =require('fs');


const server=http.createServer ((req, res) => {
    console.log(req.url, req.method, req.headers);


    if (req.url ==='/'){

    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Request and response</title></head>')
    res.write('<body><h1>Enter Your Details</h1>')
    
    res.write('<form action="/submit-details" method="POST">');
    res.write('<input type="text" name="username" placeholder="enter User name"><br><br>');
    res.write('<lable for="gender">Gender:</lable>');
    res.write('<input type="radio" id="male" name="gender" value="male"/>')
    res.write('<lable for="male">Male</lable>');
    res.write('<input type="radio" id="female" name="gender" value="female"/>')
    res.write('<lable for="male">Female</lable><br><br>');
    res.write('<button type="submit"> Submit </button>')
    res.write('</form>');
    res.write('</body>')
    res.write('</html')
    return res.end();

    } else if (req.url.toLowerCase() ==="/submit-details" && req.method =="POST"){
      fs.writeFileSync ('user.txt', 'Sonam')  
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