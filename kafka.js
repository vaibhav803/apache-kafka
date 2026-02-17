const { Kafka } = require("kafkajs");


exports.kafka = new Kafka({
    clientId: "my-app",
    brokers: ["10.243.50.188:9092"]
});

