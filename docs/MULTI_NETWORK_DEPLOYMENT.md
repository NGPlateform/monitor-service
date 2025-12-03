# 多网络独立数据库部署说明

## 已完成的工作

### 1. 配置文件更新
- ✅ 更新了 `ecosystem.multi-network.config.js`，为每个网络配置了独立的数据库URL
- ✅ 更新了 `management/env.local`，添加了BSC、Polygon、Ethereum主网的配置
- ✅ 创建了数据库设置SQL脚本 `scripts/setup-multi-network-databases.sql`
- ✅ 创建了自动化数据库设置脚本 `scripts/setup-databases.sh`

### 2. 代码修改
- ✅ 创建了 `src/api/database-manager.ts`，实现了多数据库连接管理
- ✅ 更新了 `src/api/server.ts`，所有API端点现在支持`network`参数来选择对应的数据库

### 3. 服务器数据备份
- ✅ 已备份 `ngp_management` 数据库到 `backups/ngp_management_backup_*.sql`
- ✅ 已备份 `ngp_monitor_bsc_testnet` 数据库到 `backups/ngp_monitor_bsc_testnet_backup_*.sql`

---

## 需要手动执行的步骤

### 步骤1: 在服务器上创建数据库

**方法A: 使用SQL脚本（推荐）**

```bash
# 1. 将SQL脚本上传到服务器
scp monitor-service/scripts/setup-multi-network-databases.sql \
    mesh-ngp-server:/opt/ngp/deploy/monitor-service/scripts/

# 2. 在服务器上执行（需要root密码）
ssh mesh-ngp-server
cd /opt/ngp/deploy/monitor-service/scripts
mysql -u root -p < setup-multi-network-databases.sql
```

**方法B: 手动执行SQL命令**

```bash
ssh mesh-ngp-server
mysql -u root -p
```

然后执行：
```sql
CREATE DATABASE IF NOT EXISTS ngp_monitor_bsc CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS ngp_monitor_polygon CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS ngp_monitor_ethereum CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

GRANT ALL PRIVILEGES ON ngp_monitor_bsc.* TO 'ngp_user'@'localhost';
GRANT ALL PRIVILEGES ON ngp_monitor_polygon.* TO 'ngp_user'@'localhost';
GRANT ALL PRIVILEGES ON ngp_monitor_ethereum.* TO 'ngp_user'@'localhost';
FLUSH PRIVILEGES;
```

### 步骤2: 在服务器上运行Prisma迁移

```bash
ssh mesh-ngp-server
cd /opt/ngp/deploy/monitor-service

# BSC Mainnet
MONITOR_DATABASE_URL="mysql://ngp_user:ngp_password_2024@localhost:3306/ngp_monitor_bsc" \
  npx prisma migrate deploy --schema=prisma/multi-network-schema.prisma

# Polygon Mainnet
MONITOR_DATABASE_URL="mysql://ngp_user:ngp_password_2024@localhost:3306/ngp_monitor_polygon" \
  npx prisma migrate deploy --schema=prisma/multi-network-schema.prisma

# Ethereum Mainnet
MONITOR_DATABASE_URL="mysql://ngp_user:ngp_password_2024@localhost:3306/ngp_monitor_ethereum" \
  npx prisma migrate deploy --schema=prisma/multi-network-schema.prisma
```

### 步骤3: 插入网络配置记录

```bash
ssh mesh-ngp-server
mysql -u ngp_user -pngp_password_2024
```

然后执行：
```sql
-- BSC Mainnet
USE ngp_monitor_bsc;
INSERT INTO networks (name, chain_id, display_name, rpc_urls, start_block, confirmations, scan_block_span, parallel_requests, is_active)
VALUES ('bsc', 56, 'BSC Mainnet', '["https://bsc-dataseed.binance.org"]', 39000000, 12, 1500, 6, true)
ON DUPLICATE KEY UPDATE display_name = 'BSC Mainnet';

-- Polygon Mainnet
USE ngp_monitor_polygon;
INSERT INTO networks (name, chain_id, display_name, rpc_urls, start_block, confirmations, scan_block_span, parallel_requests, is_active)
VALUES ('polygon', 137, 'Polygon Mainnet', '["https://polygon-rpc.com"]', 50000000, 12, 2000, 8, true)
ON DUPLICATE KEY UPDATE display_name = 'Polygon Mainnet';

-- Ethereum Mainnet
USE ngp_monitor_ethereum;
INSERT INTO networks (name, chain_id, display_name, rpc_urls, start_block, confirmations, scan_block_span, parallel_requests, is_active)
VALUES ('ethereum', 1, 'Ethereum Mainnet', '["https://eth.llamarpc.com"]', 19000000, 12, 1000, 4, true)
ON DUPLICATE KEY UPDATE display_name = 'Ethereum Mainnet';
```

