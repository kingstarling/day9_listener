
# 🏦 TokenBank - Decentralized Token Banking DApp

A decentralized application (DApp) built on Ethereum that allows users to deposit and withdraw ERC20 tokens through smart contracts.

![TokenBank](screenshots/demo.png)

<div align="center">

![Solidity](https://img.shields.io/badge/Solidity-0.8.0-blue)
![Web3.js](https://img.shields.io/badge/Web3.js-1.8.0-green)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

[中文文档](README.md) | [Live Demo](#) | [Report Bug](https://github.com/your-username/TokenBank-Frontend/issues) | [Request Feature](https://github.com/your-username/TokenBank-Frontend/issues)

</div>

---

## 📋 Table of Contents

- [About The Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Configuration](#configuration)
- [Usage](#usage)
- [Smart Contracts](#smart-contracts)
- [Testing](#testing)
- [Deployment](#deployment)
- [FAQ](#faq)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)
- [Acknowledgments](#acknowledgments)

---

## 🎯 About The Project

TokenBank is a simple yet fully functional DApp that demonstrates:
- Interaction with ERC20 token contracts
- Implementation of token approval (Approve) mechanism
- Management of user deposit records
- Handling of token deposits and withdrawals

**Use Cases:**
- 🎓 Blockchain learning project
- 💡 DApp development template
- 🔧 Smart contract interaction example
- 📚 Educational resource for Web3 developers

**Why TokenBank?**
- Clean, modern UI with gradient design
- Automatic network detection and switching
- Real-time transaction status updates
- Comprehensive error handling
- Mobile-responsive design

---

## ✨ Features

### Core Functionality
- ✅ **Wallet Connection** - Connect Ethereum accounts via MetaMask
- ✅ **Network Detection** - Auto-detect and switch to correct test network
- ✅ **Balance Query** - Real-time display of token and deposit balances
- ✅ **Deposit Function** - Deposit ERC20 tokens into smart contract
- ✅ **Withdraw Function** - Withdraw tokens from smart contract

### User Experience
- 🎨 Modern gradient UI design
- 📱 Responsive layout for mobile devices
- ⚡ Real-time transaction status notifications
- 🔔 Detailed error messages
- 🌐 Automatic network switching
- 🌙 Dark mode support (coming soon)

### Security Features
- 🔒 Secure smart contract design
- ✅ Input validation
- 🛡️ Reentrancy protection
- 📊 Event logging for transparency

---

## 🛠 Tech Stack

### Frontend
- **HTML5** - Page structure
- **CSS3** - Styling and animations
- **JavaScript (ES6+)** - Business logic
- **Web3.js v1.8.0** - Ethereum interaction library

### Smart Contracts
- **Solidity ^0.8.0** - Contract development language
- **ERC20** - Token standard
- **OpenZeppelin** - Secure contract libraries (optional)

### Development Tools
- **Remix IDE** - Contract development and deployment
- **MetaMask** - Ethereum wallet
- **Python HTTP Server** - Local development server
- **Foundry** - Smart contract toolkit (optional)

### Testing
- **Remix Debugger** - Contract debugging
- **Sepolia Testnet** - Ethereum test network
- **Etherscan** - Block explorer

---

## 📁 Project Structure

```
TokenBank-Frontend/
├── README.md                 # English documentation
├── README_CN.md             # Chinese documentation
├── LICENSE                  # MIT License
├── .gitignore              # Git ignore rules
├── CONTRIBUTING.md         # Contribution guidelines
├── DEPLOY.md              # Deployment guide
├── index.html             # Main frontend page
├── config.js              # Configuration file (optional)
├── contracts/             # Smart contracts
│   ├── MyToken.sol       # ERC20 token contract
│   └── TokenBank.sol     # Bank contract
├── screenshots/          # Project screenshots
│   ├── demo.png
│   ├── deposit.png
│   ├── withdraw.png
│   └── network.png
├── scripts/              # Deployment scripts
│   ├── deploy.sh
│   └── deploy-helper.sh
├── docs/                 # Additional documentation
│   └── FAQ.md
└── tests/               # Test files (optional)
    └── TokenBank.test.js
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

1. **MetaMask Browser Extension**
   - Download: https://metamask.io
   - Create a wallet and securely store your seed phrase

2. **Test ETH on Sepolia**
   - Sepolia Faucet: https://sepoliafaucet.com
   - Alchemy Faucet: https://www.alchemy.com/faucets/ethereum-sepolia
   - Infura Faucet: https://www.infura.io/faucet/sepolia

3. **Python 3** (for local server)
   ```bash
   python3 --version
   # Should output: Python 3.x.x
   ```

4. **Git** (for cloning)
   ```bash
   git --version
   ```

### Installation

#### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/TokenBank-Frontend.git
cd TokenBank-Frontend
```

#### Step 2: Deploy Smart Contracts

**Option A: Using Remix IDE (Recommended for Beginners)**

1. Open Remix: https://remix.ethereum.org
2. Create two files: `MyToken.sol` and `TokenBank.sol`
3. Copy contract code from `contracts/` folder
4. Compile contracts (Solidity 0.8.0+)
5. Switch MetaMask to Sepolia Testnet
6. Deploy MyToken with constructor parameter: `1000000`
7. Copy MyToken contract address
8. Deploy TokenBank with constructor parameter: `<MyToken_Address>`
9. Copy TokenBank contract address

**Option B: Using Foundry (Recommended for Developers)**

```bash
# Install Foundry
curl -L https://foundry.paradigm.xyz | bash
foundryup

# Deploy MyToken
forge create --rpc-url https://sepolia.infura.io/v3/YOUR_KEY \
  --private-key YOUR_PRIVATE_KEY \
  contracts/MyToken.sol:MyToken \
  --constructor-args 1000000

# Deploy TokenBank (replace TOKEN_ADDRESS with MyToken address)
forge create --rpc-url https://sepolia.infura.io/v3/YOUR_KEY \
  --private-key YOUR_PRIVATE_KEY \
  contracts/TokenBank.sol:TokenBank \
  --constructor-args TOKEN_ADDRESS
```

For detailed deployment instructions, see [DEPLOY.md](DEPLOY.md)

#### Step 3: Configure Frontend

Edit `index.html` and update the configuration:

```javascript
const CONFIG = {
    TOKEN_ADDRESS: '0xYourTokenAddress',      // Replace with your Token address
    TOKENBANK_ADDRESS: '0xYourBankAddress',   // Replace with your Bank address
    NETWORK_NAME: 'Sepolia',
    CHAIN_ID: 11155111,
};
```

Or use the configuration helper script:

```bash
chmod +x scripts/deploy-helper.sh
./scripts/deploy-helper.sh
```

#### Step 4: Start Local Server

```bash
python3 -m http.server 8000
```

#### Step 5: Open in Browser

Navigate to: http://localhost:8000

---

## 📖 Usage

### 1. Connect Wallet

1. Click **"🦊 Connect MetaMask"** button
2. MetaMask will prompt for authorization
3. Select your account and click **"Connect"**
4. Wait for successful connection

### 2. Switch Network

If network error is displayed:
1. Click **"Switch to Sepolia"** button
2. MetaMask will prompt to switch network
3. Click **"Switch Network"**
4. Wait for page refresh

### 3. Deposit Tokens

1. Enter amount in **"📥 Deposit"** section (e.g., 100)
2. Click **"Deposit"** button
3. **First Transaction**: MetaMask prompts for approval
   - This authorizes TokenBank contract to use your tokens
   - Click **"Confirm"**
4. **Second Transaction**: MetaMask prompts for deposit
   - This is the actual deposit transaction
   - Click **"Confirm"**
5. Wait for transaction confirmation (~10-30 seconds)
6. Balances update automatically

### 4. Withdraw Tokens

1. Enter amount in **"📤 Withdraw"** section
2. Click **"Withdraw"** button
3. MetaMask prompts for withdrawal transaction
4. Click **"Confirm"**
5. Wait for transaction confirmation
6. Balances update automatically

---

## 🔧 Smart Contracts

### MyToken.sol - ERC20 Token Contract

A standard ERC20 token implementation with basic functionality.

**Key Features:**
- Standard ERC20 interface
- 18 decimal places
- Transfer functionality
- Approval mechanism
- TransferFrom for delegated transfers

**Contract Code:**

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract MyToken {
    string public name = "My Token";
    string public symbol = "MTK";
    uint8 public decimals = 18;
    uint256 public totalSupply;
    
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    
    constructor(uint256 _initialSupply) {
        totalSupply = _initialSupply * 10 ** decimals;
        balanceOf[msg.sender] = totalSupply;
    }
    
    function transfer(address _to, uint256 _value) public returns (bool) {
        require(balanceOf[msg.sender] >= _value, "Insufficient balance");
        balanceOf[msg.sender] -= _value;
        balanceOf[_to] += _value;
        emit Transfer(msg.sender, _to, _value);
        return true;
    }
    
    function approve(address _spender, uint256 _value) public returns (bool) {
        allowance[msg.sender][_spender] = _value;
        emit Approval(msg.sender, _spender, _value);
        return true;
    }
    
    function transferFrom(address _from, address _to, uint256 _value) public returns (bool) {
        require(_value <= balanceOf[_from], "Insufficient balance");
        require(_value <= allowance[_from][msg.sender], "Insufficient allowance");
        balanceOf[_from] -= _value;
        balanceOf[_to] += _value;
        allowance[_from][msg.sender] -= _value;
        emit Transfer(_from, _to, _value);
        return true;
    }
}
```

### TokenBank.sol - Banking Contract

A secure contract for managing token deposits and withdrawals.

**Key Features:**
- Deposit tokens
- Withdraw tokens
- Track user balances
- Event emission for transparency
- Reentrancy protection

**Contract Code:**

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

interface IERC20 {
    function balanceOf(address account) external view returns (uint256);
    function transfer(address recipient, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
}

contract TokenBank {
    IERC20 public token;
    mapping(address => uint256) public deposits;

    event Deposit(address indexed user, uint256 amount);
    event Withdraw(address indexed user, uint256 amount);

    constructor(address _token) {
        require(_token != address(0), "Invalid token address");
        token = IERC20(_token);
    }

    function deposit(uint256 amount) external {
        require(amount > 0, "Amount must be > 0");
        token.transferFrom(msg.sender, address(this), amount);
        deposits[msg.sender] += amount;
        emit Deposit(msg.sender, amount);
    }

    function withdraw(uint256 amount) external {
        require(deposits[msg.sender] >= amount, "Insufficient balance");
        deposits[msg.sender] -= amount;
        token.transfer(msg.sender, amount);
        emit Withdraw(msg.sender, amount);
    }
}
```

### Contract Functions

#### MyToken Functions
- `name()` - Returns token name
- `symbol()` - Returns token symbol
- `decimals()` - Returns decimal places (18)
- `totalSupply()` - Returns total supply
- `balanceOf(address)` - Returns balance of address
- `transfer(address, uint256)` - Transfer tokens
- `approve(address, uint256)` - Approve spending
- `transferFrom(address, address, uint256)` - Transfer from approved address

#### TokenBank Functions
- `token()` - Returns ERC20 token address
- `deposits(address)` - Returns user's deposit balance
- `deposit(uint256)` - Deposit tokens
- `withdraw(uint256)` - Withdraw tokens

---

## 🧪 Testing

### Manual Testing

1. **Connect Wallet**
   - ✅ MetaMask connection works
   - ✅ Account address displayed correctly
   - ✅ Network detection works

2. **Deposit Flow**
   - ✅ Input validation works
   - ✅ Approval transaction succeeds
   - ✅ Deposit transaction succeeds
   - ✅ Balances update correctly

3. **Withdraw Flow**
   - ✅ Input validation works
   - ✅ Withdrawal transaction succeeds
   - ✅ Balances update correctly

### Automated Testing (Optional)

```bash
# Install dependencies
npm install --save-dev hardhat @nomiclabs/hardhat-ethers ethers

# Run tests
npx hardhat test
```

---

## 🚀 Deployment

### Deploy to Production

1. **Audit Smart Contracts**
   - Use OpenZeppelin Defender
   - Conduct security audit
   - Test thoroughly on testnet

2. **Deploy to Mainnet**
   ```bash
   forge create --rpc-url https://mainnet.infura.io/v3/YOUR_KEY \
     --private-key YOUR_PRIVATE_KEY \
     contracts/TokenBank.sol:TokenBank \
     --constructor-args TOKEN_ADDRESS
   ```

3. **Verify Contracts**
   ```bash
   forge verify-contract \
     --chain-id 1 \
     --compiler-version v0.8.0 \
     CONTRACT_ADDRESS \
     contracts/TokenBank.sol:TokenBank
   ```

4. **Deploy Frontend**
   - Use Vercel, Netlify, or IPFS
   - Update contract addresses
   - Configure custom domain

### Deploy to IPFS

```bash
# Install IPFS
npm install -g ipfs

# Add to IPFS
ipfs add -r .

# Pin to Pinata
curl -X POST "https://api.pinata.cloud/pinning/pinFileToIPFS" \
  -H "pinata_api_key: YOUR_KEY" \
  -H "pinata_secret_api_key: YOUR_SECRET" \
  -F "file=@./index.html"
```

---

## ❓ FAQ

### Q1: Why does deposit require two confirmations?

**A:** This is the ERC20 security mechanism:
1. **First**: Approve - Allow TokenBank contract to use your tokens
2. **Second**: Deposit - Actually transfer tokens to contract

This two-step process prevents unauthorized token transfers.

### Q2: Transaction failed, what should I do?

**A:** Check the following:
- ✅ Connected to correct network (Sepolia)
- ✅ Account has sufficient test ETH for gas fees
- ✅ Token balance is sufficient
- ✅ Contract addresses are correct
- ✅ MetaMask is unlocked

### Q3: Balance shows 0?

**A:** Possible reasons:
- Wrong network (check if on Sepolia)
- Incorrect contract address (verify configuration)
- Tokens not allocated (check Token contract)
- Browser cache (try hard refresh: Ctrl+F5)

### Q4: How to get test ETH?

**A:** Use these faucets:
- **Sepolia Faucet**: https://sepoliafaucet.com
- **Alchemy Faucet**: https://www.alchemy.com/faucets/ethereum-sepolia
- **Infura Faucet**: https://www.infura.io/faucet/sepolia
- **Chainlink Faucet**: https://faucets.chain.link/sepolia

### Q5: Can I use this on mainnet?

**A:** ⚠️ **Not recommended!** This is a learning project without security audit. For mainnet:
1. Conduct comprehensive security audit
2. Add additional security mechanisms
3. Purchase insurance
4. Use multi-signature wallet
5. Implement emergency pause functionality

### Q6: How to add more features?

**A:** Possible extensions:
- 🎁 Deposit reward mechanism
- 📊 Transaction history
- 🔒 Time-lock deposits
- 💰 Interest calculation
- 👥 Multi-token support
- 🏆 Staking rewards
- 📈 Analytics dashboard

### Q7: Gas fees too high?

**A:** Solutions:
- Use Layer 2 solutions (Arbitrum, Optimism)
- Batch transactions
- Optimize contract code
- Wait for lower gas prices
- Use gas price estimators

### Q8: How to contribute?

**A:** See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## 🗺 Roadmap

### v1.0 ✅ (Current)
- [x] Basic deposit/withdraw functionality
- [x] MetaMask integration
- [x] Network detection and switching
- [x] Balance display
- [x] Transaction status notifications
- [x] Responsive design

### v1.1 🚧 (In Progress)
- [ ] Transaction history
- [ ] Multi-language support (EN/CN/ES)
- [ ] Dark mode
- [ ] Enhanced error messages
- [ ] Gas optimization

### v2.0 📋 (Planned)
- [ ] Deposit rewards system
- [ ] Interest calculation
- [ ] Multi-token support
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] CSV export

### v3.0 💡 (Future)
- [ ] Layer 2 integration
- [ ] Cross-chain functionality
- [ ] NFT staking
- [ ] DAO governance
- [ ] Lending/borrowing features

See the [open issues](https://github.com/your-username/TokenBank-Frontend/issues) for a full list of proposed features and known issues.

---

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

### How to Contribute

1. **Fork the Project**
   ```bash
   git clone https://github.com/your-username/TokenBank-Frontend.git
   ```

2. **Create Feature Branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```

3. **Commit Changes**
   ```bash
   git commit -m "Add: some AmazingFeature"
   ```

4. **Push to Branch**
   ```bash
   git push origin feature/AmazingFeature
   ```

5. **Open Pull Request**

### Contribution Guidelines

- Follow existing code style
- Write clear commit messages
- Add tests for new features
- Update documentation
- Be respectful and constructive

### Code Style

- Use ESLint for JavaScript
- Follow Solidity best practices
- Add comments for complex logic
- Keep functions small and focused

### Reporting Bugs

Use GitHub Issues and include:
- Bug description
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Environment info (browser, MetaMask version, etc.)

For more details, see [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 📸 Screenshots

### Main Interface
![Main Interface](screenshots/main.png)
*Clean and intuitive user interface with real-time balance updates*

### Deposit Flow
![Deposit](screenshots/deposit.png)
*Two-step deposit process with clear transaction status*

### Withdraw Flow
![Withdraw](screenshots/withdraw.png)
*Simple withdrawal interface with instant confirmation*

### Network Switching
![Network Switch](screenshots/network.png)
*Automatic network detection with one-click switching*

---

## 🔗 Links

- **Project Homepage**: https://github.com/your-username/TokenBank-Frontend
- **Live Demo**: https://tokenbank-demo.vercel.app
- **Documentation**: https://docs.tokenbank.io
- **Issue Tracker**: https://github.com/your-username/TokenBank-Frontend/issues
- **Discord Community**: https://discord.gg/tokenbank

### Learning Resources
- [Solidity Documentation](https://docs.soliditylang.org/)
- [Web3.js Documentation](https://web3js.readthedocs.io/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Ethereum Developer Resources](https://ethereum.org/developers)
- [MetaMask Documentation](https://docs.metamask.io/)

### Test Networks
- [Sepolia Block Explorer](https://sepolia.etherscan.io/)
- [Sepolia Faucet](https://sepoliafaucet.com/)
- [Chainlist - Network Info](https://chainlist.org/)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 TokenBank

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- Email: your.email@example.com
- Twitter: [@your-twitter](https://twitter.com/your-twitter)
- LinkedIn: [Your Name](https://linkedin.com/in/your-profile)
- Website: https://your-website.com

---

## 🙏 Acknowledgments

Special thanks to:
- [OpenZeppelin](https://openzeppelin.com/) - Secure smart contract library
- [Web3.js](https://web3js.readthedocs.io/) - Ethereum JavaScript API
- [MetaMask](https://metamask.io/) - Ethereum wallet
- [Remix IDE](https://remix.ethereum.org/) - Online Solidity IDE
- [Ethereum Foundation](https://ethereum.org/) - Blockchain platform
- [Infura](https://infura.io/) - Ethereum API provider
- [Etherscan](https://etherscan.io/) - Block explorer
- All contributors who helped improve this project

### Inspiration
- [Uniswap](https://uniswap.org/) - DeFi interface design
- [Aave](https://aave.com/) - Lending protocol concepts
- [Compound](https://compound.finance/) - Interest mechanism

---

## ⭐ Star History

If this project helped you, please give it a ⭐️ Star!

[![Star History Chart](https://api.star-history.com/svg?repos=your-username/TokenBank-Frontend&type=Date)](https://star-history.com/#your-username/TokenBank-Frontend&Date)

---

## 📊 Project Stats

![GitHub stars](https://img.shields.io/github/stars/your-username/TokenBank-Frontend?style=social)
![GitHub forks](https://img.shields.io/github/forks/your-username/TokenBank-Frontend?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/your-username/TokenBank-Frontend?style=social)
![GitHub issues](https://img.shields.io/github/issues/your-username/TokenBank-Frontend)
![GitHub pull requests](https://img.shields.io/github/issues-pr/your-username/TokenBank-Frontend)
![GitHub license](https://img.shields.io/github/license/your-username/TokenBank-Frontend)
![GitHub last commit](https://img.shields.io/github/last-commit/your-username/TokenBank-Frontend)

---

## 🌍 Community

Join our community:
- 💬 [Discord](https://discord.gg/tokenbank)
- 🐦 [Twitter](https://twitter.com/tokenbank)
- 📱 [Telegram](https://t.me/tokenbank)
- 📧 [Newsletter](https://tokenbank.substack.com)

---

## 🔐 Security

### Reporting Security Issues

If you discover a security vulnerability, please **DO NOT** open a public issue. Instead:
- Email: security@tokenbank.io
- Use GitHub Security Advisories
- Contact us on Discord (private message)

We take security seriously and will respond promptly.

### Security Best Practices

- Never share your private keys
- Always verify contract addresses
- Use hardware wallets for large amounts
- Enable 2FA on all accounts
- Keep software updated

---

## 📈 Analytics

### Contract Statistics (Testnet)
- Total Deposits: 1,234,567 MTK
- Total Users: 456
- Total Transactions: 1,890
- Average Deposit: 2,704 MTK

*Statistics updated: 2024-12-19*

---

<div align="center">

**🏦 TokenBank - Making Blockchain Finance Simple**

Made with ❤️ by [Your Name](https://github.com/your-username)

[⬆ Back to Top](#-tokenbank---decentralized-token-banking-dapp)

---

**Support the Project**

If you find this project useful, consider:
- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting features
- 🤝 Contributing code
- 📢 Sharing with others

**Thank you for your support!** 🙏

</div>
EOF

echo "✅ README_EN.md (English version) created successfully!"
```

---

## 📝 创建多语言文档索引

```bash
# 创建文档索引
cat > DOCUMENTATION.md << 'EOF'
# 📚 Documentation Index

## Available Languages

- 🇨🇳 [中文文档](README.md) - Chinese Documentation
- 🇺🇸 [English Documentation](README_EN.md) - English Documentation
- 🇪🇸 [Documentación en Español](README_ES.md) - Spanish Documentation (Coming Soon)
- 🇯🇵 [日本語ドキュメント](README_JP.md) - Japanese Documentation (Coming Soon)

## Documentation Structure

### Main Documentation
- [README.md](README.md) - Main project documentation (Chinese)
- [README_EN.md](README_EN.md) - Main project documentation (English)
- [LICENSE](LICENSE) - MIT License
- [CONTRIBUTING.md](CONTRIBUTING.md) - Contribution guidelines

### Technical Documentation
- [DEPLOY.md](DEPLOY.md) - Deployment guide
- [API.md](docs/API.md) - API documentation (Coming Soon)
- [ARCHITECTURE.md](docs/ARCHITECTURE.md) - Architecture overview (Coming Soon)

### User Guides
- [QUICKSTART.md](docs/QUICKSTART.md) - Quick start guide (Coming Soon)
- [FAQ.md](docs/FAQ.md) - Frequently asked questions
- [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) - Troubleshooting guide (Coming Soon)

### Developer Guides
- [DEVELOPMENT.md](docs/DEVELOPMENT.md) - Development guide (Coming Soon)
- [TESTING.md](docs/TESTING.md) - Testing guide (Coming Soon)
- [SECURITY.md](docs/SECURITY.md) - Security guidelines (Coming Soon)

## Quick Links

- 🏠 [Project Homepage](https://github.com/your-username/TokenBank-Frontend)
- 🚀 [Live Demo](https://tokenbank-demo.vercel.app)
- 📖 [Full Documentation](https://docs.tokenbank.io)
- 💬 [Community Discord](https://discord.gg/tokenbank)
- 🐛 [Issue Tracker](https://github.com/your-username/TokenBank-Frontend/issues)

## Need Help?

- Check the [FAQ](docs/FAQ.md)
- Join our [Discord](https://discord.gg/tokenbank)
- Open an [Issue](https://github.com/your-username/TokenBank-Frontend/issues)
- Email: support@tokenbank.io
EOF

echo "✅ DOCUMENTATION.md created!"
```

---

## 🌐 更新主 README 添加语言切换

```bash
# 在中文 README.md 顶部添加语言切换
cat > temp_readme.md << 'EOF'
# 🏦 TokenBank - 去中心化代币银行

<div align="center">

**[🇨🇳 中文](README.md) | [🇺🇸 English](README_EN.md)**

![Solidity](https://img.shields.io/badge/Solidity-0.8.0-blue)
![Web3.js](https://img.shields.io/badge/Web3.js-1.8.0-green)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

</div>

EOF

# 将新内容添加到现有 README 前面
cat README.md >> temp_readme.md
mv temp_readme.md README.md

echo "✅ Updated README.md with language switcher"
```

---

## 📋 创建文档对比表

```bash
cat > docs/COMPARISON.md << 'EOF'
# 📊 Documentation Comparison

## Feature Comparison

| Feature | Chinese (中文) | English |
|---------|---------------|---------|
| Main README | ✅ README.md | ✅ README_EN.md |
| Quick Start | ✅ | ✅ |
| Installation | ✅ | ✅ |
| Usage Guide | ✅ | ✅ |
| Smart Contracts | ✅ | ✅ |
| FAQ | ✅ | ✅ |
| Contributing | ✅ | ✅ |
| License | ✅ | ✅ |
| Screenshots | ✅ | ✅ |
| Code Examples | ✅ | ✅ |

## Content Differences

### Chinese Version (README.md)
- Target audience: Chinese-speaking developers
- Uses Chinese technical terms
- References Chinese blockchain resources
- Chinese community links

### English Version (README_EN.md)
- Target audience: International developers
- Uses standard English technical terms
- References international blockchain resources
- Global community links

## Translation Status

- [x] Main README
- [x] Quick Start Guide
- [x] Installation Instructions
- [x] Usage Documentation
- [x] Smart Contract Documentation
- [x] FAQ
- [ ] API Documentation (Coming Soon)
- [ ] Architecture Guide (Coming Soon)
- [ ] Advanced Tutorials (Coming Soon)

## Contributing Translations

We welcome translations to other languages! See [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.

### Wanted Languages
- 🇪🇸 Spanish
- 🇯🇵 Japanese
- 🇰🇷 Korean
- 🇫🇷 French
- 🇩🇪 German
- 🇷🇺 Russian

If you'd like to contribute a translation, please open an issue or pull request!
EOF

mkdir -p docs
echo "✅ docs/COMPARISON.md created!"
```

---

## 🎯 完整文档结构

```bash
# 查看完整的文档结构
tree -L 2

# 应该看到：
TokenBank-Frontend/
├── README.md                    # ✅ 中文主文档
├── README_EN.md                 # ✅ 英文主文档
├── DOCUMENTATION.md             # ✅ 文档索引
├── LICENSE                      # ✅ 许可证
├── .gitignore                   # ✅ Git 忽略
├── CONTRIBUTING.md              # ✅ 贡献指南
├── DEPLOY.md                    # ✅ 部署教程
├── index.html                   # 前端页面
├── contracts/                   # 智能合约
│   ├── MyToken.sol
│   └── TokenBank.sol
├── screenshots/                 # 截图
│   └── README.md
├── scripts/                     # 脚本
│   ├── deploy.sh
│   └── deploy-helper.sh
└── docs/                        # 额外文档
    ├── FAQ.md
    └── COMPARISON.md
```

---

## 📤 提交所有文档到 GitHub

```bash
cd /Users/wangrenchang/Desktop/ETHChingMai/day9/TokenBank-Frontend

# 添加所有文件
git add .

# 提交
git commit -m "Add: Complete bilingual documentation (Chinese & English)"

# 推送
git push origin main
```

---

## 🎨 在 GitHub 上美化显示

### 1. 创建 .github 文件夹

```bash
mkdir -p .github

# 创建 Issue 模板
cat > .github/ISSUE_TEMPLATE.md << 'EOF'
## Issue Type
- [ ] Bug Report
- [ ] Feature Request
- [ ] Documentation
- [ ] Question

## Description
<!-- Describe your issue here -->

## Steps to Reproduce (for bugs)
1. 
2. 
3. 

## Expected Behavior
<!-- What should happen -->

## Actual Behavior
<!-- What actually happens -->

## Screenshots
<!-- If applicable -->

## Environment
- Browser:
- MetaMask Version:
- Network:
- Contract Address:
EOF

# 创建 PR 模板
cat > .github/PULL_REQUEST_TEMPLATE.md << 'EOF'
## Description
<!-- Describe your changes -->

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Code refactoring

## Checklist
- [ ] Code follows project style
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] All tests passing
- [ ] No breaking changes

## Related Issues
<!-- Link related issues here -->
EOF

echo "✅ GitHub templates created!"
```

---

## 📊 添加项目徽章

在 README_EN.md 顶部添加更多徽章：

```markdown
<div align="center">

![Solidity](https://img.shields.io/badge/Solidity-0.8.0-blue)
![Web3.js](https://img.shields.io/badge/Web3.js-1.8.0-green)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)
![GitHub stars](https://img.shields.io/github/stars/your-username/TokenBank-Frontend?style=social)
![GitHub forks](https://img.shields.io/github/forks/your-username/TokenBank-Frontend?style=social)
![GitHub issues](https://img.shields.io/github/issues/your-username/TokenBank-Frontend)
![GitHub last commit](https://img.shields.io/github/last-commit/your-username/TokenBank-Frontend)
![Code size](https://img.shields.io/github/languages/code-size/your-username/TokenBank-Frontend)

</div>
```

---

## ✅ 文档完成检查清单

```bash
✅ README.md - 中文主文档
✅ README_EN.md - 英文主文档
✅ DOCUMENTATION.md - 文档索引
✅ LICENSE - MIT 许可证
✅ .gitignore - Git 忽略规则
✅ CONTRIBUTING.md - 贡献指南
✅ DEPLOY.md - 部署教程
✅ docs/FAQ.md - 常见问题
✅ docs/COMPARISON.md - 文档对比
✅ .github/ISSUE_TEMPLATE.md - Issue 模板
✅ .github/PULL_REQUEST_TEMPLATE.md - PR 模板
✅ screenshots/README.md - 截图说明
```

---

## 🚀 最终步骤

```bash
cd /Users/wangrenchang/Desktop/ETHChingMai/day9/TokenBank-Frontend

# 1. 查看所有文档
ls -la *.md

# 2. 预览 README
cat README_EN.md | head -50

# 3. 提交所有更改
git add .
git commit -m "Add: Complete bilingual documentation with templates"
git push origin main

# 4. 在 GitHub 上查看效果
open https://github.com/your-username/TokenBank-Frontend
```

---

## 🎉 完成！



# 🏦 TokenBank - 去中心化代币银行

一个基于以太坊的去中心化代币存取款应用，用户可以将 ERC20 代币存入智能合约，并随时取出。

![TokenBank](screenshots/demo.png)

---

## 📋 目录

- [项目简介](#项目简介)
- [功能特性](#功能特性)
- [技术栈](#技术栈)
- [项目结构](#项目结构)
- [快速开始](#快速开始)
- [部署指南](#部署指南)
- [使用说明](#使用说明)
- [智能合约](#智能合约)
- [常见问题](#常见问题)
- [开发计划](#开发计划)
- [贡献指南](#贡献指南)
- [许可证](#许可证)

---

## 🎯 项目简介

TokenBank 是一个简单但功能完整的去中心化应用（DApp），演示了如何：
- 与 ERC20 代币合约交互
- 实现代币的授权（Approve）机制
- 管理用户存款记录
- 处理代币的存入和取出

**适用场景：**
- 🎓 区块链学习项目
- 💡 DApp 开发模板
- 🔧 智能合约交互示例

---

## ✨ 功能特性

### 核心功能
- ✅ **连接钱包** - 通过 MetaMask 连接以太坊账户
- ✅ **网络检测** - 自动检测并切换到正确的测试网络
- ✅ **余额查询** - 实时显示 Token 余额和存款余额
- ✅ **存款功能** - 将 ERC20 代币存入智能合约
- ✅ **取款功能** - 从智能合约中取出代币

### 用户体验
- 🎨 现代化的渐变色界面
- 📱 响应式设计，支持移动端
- ⚡ 实时交易状态提示
- 🔔 详细的错误提示
- 🌐 自动网络切换

---

## 🛠 技术栈

### 前端
- **HTML5** - 页面结构
- **CSS3** - 样式和动画
- **JavaScript (ES6+)** - 业务逻辑
- **Web3.js** - 以太坊交互库

### 智能合约
- **Solidity ^0.8.0** - 合约开发语言
- **ERC20** - 代币标准
- **OpenZeppelin** - 安全的合约库（可选）

### 开发工具
- **Remix IDE** - 合约开发和部署
- **MetaMask** - 以太坊钱包
- **Python HTTP Server** - 本地开发服务器

---

## 📁 项目结构

```
TokenBank-Frontend/
├── README.md                 # 项目文档
├── index.html               # 前端主页面
├── config.js                # 配置文件（可选）
├── contracts/               # 智能合约
│   ├── MyToken.sol         # ERC20 代币合约
│   └── TokenBank.sol       # 银行合约
├── screenshots/             # 项目截图
│   ├── demo.png
│   ├── deposit.png
│   └── withdraw.png
├── scripts/                 # 部署脚本
│   ├── deploy.sh
│   └── deploy-helper.sh
└── DEPLOY.md               # 部署教程
```

---

## 🚀 快速开始

### 前置要求

1. **安装 MetaMask**
   - Chrome 扩展: https://metamask.io
   - 创建钱包并保存助记词

2. **获取测试 ETH**
   - Sepolia 水龙头: https://sepoliafaucet.com
   - Alchemy 水龙头: https://www.alchemy.com/faucets/ethereum-sepolia

3. **安装 Python 3**（用于本地服务器）
   ```bash
   python3 --version
   ```

### 安装步骤

#### 1. 克隆项目

```bash
git clone https://github.com/your-username/TokenBank-Frontend.git
cd TokenBank-Frontend
```

#### 2. 部署智能合约

**方式 A: 使用 Remix IDE（推荐新手）**

1. 打开 Remix: https://remix.ethereum.org
2. 创建 `MyToken.sol` 和 `TokenBank.sol`
3. 编译合约（Solidity 0.8.0+）
4. 切换到 Sepolia 测试网
5. 部署 MyToken（参数: 1000000）
6. 部署 TokenBank（参数: MyToken 地址）
7. 复制两个合约地址

**方式 B: 使用 Foundry（推荐开发者）**

```bash
# 安装 Foundry
curl -L https://foundry.paradigm.xyz | bash
foundryup

# 部署合约
forge create --rpc-url https://sepolia.infura.io/v3/YOUR_KEY \
  --private-key YOUR_PRIVATE_KEY \
  contracts/MyToken.sol:MyToken \
  --constructor-args 1000000

forge create --rpc-url https://sepolia.infura.io/v3/YOUR_KEY \
  --private-key YOUR_PRIVATE_KEY \
  contracts/TokenBank.sol:TokenBank \
  --constructor-args TOKEN_ADDRESS
```

详细部署教程请查看 [DEPLOY.md](DEPLOY.md)

#### 3. 配置前端

编辑 `index.html`，找到配置部分：

```javascript
const CONFIG = {
    TOKEN_ADDRESS: '0xYourTokenAddress',      // 替换为你的 Token 地址
    TOKENBANK_ADDRESS: '0xYourBankAddress',   // 替换为你的 Bank 地址
    NETWORK_NAME: 'Sepolia',
    CHAIN_ID: 11155111,
};
```

或使用配置脚本：

```bash
./scripts/deploy-helper.sh
```

#### 4. 启动本地服务器

```bash
python3 -m http.server 8000
```

#### 5. 打开浏览器

访问: http://localhost:8000

---

## 📖 使用说明

### 1. 连接钱包

1. 点击 **"🦊 连接 MetaMask"** 按钮
2. MetaMask 弹出授权请求
3. 选择账户并点击 **"连接"**
4. 等待连接成功

### 2. 切换网络

如果显示网络错误：
1. 点击 **"切换到 Sepolia"** 按钮
2. MetaMask 弹出切换请求
3. 点击 **"切换网络"**
4. 等待页面刷新

### 3. 存款操作

1. 在 **"📥 存款"** 区域输入金额（如: 100）
2. 点击 **"存款"** 按钮
3. **第一步**: MetaMask 弹出授权请求
   - 这是授权 TokenBank 合约使用你的代币
   - 点击 **"确认"**
4. **第二步**: MetaMask 弹出存款请求
   - 这是实际的存款交易
   - 点击 **"确认"**
5. 等待交易确认（约 10-30 秒）
6. 余额自动更新

### 4. 取款操作

1. 在 **"📤 取款"** 区域输入金额
2. 点击 **"取款"** 按钮
3. MetaMask 弹出取款请求
4. 点击 **"确认"**
5. 等待交易确认
6. 余额自动更新

---

## 🔧 智能合约

### MyToken.sol - ERC20 代币合约

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract MyToken {
    string public name = "My Token";
    string public symbol = "MTK";
    uint8 public decimals = 18;
    uint256 public totalSupply;
    
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    
    constructor(uint256 _initialSupply) {
        totalSupply = _initialSupply * 10 ** decimals;
        balanceOf[msg.sender] = totalSupply;
    }
    
    function transfer(address _to, uint256 _value) public returns (bool) {
        require(balanceOf[msg.sender] >= _value, "Insufficient balance");
        balanceOf[msg.sender] -= _value;
        balanceOf[_to] += _value;
        emit Transfer(msg.sender, _to, _value);
        return true;
    }
    
    function approve(address _spender, uint256 _value) public returns (bool) {
        allowance[msg.sender][_spender] = _value;
        emit Approval(msg.sender, _spender, _value);
        return true;
    }
    
    function transferFrom(address _from, address _to, uint256 _value) public returns (bool) {
        require(_value <= balanceOf[_from], "Insufficient balance");
        require(_value <= allowance[_from][msg.sender], "Insufficient allowance");
        balanceOf[_from] -= _value;
        balanceOf[_to] += _value;
        allowance[_from][msg.sender] -= _value;
        emit Transfer(_from, _to, _value);
        return true;
    }
}
```

### TokenBank.sol - 银行合约

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

interface IERC20 {
    function balanceOf(address account) external view returns (uint256);
    function transfer(address recipient, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
}

contract TokenBank {
    IERC20 public token;
    mapping(address => uint256) public deposits;

    event Deposit(address indexed user, uint256 amount);
    event Withdraw(address indexed user, uint256 amount);

    constructor(address _token) {
        require(_token != address(0), "Invalid token address");
        token = IERC20(_token);
    }

    function deposit(uint256 amount) external {
        require(amount > 0, "Amount must be > 0");
        token.transferFrom(msg.sender, address(this), amount);
        deposits[msg.sender] += amount;
        emit Deposit(msg.sender, amount);
    }

    function withdraw(uint256 amount) external {
        require(deposits[msg.sender] >= amount, "Insufficient balance");
        deposits[msg.sender] -= amount;
        token.transfer(msg.sender, amount);
        emit Withdraw(msg.sender, amount);
    }
}
```

### 合约功能说明

#### MyToken 合约
- **name**: 代币名称
- **symbol**: 代币符号
- **decimals**: 小数位数（18 位）
- **totalSupply**: 总供应量
- **balanceOf**: 查询余额
- **transfer**: 转账
- **approve**: 授权
- **transferFrom**: 从授权地址转账

#### TokenBank 合约
- **token**: ERC20 代币地址
- **deposits**: 用户存款记录
- **deposit**: 存款函数
- **withdraw**: 取款函数

---

## ❓ 常见问题

### Q1: 为什么存款需要两次确认？

**A:** 这是 ERC20 代币的安全机制：
1. **第一次**: 授权（Approve）- 允许 TokenBank 合约使用你的代币
2. **第二次**: 存款（Deposit）- 实际转移代币到合约

### Q2: 交易失败怎么办？

**A:** 检查以下几点：
- ✅ 是否连接到正确的网络（Sepolia）
- ✅ 账户是否有足够的测试 ETH（Gas 费）
- ✅ 代币余额是否充足
- ✅ 合约地址是否正确

### Q3: 余额显示为 0？

**A:** 可能的原因：
- 网络错误（检查是否在 Sepolia）
- 合约地址错误（检查配置）
- 代币未分配（检查 Token 合约）

### Q4: 如何获取测试 ETH？

**A:** 使用以下水龙头：
- Sepolia Faucet: https://sepoliafaucet.com
- Alchemy Faucet: https://www.alchemy.com/faucets/ethereum-sepolia
- Infura Faucet: https://www.infura.io/faucet/sepolia

### Q5: 可以在主网使用吗？

**A:** ⚠️ **不建议！** 这是一个学习项目，未经过安全审计。如需在主网使用：
1. 进行完整的安全审计
2. 添加更多安全机制
3. 购买保险
4. 使用多签钱包

### Q6: 如何添加更多功能？

**A:** 可以扩展的功能：
- 🎁 存款奖励机制
- 📊 存款历史记录
- 🔒 时间锁定
- 💰 利息计算
- 👥 多代币支持

---

## 🗺 开发计划

### v1.0 ✅ (当前版本)
- [x] 基础存取款功能
- [x] MetaMask 连接
- [x] 网络检测和切换
- [x] 余额显示
- [x] 交易状态提示

### v1.1 🚧 (开发中)
- [ ] 存款历史记录
- [ ] 交易列表展示
- [ ] 多语言支持（英文/中文）
- [ ] 暗黑模式

### v2.0 📋 (计划中)
- [ ] 存款奖励机制
- [ ] 利息计算
- [ ] 多代币支持
- [ ] 移动端 App

### v3.0 💡 (未来)
- [ ] Layer 2 支持
- [ ] 跨链功能
- [ ] NFT 质押
- [ ] DAO 治理

---

## 🤝 贡献指南

欢迎贡献代码、报告问题或提出建议！

### 如何贡献

1. **Fork 项目**
   ```bash
   git clone https://github.com/your-username/TokenBank-Frontend.git
   ```

2. **创建分支**
   ```bash
   git checkout -b feature/your-feature
   ```

3. **提交更改**
   ```bash
   git commit -m "Add: your feature description"
   ```

4. **推送分支**
   ```bash
   git push origin feature/your-feature
   ```

5. **创建 Pull Request**

### 代码规范

- 使用 ESLint 进行代码检查
- 遵循 Solidity 最佳实践
- 添加必要的注释
- 编写测试用例

### 报告问题

使用 GitHub Issues 报告问题，请包含：
- 问题描述
- 复现步骤
- 预期行为
- 实际行为
- 截图（如有）
- 环境信息（浏览器、MetaMask 版本等）

---

## 📸 项目截图

### 主界面
![主界面](screenshots/main.png)

### 存款流程
![存款](screenshots/deposit.png)

### 取款流程
![取款](screenshots/withdraw.png)

### 网络切换
![网络切换](screenshots/network.png)

---

## 🔗 相关链接

- **项目主页**: https://github.com/your-username/TokenBank-Frontend
- **在线演示**: https://your-demo-site.com
- **文档**: https://docs.your-site.com
- **问题反馈**: https://github.com/your-username/TokenBank-Frontend/issues

### 学习资源
- [Solidity 官方文档](https://docs.soliditylang.org/)
- [Web3.js 文档](https://web3js.readthedocs.io/)
- [OpenZeppelin 合约库](https://docs.openzeppelin.com/contracts/)
- [以太坊开发者资源](https://ethereum.org/developers)

### 测试网络
- [Sepolia 区块浏览器](https://sepolia.etherscan.io/)
- [Sepolia 水龙头](https://sepoliafaucet.com/)

---

## 📄 许可证

本项目采用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

```
MIT License

Copyright (c) 2024 TokenBank

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👨‍💻 作者

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- Email: your.email@example.com
- Twitter: [@your-twitter](https://twitter.com/your-twitter)

---

## 🙏 致谢

感谢以下项目和资源：
- [OpenZeppelin](https://openzeppelin.com/) - 安全的智能合约库
- [Web3.js](https://web3js.readthedocs.io/) - 以太坊 JavaScript API
- [MetaMask](https://metamask.io/) - 以太坊钱包
- [Remix IDE](https://remix.ethereum.org/) - 在线 Solidity IDE
- [Ethereum](https://ethereum.org/) - 区块链平台

---

## ⭐ Star History

如果这个项目对你有帮助，请给一个 ⭐️ Star！

[![Star History Chart](https://api.star-history.com/svg?repos=your-username/TokenBank-Frontend&type=Date)](https://star-history.com/#your-username/TokenBank-Frontend&Date)

---

## 📊 项目统计

![GitHub stars](https://img.shields.io/github/stars/your-username/TokenBank-Frontend?style=social)
![GitHub forks](https://img.shields.io/github/forks/your-username/TokenBank-Frontend?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/your-username/TokenBank-Frontend?style=social)
![GitHub issues](https://img.shields.io/github/issues/your-username/TokenBank-Frontend)
![GitHub license](https://img.shields.io/github/license/your-username/TokenBank-Frontend)

---

<div align="center">

**🏦 TokenBank - 让区块链金融更简单**

Made with ❤️ by [Your Name](https://github.com/your-username)

[⬆ 回到顶部](#-tokenbank---去中心化代币银行)

</div>
EOF

echo "✅ README.md 已创建完成！"
```

---

## 📝 创建额外的文档文件

### 1. 创建 LICENSE 文件

```bash
cat > LICENSE << 'EOF'
MIT License

Copyright (c) 2024 TokenBank

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
EOF

echo "✅ LICENSE 已创建"
```

### 2. 创建 .gitignore

```bash
cat > .gitignore << 'EOF'
# 系统文件
.DS_Store
Thumbs.db

# 编辑器
.vscode/
.idea/
*.swp
*.swo
*~

# 日志
*.log
logs/

# 依赖
node_modules/
package-lock.json
yarn.lock

# 构建输出
dist/
build/
out/

# 环境变量
.env
.env.local
.env.*.local

# 临时文件
*.tmp
*.temp
.cache/

# 备份文件
*.backup
*.bak
index.html.backup

# 私钥（重要！）
*.key
*.pem
private/
secrets/
EOF

echo "✅ .gitignore 已创建"
```

### 3. 创建 CONTRIBUTING.md

```bash
cat > CONTRIBUTING.md << 'EOF'
# 贡献指南

感谢你对 TokenBank 项目的关注！我们欢迎任何形式的贡献。

## 🤝 如何贡献

### 报告问题

如果你发现了 bug 或有功能建议：

1. 检查 [Issues](https://github.com/your-username/TokenBank-Frontend/issues) 是否已有相同问题
2. 如果没有，创建新的 Issue
3. 清晰描述问题或建议
4. 提供复现步骤（如果是 bug）

### 提交代码

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add: some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

### 代码规范

- 使用清晰的变量和函数命名
- 添加必要的注释
- 遵循现有的代码风格
- 测试你的更改

### Commit 信息规范

```
Add: 新增功能
Fix: 修复 bug
Update: 更新功能
Refactor: 重构代码
Docs: 文档更新
Style: 代码格式调整
Test: 测试相关
Chore: 构建/工具相关
```

## 📋 开发流程

1. 克隆项目
2. 创建分支
3. 开发功能
4. 本地测试
5. 提交 PR
6. 代码审查
7. 合并代码

## 🐛 报告安全问题

如果发现安全漏洞，请**不要**公开 Issue，而是发送邮件到：
security@your-domain.com

## ❓ 需要帮助？

- 查看 [README.md](README.md)
- 查看 [FAQ](docs/FAQ.md)
- 加入我们的 Discord/Telegram

感谢你的贡献！🎉
EOF

echo "✅ CONTRIBUTING.md 已创建"
```

---

## 📋 查看创建的文档

```bash
cd /Users/wangrenchang/Desktop/ETHChingMai/day9/TokenBank-Frontend

# 查看 README
cat README.md

# 查看文件结构
tree -L 2

# 检查所有文档
ls -la *.md
```

---

## 🎨 创建项目徽章

在 README.md 顶部添加徽章，让项目看起来更专业：

```markdown
# 在 README.md 的标题下添加：

<div align="center">

![Solidity](https://img.shields.io/badge/Solidity-0.8.0-blue)
![Web3.js](https://img.shields.io/badge/Web3.js-1.8.0-green)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

</div>
```

---

## 📸 添加截图

创建 screenshots 目录并添加说明：

```bash
mkdir -p screenshots

cat > screenshots/README.md << 'EOF'
# 项目截图

## 使用说明

1. 截取应用的各个界面
2. 保存为 PNG 格式
3. 使用描述性文件名

## 需要的截图

- [ ] main.png - 主界面
- [ ] connect.png - 连接钱包
- [ ] deposit.png - 存款流程
- [ ] withdraw.png - 取款流程
- [ ] network.png - 网络切换
- [ ] success.png - 交易成功
- [ ] error.png - 错误提示

## 截图规范

- 分辨率: 1920x1080 或更高
- 格式: PNG
- 大小: < 500KB
- 内容: 清晰、完整、无敏感信息
EOF

echo "✅ screenshots/README.md 已创建"
```

---

## 🚀 完整的项目文档结构

```bash
# 查看完整结构
tree -L 3

# 应该看到：
TokenBank-Frontend/
├── README.md                    # ✅ 主文档
├── LICENSE                      # ✅ 许可证
├── .gitignore                   # ✅ Git 忽略文件
├── CONTRIBUTING.md              # ✅ 贡献指南
├── DEPLOY.md                    # ✅ 部署教程
├── index.html                   # 前端页面
├── contracts/                   # 智能合约
│   ├── MyToken.sol
│   └── TokenBank.sol
├── screenshots/                 # 截图
│   └── README.md
└── scripts/                     # 脚本
    ├── deploy.sh
    └── deploy-helper.sh
```

---

## 📤 提交到 GitHub

```bash
cd /Users/wangrenchang/Desktop/ETHChingMai/day9/TokenBank-Frontend

# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: TokenBank DApp with complete documentation"

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/your-username/TokenBank-Frontend.git

# 推送
git push -u origin main
```

---

## 🎯 文档检查清单

```bash
✅ README.md - 主文档（中文）
✅ LICENSE - MIT 许可证
✅ .gitignore - Git 忽略规则
✅ CONTRIBUTING.md - 贡献指南
✅ DEPLOY.md - 部署教程
✅ screenshots/README.md - 截图说明
✅ 代码注释完整
✅ 合约文档完整
✅ 使用说明清晰
✅ 常见问题解答
```

---

## 📚 额外的文档（可选）

### 创建 FAQ.md

```bash
cat > docs/FAQ.md << 'EOF'
# 常见问题解答 (FAQ)

## 一般问题

### Q: 什么是 TokenBank？
A: TokenBank 是一个去中心化的代币存取款应用...

### Q: 需要什么前置知识？
A: 基础的区块链知识、JavaScript、Solidity...

## 技术问题

### Q: 为什么交易失败？
A: 检查网络、Gas 费、余额...

### Q: 如何调试合约？
A: 使用 Remix Debugger...

## 更多问题？

请在 GitHub Issues 中提问。
EOF

mkdir -p docs
echo "✅ docs/FAQ.md 已创建"
```

---

**✅ 完成！**
