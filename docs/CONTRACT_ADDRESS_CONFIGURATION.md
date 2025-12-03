# 合约地址配置机制

## 概述

监控服务支持两种合约地址配置方式：
1. **静态配置**：从 JSON 配置文件读取
2. **动态配置**：从管理数据库（`ngp_management`）读取

## 配置方式

### 1. 静态配置（配置文件）

**配置文件位置**：`config/multi-network.json`

**配置结构**：
```json
{
  "networks": {
    "bsc": {
      "chainId": 56,
      "contracts": [
        {
          "name": "Meshes",
          "address": "0x...",
          "abiPath": "./abis/Meshes.json"
        }
      ]
    }
  }
}
```

**特点**：
- ✅ 简单直接，适合开发和测试
- ✅ 不需要数据库连接
- ❌ 需要手动更新配置文件
- ❌ 不支持运行时动态更新

**当前状态**：
- **BSC Testnet**：已配置实际合约地址
- **BSC Mainnet**：占位符 `0x0000000000000000000000000000000000000000`
- **Polygon Mainnet**：占位符 `0x0000000000000000000000000000000000000000`
- **Ethereum Mainnet**：占位符 `0x0000000000000000000000000000000000000000`

### 2. 动态配置（数据库）

**数据源**：`ngp_management` 数据库的 `contract_status` 表

**表结构**：
```sql
contract_status (
  contract_name VARCHAR(100),
  contract_address VARCHAR(42),
  network VARCHAR(50),
  chain_id INT,
  is_paused BOOLEAN,
  last_block BIGINT,
  ...
)
```

**工作流程**：
1. `ContractSyncService` 从管理数据库读取合约信息
2. `DynamicConfigLoader` 将数据库数据转换为配置格式
3. 合约地址被同步到监控数据库的 `contracts` 表
4. 支持监听数据库变化并自动更新（每30秒轮询一次）

**特点**：
- ✅ 集中管理，所有服务共享同一数据源
- ✅ 支持运行时动态更新
- ✅ 与 Management Console 集成
- ❌ 需要数据库连接
- ❌ 需要确保数据库中有正确的合约地址

## 配置模式

通过 `--config-mode` 参数或环境变量控制配置方式：

### `local` 模式
```bash
npx tsx src/cli.ts start --network bsc --config-mode local
```
- 使用配置文件中的合约地址
- 忽略数据库中的合约地址
- 适合本地开发和测试

### `db` 模式（默认）
```bash
npx tsx src/cli.ts start --network bsc --config-mode db
```
- 从管理数据库读取合约地址
- 如果数据库连接失败，回退到配置文件
- 适合生产环境

### `db2local` 模式
```bash
npx tsx src/cli.ts start --network bsc --config-mode db2local
```
- 从数据库读取合约地址
- 将合约地址写入配置文件（未来功能）
- 适合同步配置到本地

## 代码流程

### 1. 配置加载流程

```
CLI (cli.ts)
  ↓
MultiNetworkManager
  ↓
MultiNetworkLoader (加载基础配置)
  ↓
DynamicConfigLoader (如果启用)
  ↓
ContractSyncService (从数据库获取合约)
  ↓
MonitorService (使用最终配置)
```

### 2. 关键类说明

#### `MultiNetworkLoader`
- **职责**：从 JSON 文件加载网络配置
- **文件**：`src/config/MultiNetworkLoader.ts`
- **方法**：
  - `getNetworkConfig(networkName)`: 获取指定网络配置
  - `getNetworkNames()`: 获取所有网络名称

#### `DynamicConfigLoader`
- **职责**：从数据库加载合约地址并转换为配置格式
- **文件**：`src/config/DynamicConfigLoader.ts`
- **方法**：
  - `initialize()`: 初始化并加载合约配置
  - `getDynamicConfig()`: 获取动态配置
  - `startWatching()`: 启动合约变化监听

#### `ContractSyncService`
- **职责**：管理数据库和监控数据库之间的合约同步
- **文件**：`src/services/ContractSyncService.ts`
- **方法**：
  - `getDeployedContracts()`: 获取所有已部署的合约
  - `getContractsForChain(chainId)`: 获取指定链的合约
  - `syncContractsToMonitor()`: 同步合约到监控数据库
  - `watchContractChanges()`: 监听合约变化

#### `MonitorService`
- **职责**：使用配置启动监控服务
- **文件**：`src/MonitorService.ts`
- **方法**：
  - `init()`: 初始化服务，加载配置
  - `registerContracts()`: 注册合约到监控数据库

### 3. 合约注册流程

