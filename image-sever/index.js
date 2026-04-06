const express = require('express');
const app = express();
const path = require('path');

// 开放 public 文件夹，让图片可以访问
app.use('/images', express.static(path.join(__dirname, 'public')));

// 测试接口
app.get('/', (req, res) => {
  res.send('图片服务运行成功！');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log('服务已启动：http://localhost:' + port);
});