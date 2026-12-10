import http from 'http'
import { add ,checkEvenOdd,greet,multi,sub}from '../server/index.js/task.js';


const port=3000
const app=http.createServer()

console.log(greet("Arun"));

console.log(add(10,5));


console.log(multi(8,3));
console.log(sub(8,3));
console.log(checkEvenOdd(7))




app.listen(port, ()=>{
    console.log(`Welcome to Node.js!`);

    console.log(`server run on http://local:${port}`);

})











