/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'github.com',
            },
            {
                protocol: 'https',
                hostname: 'i.pravatar.cc',
            },
            {
                protocol: 'https',
                hostname: 'placehold.co',
            }
        ],
    },
    transpilePackages: ["@repo/ui", "@repo/supabase"],
};

export default nextConfig;
