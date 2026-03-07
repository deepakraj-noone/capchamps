const cds = require('@sap/cds');

module.exports = cds.service.impl(async function(srv){
    srv.on('printhelloworld', req=>{
        console.log(req.data.input);
        return `Hello ${req.data.input}`;
    });

    srv.on('addNums', req=>{
        let result = req.data.num1+req.data.num2;
        return result;
    });

    srv.on('myCarInfo',req=>{
        const {option} = req.data;
        let result={};
        if(option===1){
            result.product='BMW',
            result.price=1220,
            result.currency='USD',
            result.location='US'
        }else{
            result.product='AUDI',
            result.stock = 120,
            result.priceArray=[
                {
                    "Price":1220,
                    "Discount": '20%',
                    "DiscCode": 'RANGA'
                }]
            result.currency='INR',
            result.location='INDIA'            
        }
        console.log(result);
        return result;
    });
})