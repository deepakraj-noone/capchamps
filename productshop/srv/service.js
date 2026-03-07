const cds = require('@sap/cds');

module.exports = cds.service.impl(async function(srv){
    srv.on('printhelloworld', req=>{
        console.log(req.data.input);
        return `Hello ${req.data.input}`;
    });

    srv.on('addNums', req=>{
        return req.data.num1+req.data.num2;
    });
})