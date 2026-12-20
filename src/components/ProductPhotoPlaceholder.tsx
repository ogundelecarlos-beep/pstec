import { Icon } from './Icon';

/** Estado explícito, sem imagem de outra peça ou requisição inexistente. */
export function ProductPhotoPlaceholder({ label = 'Imagem indisponível' }: { label?: string }) {
  return (
    <div className="product-photo-placeholder">
      <Icon name="image" />
      <span>{label}</span>
    </div>
  );
}
