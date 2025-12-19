# 配置说明

## 1. 获取 RPC URL

### 方式 A: 使用 Infura

1. 访问 https://infura.io
2. 注册/登录账号
3. 创建新项目
4. 复制 Sepolia 的 HTTPS URL
5. 格式: `https://sepolia.infura.io/v3/YOUR_PROJECT_ID`

### 方式 B: 使用 Alchemy

1. 访问 https://alchemy.com
2. 注册/登录账号
3. 创建新 App (选择 Sepolia)
4. 复制 HTTPS URL
5. 格式: `https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY`

### 方式 C: 使用公共 RPC (不推荐生产环境)

https://rpc.sepolia.org

复制

## 2. 获取合约地址

在 Remix 部署合约后，复制合约地址。

格式: `0x1234567890123456789012345678901234567890`

## 3. 修改 listener.js

打开 `listener.js`，找到这两行：

```javascript
rpcUrl: 'https://sepolia.infura.io/v3/YOUR_INFURA_KEY',
marketAddress: '0xYourNFTMarketAddress',
替换为你的实际值。
