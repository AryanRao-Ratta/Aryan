const fs = require('fs');

const readStream = fs.createReadStream('xyz.txt');
const writeStream = fs.createWriteStream("output.txt");

readStream.on('data', (chunk)=>{
    writeStream.write(chunk);
});

readStream.on('end', () => {
    console.log("File copied successfully");
});

readStream.on('error', (err) => {
    console.log("Error:",err);
});
//fsad-cse.vercel.app