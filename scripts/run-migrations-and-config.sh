#!/bin/bash

# 在数据库创建后运行此脚本
# 执行Prisma迁移和网络配置插入

set -e

DB_USER="ngp_user"
DB_PASSWORD="ngp_password_2024"
DB_HOST="localhost"

echo "🔄 开始运行Prisma迁移和网络配置..."

cd /opt/ngp/deploy/monitor-service

# 运行Prisma迁移
echo "📦 运行Prisma迁移..."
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
mysql -u "$DB_USER" -p"$DB_PASSWORD" <<'EOF'
-- BSC Mainnet
USE ngp_monitor_bsc;
INSERT INTO networks (name, chain_id, display_name, rpc_urls, start_block, confirmations, scan_block_span, parallel_requests, is_active)
VALUES ('bsc', 56, 'BSC Mainnet', '["https://bsc-dataseed.binance.org"]', 39000000, 12, 1500, 6, true)
ON DUPLICATE KEY UPDATE 
  display_name = 'BSC Mainnet',
  rpc_urls = '["https://bsc-dataseed.binance.org"]',
  start_block = 39000000,
  confirmations = 12,
  scan_block_span = 1500,
  parallel_requests = 6,
  is_active = true;

-- Polygon Mainnet
USE ngp_monitor_polygon;
INSERT INTO networks (name, chain_id, display_name, rpc_urls, start_block, confirmations, scan_block_span, parallel_requests, is_active)
VALUES ('polygon', 137, 'Polygon Mainnet', '["https://polygon-rpc.com"]', 50000000, 12, 2000, 8, true)
ON DUPLICATE KEY UPDATE 
  display_name = 'Polygon Mainnet',
  rpc_urls = '["https://polygon-rpc.com"]',
  start_block = 50000000,
  confirmations = 12,
  scan_block_span = 2000,
  parallel_requests = 8,
  is_active = true;

-- Ethereum Mainnet
USE ngp_monitor_ethereum;
INSERT INTO networks (name, chain_id, display_name, rpc_urls, start_block, confirmations, scan_block_span, parallel_requests, is_active)
VALUES ('ethereum', 1, 'Ethereum Mainnet', '["https://eth.llamarpc.com"]', 19000000, 12, 1000, 4, true)
ON DUPLICATE KEY UPDATE 
  display_name = 'Ethereum Mainnet',
  rpc_urls = '["https://eth.llamarpc.com"]',
  start_block = 19000000,
  confirmations = 12,
  scan_block_span = 1000,
  parallel_requests = 4,
  is_active = true;
EOF

echo "✅ 网络配置插入完成！"

# 验证
echo "🔍 验证数据库设置..."
for db in ngp_monitor_bsc ngp_monitor_polygon ngp_monitor_ethereum; do
  echo "  检查数据库: $db"
  mysql -u "$DB_USER" -p"$DB_PASSWORD" "$db" -e "SELECT name, chain_id, display_name, is_active FROM networks;" || {
    echo "  ⚠️  数据库 $db 验证失败"
  }
done

echo "🎉 数据库迁移和配置完成！"


