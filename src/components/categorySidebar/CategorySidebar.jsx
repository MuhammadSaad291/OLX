// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { categoryData } from "../../constant/constant";

// export default function CategorySidebar() {
//   const [openCategory, setOpenCategory] = useState(null);
//   const navigate = useNavigate();

//   return (
//     <div className="w-64 border-r pr-4">
//       <h3 className="font-semibold mb-3">Categories</h3>

//       {categoryData.map((cat) => (
//         <div key={cat.id} className="mb-3">
          
//           {/* MAIN CATEGORY */}
//           <p
//             className="cursor-pointer font-medium hover:text-blue-600"
//             onClick={() =>
//               setOpenCategory(openCategory === cat.id ? null : cat.id)
//             }
//           >
//             {cat.name}
//           </p>

//           {/* SUB CATEGORIES */}
//           {openCategory === cat.id && (
//             <div className="ml-4 mt-2 space-y-1">
//               {cat.subCategories.map((sub, index) => (
//                 <p
//                   key={index}
//                   onClick={() =>
//                     navigate(`/category/${cat.slug}/${sub.slug}`)
//                   }
//                   className="text-sm cursor-pointer text-gray-600 hover:text-blue-600"
//                 >
//                   {sub.name}
//                 </p>
//               ))}
//             </div>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

import { useState } from "react";
import { categoryData } from "../../constant/constant";

export default function CategorySidebar({ onSelect }) {
  const [openCategory, setOpenCategory] = useState(null);

  return (
    <div className="w-64 border-r pr-4">
      <h3 className="font-semibold mb-3">Categories</h3>

      {categoryData.map((cat) => (
        <div key={cat.id} className="mb-3">
          
          {/* MAIN CATEGORY */}
          <p
            className="cursor-pointer font-medium hover:text-blue-600"
            onClick={() => {
              setOpenCategory(openCategory === cat.id ? null : cat.id);
              onSelect(cat.slug, null);
            }}
          >
            {cat.name}
          </p>

          {/* SUB CATEGORIES */}
          {openCategory === cat.id && (
            <div className="ml-4 mt-2 space-y-1">
              {cat.subCategories.map((sub, index) => (
                <p
                  key={index}
                  onClick={() => onSelect(cat.slug, sub.slug)}
                  className="text-sm cursor-pointer text-gray-600 hover:text-blue-600"
                >
                  {sub.name}
                </p>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
