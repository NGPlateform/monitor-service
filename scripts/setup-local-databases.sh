#!/bin/bash

# 本地数据库设置脚本
# 需要root权限来创建数据库

set -e

echo "🚀 开始设置本地多网络数据库..."

# 检查是否使用root权限
if [ "$EUID" -ne 0 ]; then 
    echo "⚠️  此脚本需要root权限来创建数据库"
    echo "请使用: sudo bash setup-local-databases.sh"
    exit 1
fi

# 数据库列表
DATABASES=(
  "ngp_monitor_bsc"
  "ngp_monitor_polygon"
  "ngp_monitor_ethereum"
)

# 1. 创建数据库
echo "📦 创建数据库..."
for db in "${DATABASES[@]}"; do
  echo "  创建数据库: $db"
  mysql -e "CREATE DATABASE IF NOT EXISTS $db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" || {
    echo "  ❌ 创建失败: $db"
    exit 1
  }
done

# 2. 检查ngp_user是否存在，如果存在则授权
echo "🔐 检查用户权限..."
if mysql -e "SELECT User FROM mysql.user WHERE User='ngp_user' AND Host='localhost';" | grep -q ngp_user; then
  echo "  为用户 ngp_user 授权..."
  for db in "${DATABASES[@]}"; do
    mysql -e "GRANT ALL PRIVILEGES ON $db.* TO 'ngp_user'@'localhost';" || {
      echo "  ⚠️  授权失败: $db (可能用户不存在)"
    }
  done
  mysql -e "FLUSH PRIVILEGES;"
else
  echo "  ⚠️  用户 ngp_user 不存在，跳过授权"
  echo "  如果需要，可以手动创建用户:"
  echo "    CREATE USER 'ngp_user'@'localhost' IDENTIFIED BY 'ngp_password_2024';"
  echo "    GRANT ALL PRIVILEGES ON ngp_monitor_bsc.* TO 'ngp_user'@'localhost';"
  echo "    GRANT ALL PRIVILEGES ON ngp_monitor_polygon.* TO 'ngp_user'@'localhost';"
  echo "    GRANT ALL PRIVILEGES ON ngp_monitor_ethereum.* TO 'ngp_user'@'localhost';"
  echo "    FLUSH PRIVILEGES;"
fi

echo "✅ 数据库创建完成！"
echo ""
echo "下一步: 运行 Prisma 迁移"
echo "  cd /home/bob/ngp-dev/monitor-service"
echo "  MONITOR_DATABASE_URL='mysql://ngp_user:ngp_password_2024@localhost:3306/ngp_monitor_bsc' npx prisma migrate deploy --schema=prisma/multi-network-schema.prisma"
echo "  MONITOR_DATABASE_URL='mysql://ngp_user:ngp_password_2024@localhost:3306/ngp_monitor_polygon' npx prisma migrate deploy --schema=prisma/multi-network-schema.prisma"
echo "  MONITOR_DATABASE_URL='mysql://ngp_user:ngp_password_2024@localhost:3306/ngp_monitor_ethereum' npx prisma migrate deploy --schema=prisma/multi-network-schema.prisma"


