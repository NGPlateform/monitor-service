# 本地监控服务调试总结

## ✅ 已修复的问题

### 1. Prisma客户端路径问题
- **问题**: `BlockScanner`、`LogIndexer`、`TxDecoder`等文件使用旧的`generated/prisma`路径
- **修复**: 更新所有导入为`generated/multi-network-prisma`
- **状态**: ✅ 已修复

### 2. Checkpoint查询问题
- **问题**: `Checkpoint`模型使用`networkId`，但代码使用`chainId`查询
- **修复**: 
  - 添加`getNetworkId()`方法缓存networkId
  - 修改`loadCheckpoint()`和`saveCheckpoint()`使用networkId
- **状态**: ✅ 已修复

### 3. Block查询问题
- **问题**: `Block`模型使用`networkId`，但代码使用`chainId`查询
- **修复**: 
  - 修改`scanBlockRange()`中的block upsert使用`networkId_blockNumber`
  - 修改`checkReorg()`使用`networkId_blockNumber`
- **状态**: ✅ 已修复

### 4. Contract注册问题
- **问题**: `Contract`模型使用`networkId_address`唯一键，但代码使用`address_networkId`
- **修复**: 修改`registerContracts()`使用正确的唯一键名称
- **状态**: ✅ 已修复

### 5. Anomaly创建问题
- **问题**: `Anomaly`模型使用`networkId`，但代码使用`chainId`
- **修复**: 修改`checkReorg()`中的anomaly创建使用networkId
- **状态**: ✅ 已修复

### 6. Logs目录缺失
- **问题**: `BlockScanner`尝试写入日志文件但目录不存在
- **修复**: 创建`logs`目录
- **状态**: ✅ 已修复

### 7. Management Prisma客户端
- **问题**: `management-prisma`客户端未生成
- **修复**: 运行`npx prisma generate --schema=prisma/management.prisma`
- **状态**: ✅ 已修复

## ✅ 已修复的问题（续）

### 8. LogIndexer和TxDecoder中的chainId使用
- **问题**: `LogIndexer`和`TxDecoder`中仍在使用`chainId`查询Event和FunctionCall
- **修复**: 
  - 添加`getNetworkId()`方法（类似`BlockScanner`）
  - `LogIndexer.ts`: `chainId_txHash_logIndex` → `networkId_txHash_logIndex`
  - `TxDecoder.ts`: `chainId_txHash` → `networkId_txHash`
  - 在event和functionCall数据中使用`networkId`而不是`chainId`
- **状态**: ✅ 已修复

### 2. 合约地址为占位符
- **问题**: 配置文件中所有合约地址都是`0x0000000000000000000000000000000000000000`
- **影响**: 监控服务无法扫描实际合约数据
- **状态**: ⚠️ 需要填入实际合约地址

## 📊 当前状态

### 服务启动
- ✅ 服务可以成功启动
- ✅ 合约注册成功（7个合约）
- ✅ 区块扫描器启动
- ✅ 所有Prisma查询使用正确的`networkId`
- ⚠️ 由于合约地址为占位符，无法扫描实际数据

### 数据库连接
- ✅ Prisma客户端连接正常
- ✅ Network查询正常
- ✅ Contract注册正常

## 🔧 服务器修复步骤

基于本地调试结果，服务器上需要执行以下修复：

1. **创建logs目录**
   ```bash
   ssh mesh-ngp-server "cd /opt/ngp/deploy/monitor-service && mkdir -p logs"
   ```

2. **生成management-prisma客户端**
   ```bash
   ssh mesh-ngp-server "cd /opt/ngp/deploy/monitor-service && \
     MANAGEMENT_DATABASE_URL='mysql://ngp_user:ngp_password_2024@localhost:3306/ngp_management' \
     npx prisma generate --schema=prisma/management.prisma"
   ```

3. **同步修复后的代码**
   - `src/scanner/BlockScanner.ts` - 已修复checkpoint和block查询
   - `src/MonitorService.ts` - 已修复contract注册
   - `src/indexer/LogIndexer.ts` - 已修复event查询和保存
   - `src/indexer/TxDecoder.ts` - 已修复functionCall和event查询和保存

4. **重新编译和部署**
   ```bash
   ssh mesh-ngp-server "cd /opt/ngp/deploy/monitor-service && \
     npm run build && \
     cp -r src/generated dist/ && \
     pm2 restart ngp-monitor-bsc ngp-monitor-polygon ngp-monitor-ethereum"
   ```

---

**调试时间**: 2025-12-01
**状态**: ✅ 主要问题已定位并修复，服务可以启动

