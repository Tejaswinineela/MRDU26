const obj=[
    {
        name:"Wipro",
        lastPrice:200,
        currPrice:250,
    },
    {
        name:"Deloitte",
        lastPrice:100,
        currPrice:150,
    },
    {
        name:"HDFC",
        lastPrice:100,
        currPrice:170,
    }
];
function calc(obj){
    console.log(obj.lastPrice);
    obj.growth(obj.lastPrice-obj.currPrice)
    obj.growthper((obj.growth*100)/obj.lastPrice)
}
calc(obj[0])
calc(obj[1])
