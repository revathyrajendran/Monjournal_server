//import json server
const JSONServer = require('json-server')
//create server for running json file
const MONJOURNALSERVER=JSONServer.create()
//import db.json 
const router =JSONServer.router('db.json')
//create middlewares
const middleware = JSONServer.defaults()
//define port to run the app
const PORT = 3000 || process.env.PORT
//use middleware json server
MONJOURNALSERVER.use(middleware)
//define routes for client request
MONJOURNALSERVER.use(router)
//run server for client request 
MONJOURNALSERVER.listen(PORT,()=>{
    console.log(`MONJOURNALSERVER started at ${PORT} and waiting for client request`);
    
})

