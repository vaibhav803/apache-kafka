const {kafka} = require("./kafka.js")


async function init(){


    
    const admin = kafka.admin()
    console.log("connecting to admin")

    admin.connect()
    console.log("connected to admin..")

    console.log("Creating topic [rider-updates]")
    await admin.createTopics({
        topics: [
            {
                topic: "rider-updates",
                partitions: 2,
            }
        ]


    })

    console.log("Disconnecting from topic")
    admin.disconnect()
    console.log("Disconnected");
    
}


init()