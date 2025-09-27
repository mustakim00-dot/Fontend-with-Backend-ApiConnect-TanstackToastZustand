

import { useForm } from '@tanstack/react-form';
import { useState } from 'react';

const AddTodoInput = ({ onAddTodo, darkMode }) => {
  const [inputValue, setInputValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  // const handleSubmit = () => {
  //   if (inputValue.trim()) {
  //     onAddTodo(inputValue.trim());
  //     setInputValue('');
  //   }
  // };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };


  function FieldInfo({ field }) {
    return (
      <>
        {field.state.meta.isTouched && !field.state.meta.isValid ? (
          <em className='text-red-500'>{field.state.meta.errors.join(", ")}</em>
        ) : null}
        {field.state.meta.isValidating ? "Validating..." : null}
      </>
    );
  }

   const form = useForm({
     defaultValues: {
       title: "",
       description: "",
     },
     onSubmit: async ({ value }) => {
       // Do something with form data
       console.log(value);
     },
   });


  return (
    <div className="relative">
      <div
        className={`flex gap-4 p-2 rounded-3xl transition-all duration-300 ${
          darkMode
            ? "bg-gradient-to-r from-gray-800/50 to-gray-700/50 backdrop-blur-sm"
            : "bg-gradient-to-r from-white/80 to-gray-50/80 backdrop-blur-sm"
        } ${isFocused ? "ring-4 ring-purple-500/30 shadow-2xl" : "shadow-lg"}`}
      >
        {/* From Field */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          className="relative flex-1"
        >


          <>
            {/* A type-safe field component*/}
            <form.Field
              name="title"
              validators={{
                onChange: ({ value }) =>
                  !value ? "A title is required" : undefined,
              }}
              children={(field) => {
                // Avoid hasty abstractions. Render props are great!
                return (
                  <>
                    {/* <label htmlFor={field.name}>First Name:</label> */}
                    {/* <input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    /> */}

                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      placeholder="✨ What needs to be done today ? Title... "
                      className={`w-full px-6 py-4 rounded-2xl border-2 transition-all duration-300 text-lg font-medium placeholder:font-normal ${
                        darkMode
                          ? "border-gray-600 bg-gray-800/60 text-white placeholder-gray-400 focus:border-purple-500 focus:bg-gray-800/80"
                          : "border-gray-200 bg-white/80 text-gray-900 placeholder-gray-500 focus:border-purple-500 focus:bg-white/90"
                      } focus:outline-none focus:ring-4 focus:ring-purple-500/20 backdrop-blur-sm`}
                    />

                    <FieldInfo field={field} />
                  </>
                );
              }}
            />
          </>

          <>
            {/* A type-safe field component*/}
            <form.Field
              name="description"
              validators={{
                onChange: ({ value }) =>
                  !value ? "A description is required" : undefined,
              }}
              children={(field) => {
                // Avoid hasty abstractions. Render props are great!
                return (
                  <>
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      placeholder="✨ What needs to be done today? Description... "
                      className={`w-full px-6 py-4 rounded-2xl border-2 transition-all duration-300 text-lg font-medium placeholder:font-normal ${
                        darkMode
                          ? "border-gray-600 bg-gray-800/60 text-white placeholder-gray-400 focus:border-purple-500 focus:bg-gray-800/80"
                          : "border-gray-200 bg-white/80 text-gray-900 placeholder-gray-500 focus:border-purple-500 focus:bg-white/90"
                      } focus:outline-none focus:ring-4 focus:ring-purple-500/20 backdrop-blur-sm`}
                    />

                    <FieldInfo field={field} />
                  </>
                );
              }}
            />
          </>

         

          {isFocused && (
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 pointer-events-none animate-pulse" />
          )}
        </form>
        {/* <AddButton onClick={handleSubmit} disabled={!inputValue.trim()} /> */}
      </div>
    </div>
  );
};

export default AddTodoInput;