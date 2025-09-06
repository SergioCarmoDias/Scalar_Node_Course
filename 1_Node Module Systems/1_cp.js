const cp = require('child_process');
// execSync function is used to execute commands of command prompt

// 'calc' - opens the calculator
cp.execSync('calc');

// 'start chrome' - opens chrome browser
cp.execSync('start chrome');
cp.execSync('start chrome https://google.com');
// also can be used to open a specific website

// 'node filename.js' - executes the Jsfile
console.log('Output: ' + cp.execSync('node "Node Module Systems/demo.js"'));