### 步骤4: 更新配置文件并同步到服务器

```bash
# 1. 更新 multi-network.json 中的合约地址（填入实际部署的合约地址）
# 2. 同步配置文件到服务器
scp monitor-service/config/multi-network.json \
    mesh-ngp-server:/opt/ngp/deploy/monitor-service/config/

scp monitor-service/ecosystem.multi-network.config.js \
    mesh-ngp-server:/opt/ngp/deploy/monitor-service/

scp -r monitor-service/src/api/* \
    mesh-ngp-server:/opt/ngp/deploy/monitor-service/src/api/

scp management/.env.local \
    mesh-ngp-server:/opt/ngp/deploy/management/.env.local
```

### 步骤5: 重新构建Monitor Service

```bash
ssh mesh-ngp-server
cd /opt/ngp/deploy/monitor-service

# 安装依赖（如果需要）
npm install

# 重新生成Prisma客户端
npx prisma generate --schema=prisma/multi-network-schema.prisma

# 构建TypeScript代码
npm run build
```

### 步骤6: 启动服务

```bash
ssh mesh-ngp-server
cd /opt/ngp/deploy/monitor-service

# 启动新的监控服务进程
pm2 start ecosystem.multi-network.config.js --only ngp-monitor-bsc
pm2 start ecosystem.multi-network.config.js --only ngp-monitor-polygon
pm2 start ecosystem.multi-network.config.js --only ngp-monitor-ethereum

# 重启API服务
pm2 restart monitor-service-api-prod

# 重启Management Console
pm2 restart management-prod

# 重启API Service
pm2 restart ngp-api-service
```

### 步骤7: 验证部署

```bash
# 检查进程状态
pm2 list

# 测试API
curl http://localhost:3002/api/networks
curl http://localhost:3002/api/stats?network=bsc
curl http://localhost:3002/api/stats?network=polygon
curl http://localhost:3002/api/stats?network=ethereum

# 检查数据库数据
mysql -u ngp_user -pngp_password_2024 -e "SELECT COUNT(*) FROM ngp_monitor_bsc.events;"
mysql -u ngp_user -pngp_password_2024 -e "SELECT COUNT(*) FROM ngp_monitor_polygon.events;"
mysql -u ngp_user -pngp_password_2024 -e "SELECT COUNT(*) FROM ngp_monitor_ethereum.events;"
```

---

## 注意事项

1. **合约地址**: 在部署前，需要更新 `multi-network.json` 中的合约地址为实际部署的地址
2. **数据库权限**: 创建数据库需要root权限，如果无法使用root，请联系数据库管理员
3. **Prisma客户端**: 确保使用 `multi-network-schema.prisma` 生成Prisma客户端
4. **环境变量**: 确保PM2配置中的数据库URL正确
5. **网络配置**: 每个数据库的 `networks` 表中必须有一条对应的网络配置记录

---

## 故障排查

### 问题1: Prisma客户端路径错误
**错误**: `Cannot find module '../generated/multi-network-prisma/index.js'`

**解决**: 
```bash
cd monitor-service
npx prisma generate --schema=prisma/multi-network-schema.prisma
```

### 问题2: 数据库连接失败
**错误**: `Access denied for user 'ngp_user'@'localhost'`

**解决**: 检查数据库用户权限，确保已正确授权

### 问题3: API返回404
**错误**: API端点返回404

**解决**: 检查API代码是否正确同步到服务器，并重新构建

---

## 相关文件

- 数据库设置脚本: `monitor-service/scripts/setup-multi-network-databases.sql`
- 自动化脚本: `monitor-service/scripts/setup-databases.sh`
- PM2配置: `monitor-service/ecosystem.multi-network.config.js`
- 数据库管理器: `monitor-service/src/api/database-manager.ts`
- API服务器: `monitor-service/src/api/server.ts`


