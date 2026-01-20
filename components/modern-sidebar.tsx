// 'use client'

// import { useState } from 'react'
// import Link from 'next/link'
// import { Button } from './ui/button'
// import { Badge } from './ui/badge'
// import { Separator } from './ui/separator'
// import { 
//   ChevronDown, 
//   ChevronRight,
//   Smartphone,
//   Laptop,
//   Headphones,
//   Camera,
//   Watch,
//   Gamepad2,
//   Shirt,
//   Home,
//   Car,
//   Heart,
//   Sparkles,
//   Zap,
//   Gift
// } from 'lucide-react'

// interface Category {
//   id: string
//   name: string
//   icon: React.ReactNode
//   count: number
//   subcategories?: { id: string; name: string; count: number }[]
// }

// const categories: Category[] = [
//   {
//     id: 'smartphones',
//     name: 'Smartphones',
//     icon: <Smartphone className="h-4 w-4" />,
//     count: 89,
//     subcategories: [
//       { id: 'iphone', name: 'iPhone', count: 23 },
//       { id: 'samsung', name: 'Samsung', count: 34 },
//       { id: 'xiaomi', name: 'Xiaomi', count: 18 },
//       { id: 'huawei', name: 'Huawei', count: 14 }
//     ]
//   },
//   {
//     id: 'laptops',
//     name: 'Ordinateurs',
//     icon: <Laptop className="h-4 w-4" />,
//     count: 45,
//     subcategories: [
//       { id: 'macbook', name: 'MacBook', count: 12 },
//       { id: 'dell', name: 'Dell', count: 15 },
//       { id: 'hp', name: 'HP', count: 10 },
//       { id: 'lenovo', name: 'Lenovo', count: 8 }
//     ]
//   },
//   {
//     id: 'audio',
//     name: 'Audio & Casques',
//     icon: <Headphones className="h-4 w-4" />,
//     count: 67,
//     subcategories: [
//       { id: 'headphones', name: 'Casques', count: 25 },
//       { id: 'earbuds', name: 'Écouteurs', count: 30 },
//       { id: 'speakers', name: 'Haut-parleurs', count: 12 }
//     ]
//   },
//   {
//     id: 'cameras',
//     name: 'Photo & Vidéo',
//     icon: <Camera className="h-4 w-4" />,
//     count: 34,
//     subcategories: [
//       { id: 'dslr', name: 'Appareils photo', count: 15 },
//       { id: 'action-cam', name: 'Caméras d\'action', count: 8 },
//       { id: 'accessories', name: 'Accessoires', count: 11 }
//     ]
//   },
//   {
//     id: 'watches',
//     name: 'Montres',
//     icon: <Watch className="h-4 w-4" />,
//     count: 23,
//     subcategories: [
//       { id: 'smartwatch', name: 'Montres connectées', count: 15 },
//       { id: 'classic', name: 'Montres classiques', count: 8 }
//     ]
//   },
//   {
//     id: 'gaming',
//     name: 'Gaming',
//     icon: <Gamepad2 className="h-4 w-4" />,
//     count: 56,
//     subcategories: [
//       { id: 'consoles', name: 'Consoles', count: 12 },
//       { id: 'games', name: 'Jeux', count: 28 },
//       { id: 'accessories', name: 'Accessoires', count: 16 }
//     ]
//   },
//   {
//     id: 'fashion',
//     name: 'Mode',
//     icon: <Shirt className="h-4 w-4" />,
//     count: 78,
//     subcategories: [
//       { id: 'men', name: 'Homme', count: 35 },
//       { id: 'women', name: 'Femme', count: 43 }
//     ]
//   },
//   {
//     id: 'home',
//     name: 'Maison',
//     icon: <Home className="h-4 w-4" />,
//     count: 92,
//     subcategories: [
//       { id: 'furniture', name: 'Mobilier', count: 45 },
//       { id: 'decoration', name: 'Décoration', count: 30 },
//       { id: 'appliances', name: 'Électroménager', count: 17 }
//     ]
//   },
//   {
//     id: 'automotive',
//     name: 'Automobile',
//     icon: <Car className="h-4 w-4" />,
//     count: 41
//   }
// ]

// export function ModernSidebar() {
//   const [expandedCategories, setExpandedCategories] = useState<string[]>(['smartphones'])

//   const toggleCategory = (categoryId: string) => {
//     setExpandedCategories(prev => 
//       prev.includes(categoryId) 
//         ? prev.filter(id => id !== categoryId)
//         : [...prev, categoryId]
//     )
//   }

