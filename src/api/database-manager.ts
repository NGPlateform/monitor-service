import { PrismaClient } from '../generated/multi-network-prisma/index.js';
import pino from 'pino';

const logger = pino({
  transport: {
    target: 'pino-pretty',
  },
});

// 网络名称到数据库URL的映射
const NETWORK_DB_MAP: Record<string, string> = {
  'bsc': process.env.MONITOR_DATABASE_URL_BSC || '',
  'polygon': process.env.MONITOR_DATABASE_URL_POLYGON || '',
  'ethereum': process.env.MONITOR_DATABASE_URL_ETHEREUM || '',
  'bsc-testnet': process.env.MONITOR_DATABASE_URL_BSC_TESTNET || '',
};

// Chain ID到网络名称的映射
const CHAIN_ID_TO_NETWORK: Record<number, string> = {
  56: 'bsc',
  137: 'polygon',
  1: 'ethereum',
  97: 'bsc-testnet',
};

// Prisma客户端缓存
const prismaClients: Map<string, PrismaClient> = new Map();

/**
 * 根据网络名称获取对应的Prisma客户端
 */
export function getPrismaClient(network?: string): PrismaClient {
  // 如果没有指定网络，使用默认数据库（向后兼容）
  if (!network) {
    const defaultUrl = process.env.MONITOR_DATABASE_URL;
    if (!defaultUrl) {
      throw new Error('MONITOR_DATABASE_URL is not set and no network specified');
    }
    if (!prismaClients.has('default')) {
      prismaClients.set('default', new PrismaClient({
        datasources: {
          db: {
            url: defaultUrl,
          },
        },
      }));
    }
    return prismaClients.get('default')!;
  }

  // 获取网络对应的数据库URL
  const dbUrl = NETWORK_DB_MAP[network.toLowerCase()];
  if (!dbUrl) {
    throw new Error(`Unknown network: ${network}. Available networks: ${Object.keys(NETWORK_DB_MAP).join(', ')}`);
  }

  // 如果已经创建过该网络的客户端，直接返回
  if (prismaClients.has(network)) {
    return prismaClients.get(network)!;
  }

  // 创建新的Prisma客户端
  const prisma = new PrismaClient({
    datasources: {
      db: {
        url: dbUrl,
      },
    },
  });

  prismaClients.set(network, prisma);
  logger.info({ network, dbUrl: dbUrl.replace(/:[^:@]+@/, ':****@') }, 'Created Prisma client for network');

  return prisma;
}

/**
 * 根据Chain ID获取对应的Prisma客户端
 */
export function getPrismaClientByChainId(chainId: number | string): PrismaClient {
  const chainIdNum = typeof chainId === 'string' ? parseInt(chainId, 10) : chainId;
  const network = CHAIN_ID_TO_NETWORK[chainIdNum];
  
  if (!network) {
    throw new Error(`Unknown chain ID: ${chainIdNum}. Available chain IDs: ${Object.keys(CHAIN_ID_TO_NETWORK).join(', ')}`);
  }

  return getPrismaClient(network);
}

/**
 * 获取所有可用的网络列表
 */
export function getAvailableNetworks(): string[] {
  return Object.keys(NETWORK_DB_MAP).filter(network => NETWORK_DB_MAP[network]);
}

/**
 * 关闭所有Prisma客户端连接
 */
export async function disconnectAll(): Promise<void> {
  await Promise.all(
    Array.from(prismaClients.values()).map(client => client.$disconnect())
  );
  prismaClients.clear();
}


