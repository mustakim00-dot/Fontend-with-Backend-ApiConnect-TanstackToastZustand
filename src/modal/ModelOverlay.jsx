const ModelOverlay = ({ onClick }) => {
  return (
    <div 
    className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity animate-fadeIn"
    onClick={onClick}
    aria-hidden="true"
    />
  )
}
export default ModelOverlay;