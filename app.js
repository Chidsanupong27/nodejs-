// core modules
// fs(file system)

// const fs = require('fs')
// การอ่านไฟล์แบบ synchronous
// try {
//     const data =fs.readFileSync('hello.txt','utf8')
//     console.log(data)
// } catch(err) {
//     console.error(err)
// }


// อ่านไฟล์ เขียนไฟล์ ในcomputer ของเรา 
// const content = "HEllO, nodeJS"

// fs.writeFile('greeting.txt',content,err => {
//     if(err) {
//         console.log(err)
//         return
//     }
//     console.log('file written successfully' )
// })

// path แสดงไฟล์ path 
// const path = require('path')
// const filepath = path.join('user','john','documents','report.pdf')
// console.log(filepath)


// Os ดูข้อมูลต่างๆใน pc
// const os = require('os')

// console.log(`OS Platform :${os.platform()}`)
// console.log(`total Memory :${os.totalmem()} bytes`)
// console.log(`Free Memory :${os.freemem()} bytes`)
// console.log(`Uptime :${os.uptime()} seconds`)


// สร้าง server ง่ายๆ โดยการใช้ module ของ http
const http = require('http')
const port = 3000

const server = http.createServer((req,res) => {
    res.statusCode = 200
    res.setHeader('Content-tyoe','text/plain')

    res.end('hello world')
})

server.listen(port,() => {
    console.log('Server is running..')
})