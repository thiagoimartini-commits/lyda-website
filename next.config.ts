import type { NextConfig } from 'next'
import { withPayload } from '@payloadcms/next/withPayload'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
