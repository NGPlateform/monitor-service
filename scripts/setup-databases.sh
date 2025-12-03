#!/bin/bash

# 多网络数据库设置脚本
# 在服务器上执行此脚本来创建数据库并运行迁移

set -e

echo "🚀 开始设置多网络数据库..."

# 数据库连接信息
DB_USER="ngp_user"
DB_PASSWORD="ngp_password_2024"
DB_HOST="localhost"
DB_PORT="3306"

# 数据库列表
DATABASES=(
  "ngp_monitor_bsc"
  "ngp_monitor_polygon"
  "ngp_monitor_ethereum"
)

# 网络配置
declare -A NETWORK_CONFIGS
NETWORK_CONFIGS["ngp_monitor_bsc"]='{"name":"bsc","chainId":56,"displayName":"BSC Mainnet","rpcUrls":["https://bsc-dataseed.binance.org"],"startBlock":39000000,"confirmations":12,"scanBlockSpan":1500,"parallelRequests":6}'
NETWORK_CONFIGS["ngp_monitor_polygon"]='{"name":"polygon","chainId":137,"displayName":"Polygon Mainnet","rpcUrls":["https://polygon-rpc.com"],"startBlock":50000000,"confirmations":12,"scanBlockSpan":2000,"parallelRequests":8}'
NETWORK_CONFIGS["ngp_monitor_ethereum"]='{"name":"ethereum","chainId":1,"displayName":"Ethereum Mainnet","rpcUrls":["https://eth.llamarpc.com"],"startBlock":19000000,"confirmations":12,"scanBlockSpan":1000,"parallelRequests":4}'

# 1. 创建数据库（需要root权限）
echo "📦 创建数据库..."
for db in "${DATABASES[@]}"; do
  echo "  创建数据库: $db"
  mysql -u root -e "CREATE DATABASE IF NOT EXISTS $db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" || {
    echo "  ⚠️  无法使用root创建数据库，请手动执行:"
    echo "     CREATE DATABASE IF NOT EXISTS $db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
  }
done

# 2. 授权用户（需要root权限）
echo "🔐 授权用户..."
for db in "${DATABASES[@]}"; do
  echo "  授权用户访问: $db"
  mysql -u root -e "GRANT ALL PRIVILEGES ON $db.* TO '$DB_USER'@'localhost';" || {
    echo "  ⚠️  无法使用root授权，请手动执行:"
    echo "     GRANT ALL PRIVILEGES ON $db.* TO '$DB_USER'@'localhost';"
  }
done

mysql -u root -e "FLUSH PRIVILEGES;" || echo "  ⚠️  无法刷新权限"

# 3. 运行Prisma迁移
echo "🔄 运行Prisma迁移..."
cd "$(dirname "$0")/.."

for db in "${DATABASES[@]}"; do
  echo "  迁移数据库: $db"
  MONITOR_DATABASE_URL="mysql://$DB_USER:$DB_PASSWORD@$DB_HOST:$DB_PORT/$db" \
    npx prisma migrate deploy --schema=prisma/multi-network-schema.prisma || {
    echo "  ❌ 迁移失败: $db"
    exit 1
  }
done

# 4. 插入网络配置
echo "📝 插入网络配置..."
for db in "${DATABASES[@]}"; do
  config="${NETWORK_CONFIGS[$db]}"
  network_name=$(echo "$config" | grep -o '"name":"[^"]*"' | cut -d'"' -f4)
  chain_id=$(echo "$config" | grep -o '"chainId":[0-9]*' | cut -d':' -f2)
  display_name=$(echo "$config" | grep -o '"displayName":"[^"]*"' | cut -d'"' -f4)
  rpc_urls=$(echo "$config" | grep -o '"rpcUrls":\[[^]]*\]')
  start_block=$(echo "$config" | grep -o '"startBlock":[0-9]*' | cut -d':' -f2)
  confirmations=$(echo "$config" | grep -o '"confirmations":[0-9]*' | cut -d':' -f2)
  scan_block_span=$(echo "$config" | grep -o '"scanBlockSpan":[0-9]*' | cut -d':' -f2)
  parallel_requests=$(echo "$config" | grep -o '"parallelRequests":[0-9]*' | cut -d':' -f2)
  
  echo "  插入网络配置: $db -> $network_name (Chain ID: $chain_id)"
  
  mysql -u "$DB_USER" -p"$DB_PASSWORD" "$db" <<EOF
INSERT INTO networks (name, chain_id, display_name, rpc_urls, start_block, confirmations, scan_block_span, parallel_requests, is_active)
VALUES ('$network_name', $chain_id, '$display_name', '$rpc_urls', $start_block, $confirmations, $scan_block_span, $parallel_requests, true)
ON DUPLICATE KEY UPDATE
  display_name = '$display_name',
  rpc_urls = '$rpc_urls',
  start_block = $start_block,
  confirmations = $confirmations,
  scan_block_span = $scan_block_span,
  parallel_requests = $parallel_requests,
  is_active = true;
EOF
done

echo "✅ 数据库设置完成！"


