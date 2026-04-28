const WebSocket = require("ws");

const webSocketPort = 6421;
const server = new WebSocket.Server({port: webSocketPort},()=>{
    console.log(`create new server socket in port : ${webSocketPort}.....`);
});

const clients = new Map();

server.on('connection', ws => {
    let clientId = null;
    console.log("new Client connected..");

    ws.on('message', message => {
            try {
            const data = JSON.parse(message); //מדפיס בטרמינל
            console.log(data);

             if (data.id && !clientId) {
                clientId = data.id;
                clients.set(clientId, ws);
                return;
            }

            if (data.to && data.message) {
                const target = clients.get(data.to);
                if (target) {
                    target.send(data.message);
                }
            }

        } catch (error) {
            console.log(error);
        }

    });

    ws.send("welcome my Server..");
    ws.on('close',()=>console.log("client is deconnected.."));
});