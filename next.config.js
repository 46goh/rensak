/** @type {import('next').NextConfig} */
const nextConfig = {
  // next dev による AGENTS.md の自動生成を止める
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

module.exports = nextConfig;
