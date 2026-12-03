// Stylish "JP" initials avatar (used instead of a photo).
export default function Avatar({ size = 'large' }) {
  return (
    <div className={`avatar avatar-${size}`} role="img" aria-label="JP initials avatar">
      <span>JP</span>
    </div>
  )
}