//   return (
//     <div className="p-6 space-y-6">
//       {/* Special sections */}
//       <div className="space-y-3">
//         <Link href="/promotions" className="flex items-center gap-3 p-3 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 transition-colors">
//           <Zap className="h-4 w-4" />
//           <span className="font-medium">Promotions</span>
//           <Badge variant="destructive" className="ml-auto">Hot</Badge>
//         </Link>

//         <Link href="/nouveautes" className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors">
//           <Sparkles className="h-4 w-4" />
//           <span className="font-medium">Nouveautés</span>
//           <Badge variant="secondary" className="ml-auto">New</Badge>
//         </Link>

//         <Link href="/favoris" className="flex items-center gap-3 p-3 rounded-lg bg-pink-50 text-pink-700 hover:bg-pink-100 transition-colors">
//           <Heart className="h-4 w-4" />
//           <span className="font-medium">Mes favoris</span>
//         </Link>

//         <Link href="/cadeaux" className="flex items-center gap-3 p-3 rounded-lg bg-green-50 text-green-700 hover:bg-green-100 transition-colors">
//           <Gift className="h-4 w-4" />
//           <span className="font-medium">Idées cadeaux</span>
//         </Link>
//       </div>

//       <Separator />

//       {/* Categories */}
//       <div>
//         <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">
//           Catégories
//         </h3>
        
//         <div className="space-y-1">
//           {categories.map((category) => (
//             <div key={category.id}>
//               <Button
//                 variant="ghost"
//                 className="w-full justify-start p-3 h-auto hover:bg-gray-50"
//                 onClick={() => category.subcategories && toggleCategory(category.id)}
//               >
//                 <div className="flex items-center gap-3 flex-1">
//                   <div className="text-gray-500">
//                     {category.icon}
//                   </div>
//                   <span className="text-sm font-medium text-gray-700">
//                     {category.name}
//                   </span>
//                   <Badge variant="secondary" className="ml-auto text-xs">
//                     {category.count}
//                   </Badge>
//                   {category.subcategories && (
//                     <div className="ml-2">
//                       {expandedCategories.includes(category.id) ? (
//                         <ChevronDown className="h-3 w-3 text-gray-400" />
//                       ) : (
//                         <ChevronRight className="h-3 w-3 text-gray-400" />
//                       )}
//                     </div>
//                   )}
//                 </div>
//               </Button>

//               {/* Subcategories */}
//               {category.subcategories && expandedCategories.includes(category.id) && (
//                 <div className="ml-6 mt-1 space-y-1">
//                   {category.subcategories.map((subcategory) => (
//                     <Link
//                       key={subcategory.id}
//                       href={`/categories/${category.id}/${subcategory.id}`}
//                       className="flex items-center justify-between p-2 rounded-md text-sm text-gray-600 hover:text-primary hover:bg-gray-50 transition-colors"
//                     >
//                       <span>{subcategory.name}</span>
//                       <Badge variant="outline" className="text-xs">
//                         {subcategory.count}
//                       </Badge>
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       <Separator />

//       {/* Price ranges */}
//       <div>
//         <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">
//           Prix
//         </h3>
//         <div className="space-y-2">
//           {[
//             { label: 'Moins de 50 000 FCFA', count: 45 },
//             { label: '50 000 - 100 000 FCFA', count: 67 },
//             { label: '100 000 - 200 000 FCFA', count: 34 },
//             { label: '200 000 - 500 000 FCFA', count: 23 },
//             { label: 'Plus de 500 000 FCFA', count: 12 }
//           ].map((range, index) => (
//             <label key={index} className="flex items-center gap-3 cursor-pointer p-2 rounded-md hover:bg-gray-50">
//               <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
//               <span className="text-sm text-gray-600 flex-1">{range.label}</span>
//               <Badge variant="outline" className="text-xs">{range.count}</Badge>
//             </label>
//           ))}
//         </div>
//       </div>

//       <Separator />

//       {/* Brands */}
//       <div>
//         <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">
//           Marques populaires
//         </h3>
//         <div className="space-y-2">
//           {[
//             { name: 'Apple', count: 34 },
//             { name: 'Samsung', count: 45 },
//             { name: 'Xiaomi', count: 23 },
//             { name: 'Sony', count: 18 },
//             { name: 'Nike', count: 29 }
//           ].map((brand) => (
//             <label key={brand.name} className="flex items-center gap-3 cursor-pointer p-2 rounded-md hover:bg-gray-50">
//               <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
//               <span className="text-sm text-gray-600 flex-1">{brand.name}</span>
//               <Badge variant="outline" className="text-xs">{brand.count}</Badge>
//             </label>
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }