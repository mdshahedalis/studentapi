const app = require('../app')
const secret = require('../secret/secret')
const port =secret.port;

app.listen(port, ()=>{
    console.log(`server is running on port http://localhost:${port}`);  
})