import { X } from "lucide-react"


export const ModalHeader = ({children, showCloseButton = true }) => {

  return (
    <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-white rounded-t-lg">
        <h2 className="text-xl font-semibold text-gray-100">
            {children}
        </h2>
        {showCloseButton && (
            <button
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded hover:bg-gray-100"
            aria-label="Close modal"
            >
                <X size={20} />
            </button>
        )}
    </div>
  )
}
// export default ModalHeader;