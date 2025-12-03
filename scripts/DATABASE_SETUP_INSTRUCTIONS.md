# 数据库设置说明

## 步骤1: 创建数据库（需要root权限）

在服务器上执行以下命令：

```bash
ssh mesh-ngp-server
cd /opt/ngp/deploy/monitor-service/scripts
mysql -u root -p < setup-databases-server.sql
```

或者手动执行：

```bash
mysql -u root -p
```

然后执行SQL：
```sql
CREATE DATABASE IF NOT EXISTS ngp_monitor_bsc CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS ngp_monitor_polygon CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS ngp_monitor_ethereum CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

GRANT ALL PRIVILEGES ON ngp_monitor_bsc.* TO 'ngp_user'@'localhost';
GRANT ALL PRIVILEGES ON ngp_monitor_polygon.* TO 'ngp_user'@'localhost';
GRANT ALL PRIVILEGES ON ngp_monitor_ethereum.* TO 'ngp_user'@'localhost';
FLUSH PRIVILEGES;
```

## 步骤2: 运行Prisma迁移

创建数据库后，运行以下命令为每个数据库创建表结构：

```bash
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

## 步骤3: 插入网络配置

在每个数据库中插入网络配置记录：

```bash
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

## 验证

检查数据库和表是否创建成功：

```bash
mysql -u ngp_user -pngp_password_2024 -e "SHOW DATABASES LIKE 'ngp_monitor%';"
mysql -u ngp_user -pngp_password_2024 ngp_monitor_bsc -e "SHOW TABLES;"
mysql -u ngp_user -pngp_password_2024 ngp_monitor_bsc -e "SELECT * FROM networks;"
```


