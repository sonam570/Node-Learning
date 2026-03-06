const { URLSearchParams } = require("node:url");

const sumRequestHandler = (req, res) => {

    console.log('In Sum Request Handler', req.url);

    const body = [];

    req.on('data', chunk => body.push(chunk));

    req.on('end', () => {

        const bodyStr = Buffer.concat(body).toString();

        const params = new URLSearchParams(bodyStr);

        const bodyObj = Object.fromEntries(params);

        console.log(bodyObj);

        const first = Number(bodyObj.first);
        const second = Number(bodyObj.second);

        const result = first + second;

        console.log(result);

        res.setHeader('Content-Type', 'text/html');

        res.write(`
            <html>
            <head><title>Result</title></head>
            <body>
                <h1>Result: ${result}</h1>
                <a href='/calculator'>Back</a>
            </body>
            </html>
        `);

        return res.end();
    });
}

exports.sumRequestHandler = sumRequestHandler;