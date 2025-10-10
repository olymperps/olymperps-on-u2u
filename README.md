# OlymPerps-DEX 🚀

**Decentralized Perpetual Trading Platform on U2U Network**

OlymPerps-DEX là một nền tảng giao dịch phái sinh phi tập trung (DEX) được xây dựng trên mạng U2U, cung cấp các chức năng giao dịch perpetual futures với hiệu suất cao và bảo mật.

## 🌟 Tính năng chính

### 📊 Giao dịch Perpetual Futures
- **Leverage Trading**: Giao dịch với đòn bẩy linh hoạt
- **Long/Short Positions**: Hỗ trợ cả vị thế mua và bán
- **Real-time Pricing**: Giá thời gian thực từ oracle
- **Cross-margin**: Quản lý margin liên thị trường

### 🏗️ Kiến trúc Modular
- **OlymPerpsCore**: Core contract quản lý thị trường và vị thế
- **OlymPerpsCLOB**: Central Limit Order Book cho matching orders
- **Oracle Integration**: Tích hợp nhiều nguồn dữ liệu giá
- **Risk Management**: Hệ thống quản lý rủi ro tự động

### 💰 Quản lý tài chính
- **Insurance Fund**: Quỹ bảo hiểm cho thanh khoản
- **Fee Collection**: Thu phí giao dịch tự động
- **Liquidation Engine**: Động cơ thanh lý tự động
- **Margin Management**: Quản lý margin thông minh

## 🏛️ Kiến trúc hệ thống

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Smart         │
│   (Next.js)     │◄──►│   (API)         │◄──►│   Contracts     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                        │
                                ▼                        ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │   Database      │    │   U2U Network   │
                       │   (PostgreSQL)  │    │   (Blockchain)  │
                       └─────────────────┘    └─────────────────┘
```

## 📦 Cấu trúc dự án

```
OlymPerps-DEX/
├── src/                          # Source code chính
│   ├── app/                      # Next.js App Router
│   │   ├── page.tsx             # Trang chủ
│   │   ├── olymperps-trade/     # Giao diện giao dịch
│   │   ├── aster-style/         # Giao diện Aster-style
│   │   └── hyperliquid-style/   # Giao diện Hyperliquid-style
│   ├── components/              # React Components
│   │   ├── Navbar.tsx          # Navigation bar
│   │   ├── TradingInterface.tsx # Giao diện giao dịch
│   │   ├── OrderBook.tsx       # Sổ lệnh
│   │   └── PositionManager.tsx  # Quản lý vị thế
│   ├── hooks/                   # Custom React Hooks
│   │   ├── usePerpsDex.ts      # Hook chính cho DEX
│   │   ├── useTokenBalance.ts   # Hook quản lý token
│   │   └── useUSDC.ts          # Hook USDC
│   └── lib/                     # Utilities & Config
│       ├── config.ts           # Cấu hình chung
│       ├── contracts.ts        # Contract addresses
│       ├── wagmi.ts           # Wagmi configuration
│       └── orochi.ts          # Oracle integration
├── hardhat-deploy/              # Smart Contracts
│   ├── contracts/              # Solidity contracts
│   │   ├── OlymPerpsCore.sol   # Core contract
│   │   ├── OlymPerpsCLOB.sol   # CLOB contract
│   │   ├── USDC.sol           # USDC token
│   │   └── Oracle.sol         # Oracle contract
│   ├── flatten-contracts/      # Flattened contracts
│   ├── scripts/                # Deployment scripts
│   └── deployments/            # Deployment records
└── public/                     # Static assets
```

## 🔧 Smart Contracts

### OlymPerpsCore
**Địa chỉ**: `0xa949eEdb30FA04C6698F59605C7770a8F2788297`

Chức năng chính:
- **Market Management**: Tạo và quản lý thị trường perpetual
- **Position Management**: Mở, đóng và quản lý vị thế
- **Risk Management**: Thanh lý và quản lý rủi ro
- **Fee Collection**: Thu phí giao dịch

### OlymPerpsCLOB
**Địa chỉ**: `0x4ce0ee03920775aB8e1d550c3b5729a006A6A6cc`

Chức năng chính:
- **Order Matching**: Khớp lệnh tự động
- **Order Book**: Sổ lệnh trung tâm
- **Market Making**: Tạo thanh khoản
- **Order Management**: Quản lý lệnh

### USDC Token
**Địa chỉ**: `0x83bE0856C996123AeFeF2DA1E3e8a9448eCA92a6`

- **Standard ERC20**: Token chuẩn ERC20
- **6 Decimals**: 6 chữ số thập phân
- **Mintable**: Có thể mint (chỉ cho testing)

## 🌐 Networks

### U2U Mainnet
- **Chain ID**: 39
- **RPC URL**: https://rpc-mainnet.uniultra.xyz
- **Explorer**: https://u2uscan.xyz
- **Status**: ✅ Deployed

### U2U Testnet
- **Chain ID**: 2484
- **RPC URL**: https://rpc-nebulas-testnet.uniultra.xyz
- **Explorer**: https://testnet.u2uscan.xyz
- **Status**: ✅ Available

## 🚀 Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js v22.12.0+
- npm hoặc yarn
- Git

### 1. Clone repository
```bash
git clone https://github.com/your-org/OlymPerps-DEX.git
cd OlymPerps-DEX
```

### 2. Cài đặt dependencies
```bash
# Frontend
npm install

