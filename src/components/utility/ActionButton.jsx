import { useMutation } from "@tanstack/react-query";
//import { useState } from "react";
import { Bounce, toast } from "react-toastify";
import { api } from "../../api/ApiConnect";
import { useModal } from "../../hooks/useModal";
import { useShowModal } from "../../hooks/useShowModal"; // Zustand hook
import { queryClient } from "../../main";
import EditTodoInput from "../input/EditTodoInput";
import ModalContent from "../modals/ModalContent";
import ModalHeader from "../modals/ModalHeader";
import Modals from "../modals/Modals";
// import { Modal } from "../../modal/Modal";
// import { ModalFooter } from "../../modal/ModalFooter";
// import { ModalHeader } from "../../modal/ModalHeader";
// import { ModelBody } from "../../modal/ModelBody";



const ActionButton = ({ 
  onClick, 
  children, 
  className = '', 
  variant = 'primary',
  disabled = false,
  type = 'button',
  actionType,
  id
}) => {
  const baseClasses = 'px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 transform focus:outline-none focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:scale-105 active:scale-95';
  
  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 focus:ring-purple-500/50 shadow-blue-500/25',
    danger: 'bg-gradient-to-r from-red-500 to-pink-600 text-white hover:from-red-600 hover:to-pink-700 focus:ring-red-500/50 shadow-red-500/25',
    success: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 focus:ring-green-500/50 shadow-green-500/25',
    ghost: 'bg-white/20 backdrop-blur-sm text-gray-700 hover:bg-white/30 focus:ring-gray-500/50 border border-white/30'
  };

  const variantClasses = variants[variant] || variants.primary;
  //const [open, setOpen] = useState(false);
  const { onOpen} = useShowModal();
  const formModal = useModal();

  const mutation = useMutation({
      mutationFn: (newTodo) => {
         return api.delete(`/todos/${id}`);
       },
       onSuccess: (res) => {
         queryClient.invalidateQueries({ queryKey: ["todos"] });
           toast(res.data.message, {
             position: "top-center",
             autoClose: 2000,
             hideProgressBar: false,
             closeOnClick: false,
             pauseOnHover: true,
             draggable: true,
             progress: undefined,
             theme: "dark",
             transition: Bounce,
           });
       },
  })

  const handleAction = ( )=> {
    if(actionType === "edit"){
      onOpen();
      // setOpen(true);
    } else if (actionType === "delete"){
      //alert(`Delete action clicked!${id}`);
      //mutation.mutate(id);
      //console.log(mutation.data);
      
        mutation.mutate();
       if (mutation.isSuccess) {
       
       } else if (mutation.isError) {
         toast(mutation.error.response.data.message, {
           position: "top-center",
           autoClose: 2000,
           hideProgressBar: false,
           closeOnClick: false,
           pauseOnHover: true,
           draggable: true,
           progress: undefined,
           theme: "dark",
           transition: Bounce,
         });
       }

    }
  }

  return (
    <>
      <div>
        {/* <span >
          Delete ✨
        </span> */}
        <button
          onClick={handleAction}
          type={type}
          // onClick={onClick}
          disabled={disabled}
          className={`${baseClasses} ${variantClasses} ${className}`}
        >
          {children}
        </button>
      </div>

      <Modals>
        <ModalHeader>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Edit Todo input
          </h3>
        </ModalHeader>
        <ModalContent>
          <EditTodoInput />
        </ModalContent>
      </Modals>

      {/* isOpen={open} onClose={() => setOpen(false)} */}
      {/* onSubmit={handleSubmit} */}
      {/* <Modal isOpen={formModal.isOpen} onClose={formModal.close} size="lg">
        <ModalHeader> User Information </ModalHeader>
        <ModelBody>
         
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus-border-transparent"
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                E-mail
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus-border-transparent"
                placeholder="Enter your email address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus-border-transparent"
                placeholder="Enter your message......"
              />
            </div>
          </form>
        </ModelBody>
        <ModalFooter>
          <button
            onClick={formModal.close}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
          >
            Submit
          </button>
        </ModalFooter>
      </Modal> */}
      {/* onClick={handleSubmit} */}
    </>
  );
};
export default ActionButton;

