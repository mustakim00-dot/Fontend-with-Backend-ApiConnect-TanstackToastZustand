// import { useEffect, useState } from "react";
// import { useForm } from "@tanstack/react-form";
// import { useMutation } from "@tanstack/react-query";
// import { Bounce, toast } from "react-toastify";
// import { api } from "../../api/ApiConnect";
// import { useEditTodo } from "../../hooks/useEditTodo";
// import { useTodos } from "../../hooks/useTodos";
// import { queryClient } from "../../main";
// import AddButton from "./AddButton";

// function FieldInfo({ field }) {
//   return (
//     <>
//       {field.state.meta.isTouched && !field.state.meta.isValid && (
//         <em className="text-red-500">{field.state.meta.errors.join(", ")}</em>
//       )}
//       {field.state.meta.isValidating ? "Validating..." : null}
//     </>
//   );
// }

// const EditTodoInput = ({ darkMode }) => {
//   const [isFocused, setIsFocused] = useState(false);

//   const { editId } = useEditTodo(); // zustand
//   const todos = useTodos((state) => state.todos); // all todos
//   const todo = todos.find((t) => t.id === editId); // current editing todo

//   // ✅ React Query mutation for update
//   const mutation = useMutation({
//     mutationFn: (updatedTodo) => api.put(`/todos/${editId}`, updatedTodo),
//     onSuccess: (res) => {
//       queryClient.invalidateQueries({ queryKey: ["todos"] });
//       toast(res.data.message || "Todo updated successfully!", {
//         position: "top-center",
//         autoClose: 2000,
//         theme: "dark",
//         transition: Bounce,
//       });
//     },
//     onError: (error) => {
//       toast(error.response?.data?.message || "Failed to update todo", {
//         position: "top-center",
//         autoClose: 2000,
//         theme: "dark",
//         transition: Bounce,
//       });
//     },
//   });

//   // ✅ Initialize form
//   const form = useForm({
//     defaultValues: {
//       title: "",
//       description: "",
//     },
//     onSubmit: ({ value }) => {
//       if (!editId) return;
//       mutation.mutate(value);
//     },
//   });

//   // ✅ যখন todo লোড হয়, form এ ভ্যালু সেট করো
//   useEffect(() => {
//     if (todo) {
//       form.setFieldValue("title", todo.title);
//       form.setFieldValue("description", todo.description);
//     }
//   }, [todo]);

//   const { Field } = form;

//   return (
//     <div className="relative">
//       <div
//         className={`p-2 rounded-3xl transition-all duration-300 ${
//           darkMode
//             ? "bg-gradient-to-r from-gray-800/50 to-gray-700/50 backdrop-blur-sm"
//             : "bg-gradient-to-r from-white/80 to-gray-50/80 backdrop-blur-sm"
//         } ${isFocused ? "ring-4 ring-purple-500/30 shadow-2xl" : "shadow-lg"}`}
//       >
//         {!todo ? (
//           <p className="text-center text-gray-400 py-4">
//             ⚠️ Select a todo to edit
//           </p>
//         ) : (
//           <form
//             onSubmit={(e) => {
//               e.preventDefault();
//               form.handleSubmit();
//             }}
//             className="relative flex flex-col gap-2"
//           >
//             {/* Title field */}
//             <Field
//               name="title"
//               validators={{
//                 onChange: ({ value }) =>
//                   !value ? "A title is required" : undefined,
//               }}
//             >
//               {(field) => (
//                 <>
//                   <input
//                     type="text"
//                     placeholder="✨ Edit your title..."
//                     className={`w-full mb-5 px-6 py-4 rounded-2xl border-2 transition-all duration-300 text-lg font-medium placeholder:font-normal ${
//                       darkMode
//                         ? "border-gray-600 bg-gray-800/60 text-white placeholder-gray-400 focus:border-purple-500"
//                         : "border-gray-200 bg-white/80 text-gray-900 placeholder-gray-500 focus:border-purple-500"
//                     } focus:outline-none focus:ring-4 focus:ring-purple-500/20 backdrop-blur-sm`}
//                     value={field.state.value}
//                     onChange={(e) => field.handleChange(e.target.value)}
//                     onFocus={() => setIsFocused(true)}
//                     onBlur={field.handleBlur}
//                   />
//                   <FieldInfo field={field} />
//                 </>
//               )}
//             </Field>

//             {/* Description field */}
//             <Field
//               name="description"
//               validators={{
//                 onChange: ({ value }) =>
//                   !value ? "A description is required" : undefined,
//               }}
//             >
//               {(field) => (
//                 <>
//                   <input
//                     type="text"
//                     placeholder="✨ Edit your description..."
//                     className={`w-full px-6 py-4 rounded-2xl border-2 transition-all duration-300 text-lg font-medium placeholder:font-normal ${
//                       darkMode
//                         ? "border-gray-600 bg-gray-800/60 text-white placeholder-gray-400 focus:border-purple-500"
//                         : "border-gray-200 bg-white/80 text-gray-900 placeholder-gray-500 focus:border-purple-500"
//                     } focus:outline-none focus:ring-4 focus:ring-purple-500/20 backdrop-blur-sm`}
//                     value={field.state.value}
//                     onChange={(e) => field.handleChange(e.target.value)}
//                     onFocus={() => setIsFocused(true)}
//                     onBlur={field.handleBlur}
//                   />
//                   <FieldInfo field={field} />
//                 </>
//               )}
//             </Field>

//             {isFocused && (
//               <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 pointer-events-none animate-pulse" />
//             )}

//             <AddButton
//               className="px-[100px] py-[18px]"
//               title="✅ Update Task"
//             />
//           </form>
//         )}
//       </div>
//     </div>
//   );
// };

// export default EditTodoInput;
