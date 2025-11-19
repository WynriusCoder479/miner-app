import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	cacheComponents: true,
	logging: {
		fetches: {
			fullUrl: true,
			hmrRefreshes: true
		},
		incomingRequests: true
	},
	reactCompiler: true,
	output: 'standalone'
}

export default nextConfig
