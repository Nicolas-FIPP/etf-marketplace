import { linkOptions } from '@tanstack/react-router'
import type { Collection } from '@/contracts/nft'
import { collectionLabels } from '@/features/catalog/labels'

function collectionLink(collection: Collection) {
  const collections: Collection[] = [collection]

  return {
    label: collectionLabels[collection],
    link: linkOptions({
      to: '/',
      search: { collections },
      hash: 'catalogo',
    }),
  }
}

export const linkColumns = {
  'Meu perfil': [
    { label: 'Meu perfil', link: linkOptions({ to: '/perfil' }) },
    { label: 'Minha coleção' },
    { label: 'Atividade' },
    { label: 'Estúdio do criador' },
    { label: 'Lista de interesse', link: linkOptions({ to: '/favoritos' }) },
  ],
  'Central de ajuda': [
    { label: 'Central de ajuda' },
    { label: 'Como comprar NFTs' },
    { label: 'Carteira e segurança', link: linkOptions({ to: '/carteiras' }) },
    { label: 'Política do mercado' },
    { label: 'Denunciar item' },
  ],
  Coleções: (['digital-art', 'photography', 'music', '3d-art', 'utility'] as const).map(
    collectionLink,
  ),
}
