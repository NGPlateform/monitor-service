#!/bin/bash

# 生成所有网络的Prisma客户端
# 在服务器上执行此脚本

set -e

echo "🔄 生成Prisma客户端..."

cd "$(dirname "$0")/.."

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
  "ngp_monitor_bsc_testnet"
)

# 为每个数据库生成Prisma客户端
for db in "${DATABASES[@]}"; do
  echo "  生成Prisma客户端: $db"
  MONITOR_DATABASE_URL="mysql://$DB_USER:$DB_PASSWORD@$DB_HOST:$DB_PORT/$db" \
    npx prisma generate --schema=prisma/multi-network-schema.prisma || {
    echo "  ❌ 生成失败: $db"
    exit 1
  }
done

echo "✅ Prisma客户端生成完成！"
echo "📝 注意: 所有数据库使用相同的Prisma客户端（multi-network-prisma），因为schema相同"


