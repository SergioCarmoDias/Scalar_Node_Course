const os = require('os');

console.log(os.arch());              //system architecture x32 or x64
console.log(os.platform());          //platform win32
console.log(os.networkInterfaces()); //network details
console.log(os.cpus());              //details of cpu( config, graphics, processor)
console.log(os.totalmem());          //System memory(total)
console.log(os.freemem());           //System memory(free)