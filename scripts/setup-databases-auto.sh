#!/bin/bash

# 自动化数据库设置脚本
# 如果ngp_user没有CREATE权限，需要手动使用root执行SQL脚本

set -e

DB_USER="ngp_user"
DB_PASSWORD="ngp_password_2024"
DB_HOST="localhost"

echo "🚀 开始设置多网络数据库..."

# 尝试创建数据库（如果ngp_user有权限）
echo "📦 尝试创建数据库..."
for db in ngp_monitor_bsc ngp_monitor_polygon ngp_monitor_ethereum; do
  echo "  创建数据库: $db"
  mysql -u "$DB_USER" -p"$DB_PASSWORD" -e "CREATE DATABASE IF NOT EXISTS $db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>&1 || {
    echo "  ⚠️  无法创建数据库 $db，可能需要root权限"
    echo "  请手动执行: mysql -u root -p < /opt/ngp/deploy/monitor-service/scripts/setup-databases-server.sql"
    exit 1
  }
done

echo "✅ 数据库创建成功！"

# 运行Prisma迁移
echo "🔄 运行Prisma迁移..."
cd /opt/ngp/deploy/monitor-service

for db in ngp_monitor_bsc ngp_monitor_polygon ngp_monitor_ethereum; do
  echo "  迁移数据库: $db"
  MONITOR_DATABASE_URL="mysql://$DB_USER:$DB_PASSWORD@$DB_HOST:3306/$db" \
    npx prisma migrate deploy --schema=prisma/multi-network-schema.prisma || {
    echo "  ❌ 迁移失败: $db"
    exit 1
  }
done

echo "✅ Prisma迁移完成！"

# 插入网络配置
echo "📝 插入网络配置..."

mysql -u "$DB_USER" -p"$DB_PASSWORD" <<EOF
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
EOF

echo "✅ 网络配置插入完成！"
echo "🎉 数据库设置全部完成！"


