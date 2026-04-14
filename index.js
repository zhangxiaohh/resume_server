const http = require('http')
const fs = require('fs')
const path = require('path')

const resumePath = path.join(__dirname, 'resume.html')

//创建服务器,用来处理浏览器的请求
const server = http.createServer((req, res) => {
  const url = req.url
  console.log(req.url)
  if (url === '/' || url === '/home') {
    // 返回简历页面
    fs.readFile(resumePath, (err, data) => {
      if (err) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end('<h1>服务器错误</h1>')
        return
      }
      res.end(data)
    })
  } else if (url === '/project') {
    // 返回项目JSON
    const project = [
      { id: 1, name: '瑞霞', desc: '王中王' },
      { id: 2, name: '雅雯', desc: '小可爱' },
    ]
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.end(JSON.stringify(project))
  } else {
    // 404 页面
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.end('<h1>404 Not Found</h1>')
  }
})

server.listen(8080, () => {
  console.log('服务器启动成功，访问地址http://127.0.0.1:8080')
})
