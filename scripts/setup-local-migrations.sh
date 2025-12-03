#!/bin/bash

# 本地数据库迁移和配置脚本
# 在创建数据库后运行此脚本

set -e

echo "🔄 开始运行本地Prisma迁移和网络配置..."

# 数据库连接信息
DB_USER="ngp_user"
DB_PASSWORD="ngp_password_2024"
DB_HOST="localhost"

# 切换到monitor-service目录
cd "$(dirname "$0")/.."
MONITOR_SERVICE_DIR=$(pwd)

echo "工作目录: $MONITOR_SERVICE_DIR"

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

# 如果迁移没有创建networks表，使用db push
echo "🔍 检查表结构..."
for db in ngp_monitor_bsc ngp_monitor_polygon ngp_monitor_ethereum; do
  if ! mysql -u "$DB_USER" -p"$DB_PASSWORD" "$db" -e "SHOW TABLES LIKE 'networks';" 2>/dev/null | grep -q networks; then
    echo "  数据库 $db 缺少networks表，使用db push创建..."
    MONITOR_DATABASE_URL="mysql://$DB_USER:$DB_PASSWORD@$DB_HOST:3306/$db" \
      npx prisma db push --schema=prisma/multi-network-schema.prisma --accept-data-loss 2>&1 | tail -5 || {
      echo "  ⚠️  db push有错误，但可能表已创建"
    }
  fi
done

# 插入网络配置
echo "📝 插入网络配置..."
mysql -u "$DB_USER" -p"$DB_PASSWORD" <<'EOF'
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
EOF

echo "✅ 网络配置插入完成！"

# 验证
echo "🔍 验证数据库设置..."
for db in ngp_monitor_bsc ngp_monitor_polygon ngp_monitor_ethereum; do
  echo "  检查数据库: $db"
  mysql -u "$DB_USER" -p"$DB_PASSWORD" "$db" -e "SELECT name, chain_id, display_name, is_active FROM networks;" 2>&1 || {
    echo "  ⚠️  数据库 $db 验证失败"
  }
done

echo "🎉 本地数据库迁移和配置完成！"