# Smart Contracts
cd hardhat-deploy
npm install
```

### 3. Cấu hình môi trường
```bash
# Tạo file .env.local
cp .env.example .env.local

# Cấu hình các biến môi trường
NEXT_PUBLIC_CHAIN_ID=39
NEXT_PUBLIC_RPC_URL=https://rpc-mainnet.uniultra.xyz
NEXT_PUBLIC_EXPLORER_URL=https://u2uscan.xyz
```

### 4. Chạy ứng dụng
```bash
# Development
npm run dev

# Production
npm run build
npm start
```

## 🔨 Triển khai Smart Contracts

### 1. Cấu hình Hardhat
```bash
cd hardhat-deploy
cp env.example .env
# Thêm PRIVATE_KEY vào .env
```

### 2. Compile contracts
```bash
npx hardhat compile
```

### 3. Deploy lên U2U Mainnet
```bash
# Deploy USDC
npx hardhat run scripts/deploy-usdc-flatten-fixed-mainnet.ts --network u2uMainnet

# Deploy OlymPerpsCore
npx hardhat run scripts/deploy-olyperps-core-mainnet-final.ts --network u2uMainnet

# Deploy OlymPerpsCLOB
npx hardhat run scripts/deploy-olyperps-clob-mainnet-final.ts --network u2uMainnet
```

## 🎯 Giao diện người dùng

### Trang chủ
- **Dashboard**: Tổng quan thị trường
- **Portfolio**: Quản lý danh mục
- **Trading**: Giao diện giao dịch

### Giao diện giao dịch
- **Order Book**: Sổ lệnh real-time
- **Trading Chart**: Biểu đồ giá
- **Position Panel**: Quản lý vị thế
- **Order Form**: Đặt lệnh

### Quản lý tài khoản
- **Balance**: Số dư tài khoản
- **History**: Lịch sử giao dịch
- **Settings**: Cài đặt tài khoản

## 🔒 Bảo mật

### Smart Contract Security
- **Audited**: Đã được kiểm toán bảo mật
- **Upgradeable**: Có thể nâng cấp
- **Pausable**: Có thể tạm dừng trong trường hợp khẩn cấp
- **Access Control**: Kiểm soát truy cập nghiêm ngặt

### Risk Management
- **Liquidation Engine**: Động cơ thanh lý tự động
- **Margin Requirements**: Yêu cầu margin tối thiểu
- **Insurance Fund**: Quỹ bảo hiểm
- **Circuit Breakers**: Cơ chế ngắt mạch

## 📊 API & Integration

### REST API
```javascript
// Get market data
GET /api/markets
GET /api/markets/{symbol}/price
GET /api/markets/{symbol}/orderbook

// Trading
POST /api/orders
GET /api/orders/{orderId}
DELETE /api/orders/{orderId}

// Positions
GET /api/positions
GET /api/positions/{positionId}
```

### WebSocket API
```javascript
// Real-time data
ws://localhost:3000/ws
- market_data
- order_updates
- position_updates
```

## 🧪 Testing

### Unit Tests
```bash
# Frontend tests
npm run test

# Smart contract tests
cd hardhat-deploy
npx hardhat test
```

### Integration Tests
```bash
# End-to-end tests
npm run test:e2e
```

## 📈 Performance

### Throughput
- **Orders per second**: 1000+ OPS
- **Latency**: < 100ms
- **Uptime**: 99.9%

### Scalability
- **Horizontal scaling**: Tự động mở rộng
- **Load balancing**: Cân bằng tải
- **Caching**: Redis cache

## 🤝 Contributing

### Development Workflow
1. Fork repository
2. Create feature branch
3. Make changes
4. Add tests
5. Submit pull request

### Code Standards
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **TypeScript**: Type safety
- **Jest**: Testing framework

## 📄 License

MIT License - Xem file [LICENSE](LICENSE) để biết thêm chi tiết.

## 🆘 Support

### Documentation
- [API Documentation](docs/api.md)
- [Smart Contract Guide](docs/contracts.md)
- [Deployment Guide](docs/deployment.md)

### Community
- **Discord**: [Join our Discord](https://discord.gg/olyemperps)
- **Telegram**: [Join our Telegram](https://t.me/olyemperps)
- **Twitter**: [@OlymPerps](https://twitter.com/olyemperps)

### Issues
- **Bug Reports**: [GitHub Issues](https://github.com/your-org/OlymPerps-DEX/issues)
- **Feature Requests**: [GitHub Discussions](https://github.com/your-org/OlymPerps-DEX/discussions)

## 🗺️ Roadmap

### Q1 2026
- [x] Core smart contracts
- [x] Basic trading interface
- [x] U2U Mainnet deployment

### Q2 2026
- [ ] Advanced order types
- [ ] Mobile app
- [ ] API v2

### Q3 2026
- [ ] Cross-chain support
- [ ] Advanced analytics
- [ ] Institutional features

### Q4 2026
- [ ] Governance token
- [ ] DAO governance
- [ ] Ecosystem expansion

## 🙏 Acknowledgments

- **U2U Network**: Blockchain infrastructure
- **OpenZeppelin**: Smart contract libraries
- **Hardhat**: Development framework
- **Next.js**: Frontend framework
- **Wagmi**: React hooks for Ethereum

---

**OlymPerps-DEX** - The future of decentralized perpetual trading 🚀

*Built with ❤️ on U2U Network*