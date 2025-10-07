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
// const http = require('http')

// const url = require('url')

// const server = http.createServer((req, res) => {

    // const parsedUrl = url.parse(req.url, true)
    // const path = parsedUrl.pathname
    // const query = parsedUrl.query

    // if (path === '/search') {
    //     res.statusCode = 200
    //     res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    //     const searchTerm = query.q || 'ไม่ได้ระบุคำค้นหา'
    //     res.end(`คำค้นหาของคุณคือ : ${searchTerm}`)
    // } else {
    //     res.statusCode = 404
    //     res.end('ไม่พบหน้านี้')
    // }

    // res.statusCode = 200;
    // res.setHeader('Content-Type','text-plain; charset=utf-8')

    // const userAgent = req.headers['user-agent'] || 'ไม่พบ User=Agent'
    // res.end(`User=Agent ของคุณคือ: ${userAgent}`)

    // res.statusCode = 200
    // res.setHeader('Content-Type', 'application/json')
    
    // const htmlContent = `
    //     <!DOCTYPE html>
    //     <html lang="en">
    //         <head> 
    //             <meta charset = "UTF-8">
    //             <title> HTML Response </title>
    //         </head>
    //         <body> 
    //             <h1> Welcome to HTML Page </h1>
    //             <p>This is content from server </p>
    //         </body>
    //     </html>
    // `

 
    // if (req.url === '/') {
    //     res.end(htmlContent)
    // } else if (req.url === '/about') {
    //     res.end('เกี่ยวกับเรา')
    // } else if (req.url === '/contact') {
    //     res.end('ติดต่อเรา')
    // } else {
    //     res.statusCode = 404
    //     res.end('ไม่พบหน้านี้')
    // }
const express = require('express')
const app = express()
const port = 3000
const path = require('path')

const usersRouter = require('./routes/users')

// ให้ Express เสิร์ฟไฟล์ static จากโฟลเดอร์ public
app.use(express.static(path.join(__dirname, 'public')))

// middleware สำหรับบันทึกข้อมูล
const loggerMiddleware = (req, res, next) => {
    console.log(`Request received at: ${new Date().toISOString()}`)
    console.log(`Method: ${req.method}, URL: ${req.url}`)
    next()
}

app.use(loggerMiddleware)
app.use('/users', usersRouter)



app.listen(port, () => {
    console.log('Server is running..')
})
