import './ProductSkeleton.css'

const ProductSkeleton = () => {
  return (
    <div className='product-skeleton'>
        <div className='skeleton-image' ></div>
        <div className="skeleton-text short" ></div>
        <div className="skeleton-text long" ></div>
    </div>
  )
}

export default ProductSkeleton