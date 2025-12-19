const { createPublicClient, http, parseAbiItem, formatEther } = require('viem');
const { sepolia } = require('viem/chains');

// ========== 配置（修改这里）==========
const CONFIG = {
  rpcUrl: 'https://sepolia.infura.io/v3/7f67bc0e209744648f0119d17a316a3b',  // 🔧 替换你的 RPC
  marketAddress: '0x1A2d3088Daabe5Be92E1D04eA35A35Ae321042C0',  // 🔧 替换你的合约地址
};

// ========== 创建客户端 ==========
const client = createPublicClient({
  chain: sepolia,
  transport: http(CONFIG.rpcUrl),
});

// ========== 工具函数 ==========
function formatAddress(addr) {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

function formatPrice(price) {
  return formatEther(price) + ' ETH';
}

function getTimestamp() {
  return new Date().toLocaleString('zh-CN', { 
    timeZone: 'Asia/Shanghai',
    hour12: false 
  });
}

// ========== 监听 NFTListed 事件 ==========
async function watchListedEvents() {
  console.log('🎯 开始监听 NFT 上架事件...\n');
  
  client.watchEvent({
    address: CONFIG.marketAddress,
    event: parseAbiItem('event NFTListed(bytes32 indexed listingId, address indexed seller, uint256 tokenId, uint256 price)'),
    onLogs: (logs) => {
      logs.forEach((log) => {
        console.log('📦 ========== NFT 上架事件 ==========');
        console.log('⏰ 时间:', getTimestamp());
        console.log('👤 卖家:', formatAddress(log.args.seller));
        console.log('🎫 TokenID:', log.args.tokenId.toString());
        console.log('💰 价格:', formatPrice(log.args.price));
        console.log('🆔 上架ID:', log.args.listingId);
        console.log('📦 区块:', log.blockNumber.toString());
        console.log('🔗 交易:', log.transactionHash);
        console.log('=====================================\n');
      });
    },
  });
}

// ========== 监听 NFTBought 事件 ==========
async function watchBoughtEvents() {
  console.log('🎯 开始监听 NFT 购买事件...\n');
  
  client.watchEvent({
    address: CONFIG.marketAddress,
    event: parseAbiItem('event NFTBought(bytes32 indexed listingId, address indexed buyer, address indexed seller, uint256 tokenId, uint256 price)'),
    onLogs: (logs) => {
      logs.forEach((log) => {
        console.log('💰 ========== NFT 购买事件 ==========');
        console.log('⏰ 时间:', getTimestamp());
        console.log('🛒 买家:', formatAddress(log.args.buyer));
        console.log('👤 卖家:', formatAddress(log.args.seller));
        console.log('🎫 TokenID:', log.args.tokenId.toString());
        console.log('💵 成交价:', formatPrice(log.args.price));
        console.log('🆔 上架ID:', log.args.listingId);
        console.log('📦 区块:', log.blockNumber.toString());
        console.log('🔗 交易:', log.transactionHash);
        console.log('=====================================\n');
      });
    },
  });
}

// ========== 启动监听 ==========
async function main() {
  console.log('\n🚀 ========================================');
  console.log('   NFT Market 事件监听器');
  console.log('========================================');
  console.log('📍 合约地址:', CONFIG.marketAddress);
  console.log('🌐 网络: Sepolia Testnet');
  console.log('⏰ 启动时间:', getTimestamp());
  console.log('========================================\n');
  
  try {
    // 测试连接
    const blockNumber = await client.getBlockNumber();
    console.log('✅ 连接成功! 当前区块:', blockNumber.toString());
    console.log('');
    
    // 启动监听
    await watchListedEvents();
    await watchBoughtEvents();
    
    console.log('✅ 监听器运行中... (按 Ctrl+C 退出)\n');
    console.log('等待事件发生...\n');
    
  } catch (error) {
    console.error('❌ 启动失败:', error.message);
    console.error('\n请检查:');
    console.error('1. RPC URL 是否正确');
    console.error('2. 合约地址是否正确');
    console.error('3. 网络连接是否正常\n');
    process.exit(1);
  }
}

// 启动
main().catch((error) => {
  console.error('❌ 错误:', error);
  process.exit(1);
});

// 优雅退出
process.on('SIGINT', () => {
  console.log('\n\n👋 监听器已停止');
  console.log('⏰ 停止时间:', getTimestamp());
  console.log('');
  process.exit(0);
});
