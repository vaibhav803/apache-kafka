const {kafka} = require("./kafka.js")

const group = process.argv[2]

async function consumer(){

    const consumer = kafka.consumer({groupId : group})

    console.log("connecting");
    
    consumer.connect()

    console.log("Connected");


    await consumer.subscribe({
        topics: ["rider-update"],
        fromBeginning: true
    })

    await consumer.run({
        eachMessage: async((topic,partition,message,pause) => {
            console.log(`Group: ${group} Topic:${topic}, PART:${partition}`,message.value.String());
            
        })
    })

}

consumer()