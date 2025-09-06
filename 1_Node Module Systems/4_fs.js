const fs = require('fs');

//Files

// Read data from a file
let fileContent = fs.readFileSync('f1.txt');
console.log('data of file1-> ', fileContent);

// Overwrite content of a file
fs.writeFileSync('f2.txt','This is file 2');
console.log('data written..');

// Add content to a file
fs.appendFileSync('f3.txt','This is updated data');
console.log('data appended..');

// Delete a file
fs.unlinkSync('f2.txt');
console.log('file deleted..');

Directories

// To make a new directory or folder
fs.mkdirSync('New Directory');

// To see the files/folders in a particular folder or directory
let folderPath = 'C:\\Users\\User\\Desktop\\Scaler\\New Directory';
let folderContent = fs.readdirSync(folderPath);
console.log("File Content: ", folderContent);

// To check if a folder or directory exists
let doesExist = fs.existsSync('New Directory');
console.log(doesExist);

// To remove or delete a folder or directory
fs.rmdirSync('New Directory');