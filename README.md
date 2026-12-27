# 简账

简账是我每天都在用的记账网站，也是我做的第一个项目。

线上地址：[https://xqj0423.pw](https://xqj0423.pw)

![简账账本界面](docs/assets/screenshot.png)

## 它能干什么

- 平时可以手动记一笔收入或支出。记错了可以编辑或删除。
- 有现成的账单，可以导入 CSV、TSV 或 XLSX 文件，先预览再确认。
- 在 iPhone 上用快捷指令选一张付款截图，识别成功后就能入账。
- 想查某天花了多少钱，点一下日历上的日期就能看当天明细。
- 分类统计里能看到这个月各类支出占了多少。
- 可以把账本备份成 JSON 文件，也可以从备份恢复。恢复会替换当前账本。

## 为什么做这个

一开始就是想做一个属于自己的网站。后来做成了简账，每天花了多少钱，我都记在这里。

## 怎么跑起来的

页面用原生 HTML、CSS 和 JavaScript 写成。Vercel 上的一个 Node.js 函数把请求转发给腾讯云上的 TypeScript 服务，账目存在 CloudBase 里。导入账单时，浏览器直接解析文件。用截图记账时，iPhone 先做文字识别（OCR），后端只解析识别出的文字。

## 本地运行

需要 Node.js 22 和 Python 3。本地预览要连一个能通过 HTTPS 访问的账目后端。如果需要自己搭建，先看[后端配置](docs/部署.md)。

把根目录的 [.env.example](.env.example) 复制为 `.env.local`，填好两个变量。

- `LEDGER_UPSTREAM_ORIGIN` 填后端的 HTTPS 地址，只写协议和主机名（可带端口），末尾不加斜杠。
- `BOOK_PUBLIC_ACCESS` 设为 `false`，也可以删掉这一行。设为 `true` 会导致启动失败。

```bash
npm install
npm test
npm run audit:public
npm run dev
```

启动后打开 `http://localhost:3000`。测试用的是模拟数据，预览时的改动会写入你配置的后端。

## 部署和安全

- 更新前先导出备份，核对 CloudBase 环境、集合和文档 ID，别用空账本覆盖原来的数据。
- Vercel 和腾讯云两边都要关闭 `BOOK_PUBLIC_ACCESS`。
- 密钥、个人快捷指令配置和账本备份都别提交到仓库。

Vercel 和腾讯云后端要分别发布。具体步骤见[部署说明](docs/部署.md)。

## 许可证

项目代码采用 [MIT 许可证](LICENSE)，第三方资源保留各自的许可声明。
