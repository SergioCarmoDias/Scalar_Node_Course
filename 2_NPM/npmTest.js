var figlet = require('figlet');

figlet('Figlet text!!..', function(err, data){
    if(err){
        console.log("Something went wrong...");
        console.log(err);
        return;
    }console.log(data);
});