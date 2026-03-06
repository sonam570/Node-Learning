console.log('Learning Mern Stack');

const fs=require('fs');
fs.writeFile('output.txt', 'WritingFile', (err) =>{
    if (err) console.log('error Occured');
    else console.log('file written succesfully');
})