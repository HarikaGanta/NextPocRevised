// "use client";

// import React, { useState, useEffect, useRef } from "react";


// interface FilterProps {
//     filters: FilterConfig[];
//     queryOptions: TableQueryOptions;
//     setQueryOptions: React.Dispatch<React.SetStateAction<TableQueryOptions>>;
// }
// export type FilterConfig = {
//     key: string
//     label: string
//     options: { label: string; value: string }[]
//     multi?: boolean
// }

// const Filter: React.FC<FilterProps> = ({ filters, queryOptions, setQueryOptions }) => {
//     const [isOpen, setIsOpen] = useState(false);
//     const [menuOpen, setMenuOpen] = useState<boolean[]>(new Array(filters?.length || 0).fill(false));
//     const [localSelections, setLocalSelections] = useState<Record<string, string[]>>({});
//     const panelRef = useRef<HTMLDivElement>(null);

//     useEffect(() => {
//         const initialSelections: Record<string, string[]> = {};
//         filters.forEach((f) => {
//             initialSelections[f.key] = queryOptions.Filters?.[f.key] || [];
//         });
//         setLocalSelections(initialSelections);
//     }, [filters, queryOptions.Filters]);

//     useEffect(() => {
//         const handleClickOutside = (event: MouseEvent) => {
//             if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
//                 setIsOpen(false);
//             }
//         };
//         if (isOpen) {
//             document.addEventListener("mousedown", handleClickOutside);
//         } else {
//             document.removeEventListener("mousedown", handleClickOutside);
//         }
//         return () => document.removeEventListener("mousedown", handleClickOutside);
//     }, [isOpen]);

//     const handleMenuClick = (idx: number) => {
//         setMenuOpen((prev) => prev.map((open, i) => (i === idx ? !open : open)));
//     };

//     const handleOptionToggle = (filterKey: string, value: string) => {
//         const prev = localSelections[filterKey] || [];
//         const updated = prev.includes(value)
//             ? prev.filter((v) => v !== value)
//             : [...prev, value];
//         setLocalSelections({ ...localSelections, [filterKey]: updated });
//     };

//     const handleApply = () => {
//         setQueryOptions({
//             ...queryOptions,
//             Filters: localSelections,
//             Page: 1,
//         });
//         setIsOpen(false);
//     };

//     const handleReset = () => {
//         const resetSelections: Record<string, string[]> = {};
//         filters.forEach((f) => (resetSelections[f.key] = []));
//         setLocalSelections(resetSelections);

//         setQueryOptions({
//             ...queryOptions,
//             Filters: resetSelections,
//             Page: 1,
//         });
//     };

//     return (
//         <div className="relative">
//             <button
//                 onClick={() => setIsOpen(true)}
//                 className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//             >
//                 Filters
//             </button>

//             {isOpen && (
//                 <div className="fixed inset-0 bg-black/40 z-40 flex justify-center items-start pt-20">
//                     <div
//                         ref={panelRef}
//                         className="bg-white rounded shadow-lg w-80 relative z-50"
//                     >
//                         {/* <button
//               onClick={() => setIsOpen(false)}
//               className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-lg font-bold"
//             >
//               ×
//             </button> */}
//                         <div className="w-full flex justify-center">
//                             <input
//                                 type="text"
//                                 placeholder="Filter by keyword"
//                                 className="w-[85%] outline-none border-1 rounded-lg p-2 my-6 text-sm"
//                             />
//                         </div>

//                         {filters.map((filter, idx) => (
//                             <div key={filter.key} className="mb-6 px-6">
//                                 <div
//                                     className="flex justify-between cursor-pointer font-semibold"
//                                     onClick={() => handleMenuClick(idx)}
//                                 >
//                                     {filter.label}
//                                     <span>
//                                         {menuOpen[idx] ? (
//                                             <i className="fa-solid fa-angle-up text-black"></i>
//                                         ) : (
//                                             <i className="fa-solid fa-angle-down text-black"></i>
//                                         )}
//                                     </span>
//                                 </div>

//                                 {menuOpen[idx] && (
//                                     <div className="mt-2 flex flex-col gap-1">
//                                         {filter.options.map((option) => (
//                                             <label
//                                                 key={option.value}
//                                                 className="flex items-center gap-4 text-sm cursor-pointer hover:text-blue-600"
//                                             >
//                                                 <input
//                                                     type="checkbox"
//                                                     checked={localSelections[filter.key]?.includes(option.value) || false}
//                                                     onChange={() => handleOptionToggle(filter.key, option.value)}
//                                                 />
//                                                 {option.label}
//                                             </label>
//                                         ))}
//                                     </div>
//                                 )}
//                             </div>
//                         ))}

//                         <div className="flex mt-8">
//                             <div className="w-full h-[1px] bg-black"></div>
//                         </div>
//                         <div className="flex gap-2 p-4 justify-end items-center">
//                             <button
//                                 onClick={handleReset}
//                                 className="px-4 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 flex items-center justify-center"
//                             >
//                                 Reset
//                             </button>
//                             <button
//                                 onClick={handleApply}
//                                 className="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center justify-center"
//                             >
//                                 Apply
//                             </button>
//                         </div>

//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Filter;