```typescript
// MonitorService.init()
1. 如果使用动态配置：
   - 调用 dynamicConfigLoader.initialize()
   - 从数据库获取合约列表
   - 更新 currentConfig.contracts

2. 调用 registerContracts()
   - 查询 networks 表获取 networkId
   - 遍历 contracts 配置
   - 使用 networkId + address 作为唯一键
   - 插入或更新 contracts 表
```

## 数据库表结构

### 管理数据库 (`ngp_management`)

**`contract_status` 表**：
```sql
CREATE TABLE contract_status (
  id INT PRIMARY KEY,
  contract_name VARCHAR(100),
  contract_address VARCHAR(42),
  network VARCHAR(50),
  chain_id INT,
  is_paused BOOLEAN,
  last_block BIGINT,
  last_updated DATETIME,
  ...
);
```

### 监控数据库 (`ngp_monitor_*`)

**`contracts` 表**：
```sql
CREATE TABLE contracts (
  id INT PRIMARY KEY,
  network_id INT,  -- 关联 networks.id
  address VARCHAR(42),
  name VARCHAR(100),
  abi_version VARCHAR(20),
  ...
  UNIQUE KEY (network_id, address)
);
```

## 使用示例

### 示例1：使用静态配置启动 BSC Testnet
```bash
MONITOR_DATABASE_URL='mysql://.../ngp_monitor_bsc_testnet' \
CONFIG_PATH='config/multi-network.json' \
npx tsx src/cli.ts start --network bsc-testnet --config-mode local
```

### 示例2：使用动态配置启动 BSC Mainnet
```bash
MANAGEMENT_DATABASE_URL='mysql://.../ngp_management' \
MONITOR_DATABASE_URL='mysql://.../ngp_monitor_bsc' \
CONFIG_PATH='config/multi-network.json' \
npx tsx src/cli.ts start --network bsc --config-mode db
```

### 示例3：查看已部署的合约
```bash
MANAGEMENT_DATABASE_URL='mysql://.../ngp_management' \
MONITOR_DATABASE_URL='mysql://.../ngp_monitor_bsc' \
npx tsx src/cli.ts list-contracts --chain-id 56
```

### 示例4：同步合约到监控数据库
```bash
MANAGEMENT_DATABASE_URL='mysql://.../ngp_management' \
MONITOR_DATABASE_URL='mysql://.../ngp_monitor_bsc' \
npx tsx src/cli.ts sync-contracts
```

## 配置优先级

当使用 `db` 模式时，配置优先级如下：

1. **数据库中的合约地址**（如果存在且有效）
2. **配置文件中的合约地址**（作为回退）

如果数据库连接失败或没有找到合约，系统会：
- 记录警告日志
- 回退到使用配置文件中的地址
- 继续启动服务

## 注意事项

1. **占位符地址**：
   - 配置文件中使用 `0x0000000000000000000000000000000000000000` 作为占位符
   - 这些地址会被注册到数据库，但不会产生实际的监控数据

2. **数据库同步**：
   - 合约地址从管理数据库同步到监控数据库
   - 使用 `networkId + address` 作为唯一键
   - 如果合约地址变化，需要重启监控服务或等待自动更新（30秒轮询）

3. **ABI 文件**：
   - ABI 文件路径在配置文件中指定
   - 动态配置假设 ABI 文件按合约名称存储在 `./abis/{ContractName}.json`

4. **网络映射**：
   - `ContractSyncService` 使用 `getChainIdFromNetwork()` 将网络名称映射到 Chain ID
   - 支持的网络：ethereum (1), goerli (5), polygon (137), mumbai (80001), bsc (56), bsc-testnet (97)

## 故障排查

### 问题1：合约地址为占位符
**症状**：日志显示合约已注册，但没有监控数据

**原因**：配置文件中使用了占位符地址

**解决**：
1. 检查 `config/multi-network.json` 中的合约地址
2. 如果使用 `db` 模式，检查管理数据库中的 `contract_status` 表
3. 确保合约地址不是 `0x0000000000000000000000000000000000000000`

### 问题2：动态配置加载失败
**症状**：日志显示 "Failed to load dynamic config, falling back to static config"

**原因**：数据库连接失败或没有找到合约

**解决**：
1. 检查 `MANAGEMENT_DATABASE_URL` 是否正确
2. 检查数据库连接是否正常
3. 检查 `contract_status` 表中是否有对应链的合约记录
4. 检查网络名称映射是否正确

### 问题3：合约未注册到监控数据库
**症状**：数据库中没有合约记录

**原因**：`registerContracts()` 未执行或失败

**解决**：
1. 检查日志中是否有 "Registered contracts" 消息
2. 检查 `networks` 表中是否有对应的网络记录
3. 检查 `networkId` 是否正确

---

**最后更新**：2025-12-01


