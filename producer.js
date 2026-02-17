
const {kafka} = require('./kafka.js')
const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})



rl.setPrompt('> ')
    rl.prompt()

   


    async function init(){

    const producer = kafka.producer()
    console.log("Connecting");
    producer.connect()
    console.log("Connected...");
    
    
    rl.on("line",async function(line){
    const [rider, location] = line.split(" ") 

     producer.send({
        topic: "rider-updates",
        messages:[
        {
        partition: location.toLowerCase() === "north" ? 0:1,
        key: "location-update",
        value: JSON.stringify({name: rider,location})
        },
    ],
    });

    }).on('close', async() => {
        await producer.disconnect();
    })

    }




   

init()

    // console.log("disconnecting...");
    
    // producer.disconnect();

    // console.log("disconnected...");
    






