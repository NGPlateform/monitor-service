# 本地数据库设置指南

## 步骤1: 创建数据库（需要root权限）

### 方法A: 使用SQL脚本

```bash
cd /home/bob/ngp-dev/monitor-service/scripts
sudo mysql < setup-local-databases.sql
```

### 方法B: 手动执行SQL

```bash
sudo mysql
```

然后执行：
```sql
CREATE DATABASE IF NOT EXISTS ngp_monitor_bsc CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS ngp_monitor_polygon CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS ngp_monitor_ethereum CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 如果ngp_user不存在，先创建用户:
-- CREATE USER 'ngp_user'@'localhost' IDENTIFIED BY 'ngp_password_2024';

GRANT ALL PRIVILEGES ON ngp_monitor_bsc.* TO 'ngp_user'@'localhost';
GRANT ALL PRIVILEGES ON ngp_monitor_polygon.* TO 'ngp_user'@'localhost';
GRANT ALL PRIVILEGES ON ngp_monitor_ethereum.* TO 'ngp_user'@'localhost';
FLUSH PRIVILEGES;
```

## 步骤2: 运行Prisma迁移

```bash
cd /home/bob/ngp-dev/monitor-service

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

## 步骤3: 如果迁移没有创建networks表，使用db push

```bash
cd /home/bob/ngp-dev/monitor-service

# BSC Mainnet
MONITOR_DATABASE_URL="mysql://ngp_user:ngp_password_2024@localhost:3306/ngp_monitor_bsc" \
  npx prisma db push --schema=prisma/multi-network-schema.prisma --accept-data-loss

# Polygon Mainnet
MONITOR_DATABASE_URL="mysql://ngp_user:ngp_password_2024@localhost:3306/ngp_monitor_polygon" \
  npx prisma db push --schema=prisma/multi-network-schema.prisma --accept-data-loss

# Ethereum Mainnet
MONITOR_DATABASE_URL="mysql://ngp_user:ngp_password_2024@localhost:3306/ngp_monitor_ethereum" \
  npx prisma db push --schema=prisma/multi-network-schema.prisma --accept-data-loss
```

## 步骤4: 插入网络配置

```bash
mysql -u ngp_user -pngp_password_2024
```

然后执行：
```sql
-- BSC Mainnet
USE ngp_monitor_bsc;
INSERT INTO networks (name, chain_id, display_name, rpc_urls, start_block, confirmations, scan_block_span, parallel_requests, is_active, updated_at)
VALUES ('bsc', 56, 'BSC Mainnet', '["https://bsc-dataseed.binance.org"]', 39000000, 12, 1500, 6, true, NOW())
ON DUPLICATE KEY UPDATE 
  display_name = 'BSC Mainnet',
  rpc_urls = '["https://bsc-dataseed.binance.org"]',
  start_block = 39000000,
  confirmations = 12,
  scan_block_span = 1500,
  parallel_requests = 6,
  is_active = true,
  updated_at = NOW();

-- Polygon Mainnet
USE ngp_monitor_polygon;
INSERT INTO networks (name, chain_id, display_name, rpc_urls, start_block, confirmations, scan_block_span, parallel_requests, is_active, updated_at)
VALUES ('polygon', 137, 'Polygon Mainnet', '["https://polygon-rpc.com"]', 50000000, 12, 2000, 8, true, NOW())
ON DUPLICATE KEY UPDATE 
  display_name = 'Polygon Mainnet',
  rpc_urls = '["https://polygon-rpc.com"]',
  start_block = 50000000,
  confirmations = 12,
  scan_block_span = 2000,
  parallel_requests = 8,
  is_active = true,
  updated_at = NOW();

-- Ethereum Mainnet
USE ngp_monitor_ethereum;
INSERT INTO networks (name, chain_id, display_name, rpc_urls, start_block, confirmations, scan_block_span, parallel_requests, is_active, updated_at)
VALUES ('ethereum', 1, 'Ethereum Mainnet', '["https://eth.llamarpc.com"]', 19000000, 12, 1000, 4, true, NOW())
ON DUPLICATE KEY UPDATE 
  display_name = 'Ethereum Mainnet',
  rpc_urls = '["https://eth.llamarpc.com"]',
  start_block = 19000000,
  confirmations = 12,
  scan_block_span = 1000,
  parallel_requests = 4,
  is_active = true,
  updated_at = NOW();
```

## 步骤5: 生成Prisma客户端

```bash
cd /home/bob/ngp-dev/monitor-service
npx prisma generate --schema=prisma/multi-network-schema.prisma
```

## 验证

```bash
# 检查数据库
mysql -u ngp_user -pngp_password_2024 -e "SHOW DATABASES LIKE 'ngp_monitor%';"

# 检查表
mysql -u ngp_user -pngp_password_2024 ngp_monitor_bsc -e "SHOW TABLES;"

# 检查网络配置
mysql -u ngp_user -pngp_password_2024 ngp_monitor_bsc -e "SELECT * FROM networks;"
mysql -u ngp_user -pngp_password_2024 ngp_monitor_polygon -e "SELECT * FROM networks;"
mysql -u ngp_user -pngp_password_2024 ngp_monitor_ethereum -e "SELECT * FROM networks;"
```

## 自动化脚本

如果网络连接正常，可以使用自动化脚本：

```bash
# 1. 创建数据库（需要sudo）
sudo bash scripts/setup-local-databases.sh

# 2. 运行迁移和配置
bash scripts/setup-local-migrations.sh
```


