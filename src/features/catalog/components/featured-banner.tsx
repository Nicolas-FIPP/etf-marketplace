import { Link } from '@tanstack/react-router'

export function FeaturedBanner() {
  return (
    <Link
      to="/nfts/$id"
      params={{ id: 'nft-2' }}
      className="zoom-image block bg-secondary/40 pt-6"
    >
      <h2 className="px-5 text-2xl font-bold text-highlight">NFT EM DESTAQUE</h2>
      <p className="mt-2 mb-4 text-center text-xl font-bold">OFERTA LIMITADA</p>
      <img
        src="/nfts/sage-nomad-400.webp"
        alt="Sage Nomad #009"
        loading="lazy"
        className="h-[368px] w-full rounded-art object-cover"
      />
    </Link>
  )
}
