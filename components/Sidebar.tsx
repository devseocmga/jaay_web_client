// "use client"
// import { useRouter, usePathname } from "next/navigation"
// import { useState, useEffect } from "react"
// import Link from "next/link"
// import {
//   LayoutDashboard,
//   Users,
//   ShoppingCart,
//   Package,
//   FolderTree,
//   Layers3,
//   UserCog,
//   LogOut,
//   ShieldCheck,
//   Archive,
//   Tag,
//   ChevronRight,
//   MapPin,
//   FileText,
//   Receipt,
// } from "lucide-react"
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarGroup,
//   SidebarGroupContent,
//   SidebarHeader,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   SidebarMenuSub,
//   SidebarMenuSubButton,
//   SidebarMenuSubItem,
// } from "@/components/ui/sidebar"
// import { Separator } from "@/components/ui/separator"
// import { cn } from "@/lib/utils"
// import { logout } from "@/lib/auth"
// import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
// import { useUserRole } from "@/hooks/use-user-role"

// export default function DashboardSidebar() {
//   const router = useRouter()
//   const pathname = usePathname()
//   const { userRole, isLoading } = useUserRole()
//   const [mounted, setMounted] = useState(false)

//   useEffect(() => {
//     setMounted(true)
//   }, [])

//   const handleLogout = async () => {
//     await logout()
//     router.push("/")
//     router.refresh()
//   }

//   const mainNavigation = [
//     {
//       name: "Tableau de bord",
//       href: "/dashboard",
//       icon: LayoutDashboard,
//       roles: ["ROOT", "ADMIN", "COMMERCIAL"],
//     },
//     {
//       name: "Équipe",
//       href: "/teams",
//       icon: UserCog,
//       roles: ["ROOT", "ADMIN"],
//     },
//     {
//       name: "Commandes",
//       href: "/orders",
//       icon: ShoppingCart,
//       roles: ["ROOT", "ADMIN", "COMMERCIAL"],
//     },
//     {
//       name: "Clients",
//       href: "/clients",
//       icon: Users,
//       roles: ["ROOT", "ADMIN", "COMMERCIAL"],
//     },
//     {
//       name: "Promos",
//       href: "/promos",
//       icon: Tag,
//       roles: ["ROOT", "ADMIN"],
//     },
//   ]

//   const bottomNavigation = [
//     {
//       name: "Tarification",
//       href: "/pricing",
//       icon: Receipt,
//       roles: ["ROOT", "ADMIN"],
//     },
//     {
//       name: "Localisations",
//       href: "/locations",
//       icon: MapPin,
//       roles: ["ROOT", "ADMIN"],
//     },
//     {
//       name: "Logs d'activités",
//       href: "/activity-logs",
//       icon: FileText,
//       roles: ["ROOT", "ADMIN"],
//     },
//   ]

//   const catalogNavigation = [
//     {
//       name: "Produits",
//       href: "/products",
//       icon: Package ,
//       roles: ["ROOT", "ADMIN"],
//     },
//     {
//       name: "Catégories",
//       href: "/categories",
//       icon: FolderTree,
//       roles: ["ROOT", "ADMIN"],
//     },
//     {
//       name: "Sous-catégories",
//       href: "/sub-categories",
//       icon: Layers3,
//       roles: ["ROOT", "ADMIN"],
//     },
//   ]

//   // Utiliser une valeur par défaut pour éviter les erreurs d'hydratation
//   // Le serveur et le client doivent rendre la même structure initialement
//   // Ne pas filtrer jusqu'à ce que le composant soit monté pour garantir la cohérence
//   const shouldRender = mounted && !isLoading
  
//   const filteredMainNavigation = shouldRender 
//     ? mainNavigation.filter((item) => item.roles.includes(userRole))
//     : []
//   const filteredCatalogNavigation = shouldRender
//     ? catalogNavigation.filter((item) => item.roles.includes(userRole))
//     : []
//   const filteredBottomNavigation = shouldRender
//     ? bottomNavigation.filter((item) => item.roles.includes(userRole))
//     : []
//   const isCatalogActive = shouldRender && filteredCatalogNavigation.some((item) => pathname.startsWith(item.href))

//   return (
//     <Sidebar 
//       collapsible="icon"
//       className="[&_[data-slot='sidebar-inner']]:!bg-gradient-to-b [&_[data-slot='sidebar-inner']]:from-primary [&_[data-slot='sidebar-inner']]:to-primary/95 dark:[&_[data-slot='sidebar-inner']]:from-sidebar dark:[&_[data-slot='sidebar-inner']]:to-sidebar/95"
//     >
//       {/* Header avec logo et rôle */}
//       <SidebarHeader>
//         <SidebarMenu>
//           <SidebarMenuItem>
//             <SidebarMenuButton size="lg" className="hover:bg-white/10 dark:hover:bg-white/5">
//               <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/20 dark:bg-white/10 backdrop-blur-sm">
//                 <ShieldCheck className="w-6 h-6 text-white" />
//               </div>
//               <div className="flex flex-col gap-0.5 leading-none">
//                 <span className="font-bold text-white">Admin Panel</span>
//                 {mounted && (
//                   <span className="text-xs text-white/80 dark:text-white/70">{userRole}</span>
//                 )}
//               </div>
//             </SidebarMenuButton>
//           </SidebarMenuItem>
//         </SidebarMenu>
//       </SidebarHeader>

//       <Separator className="bg-white/20 dark:bg-white/10" />

//       {/* Navigation principale */}
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarGroupContent>
//             <SidebarMenu>
//               {filteredMainNavigation.map((item) => {
//                 const isActive = pathname === item.href
//                 const Icon = item.icon
//                 return (
//                   <SidebarMenuItem key={item.name}>
//                     <SidebarMenuButton
//                       asChild
//                       isActive={isActive}
//                       tooltip={item.name}
//                       className={cn(
//                         "text-white hover:bg-white/10 dark:hover:bg-white/5 transition-all",
//                         isActive && "!bg-white/20 dark:!bg-white/15 data-[active=true]:!text-white shadow-sm"
//                       )}
//                     >
//                       <Link href={item.href}>
//                         <Icon className="text-white" />
//                         <span className="text-white">{item.name}</span>
//                       </Link>
//                     </SidebarMenuButton>
//                   </SidebarMenuItem>
//                 )
//               })}
//               {filteredCatalogNavigation.length > 0 && (
//                 <SidebarMenuItem>
//                   <Collapsible defaultOpen={shouldRender ? isCatalogActive : false} className="group/collapsible">
//                     <CollapsibleTrigger asChild>
//                       <SidebarMenuButton
//                         isActive={isCatalogActive}
//                         tooltip="Catalogue"
//                         className={cn(
//                           "text-white hover:bg-white/10 dark:hover:bg-white/5 transition-all",
//                           isCatalogActive && "!bg-white/20 dark:!bg-white/15 data-[active=true]:!text-white shadow-sm"
//                         )}
//                       >
//                         <Archive className="!text-white" />
//                         <span className="text-white">Catalogue</span>
//                         <ChevronRight className="ml-auto !text-white transition-transform group-data-[state=open]/collapsible:rotate-90" />
//                       </SidebarMenuButton>
//                     </CollapsibleTrigger>
//                     <CollapsibleContent>
//                       <SidebarMenuSub>
//                         {filteredCatalogNavigation.map((item) => {
//                           const isActive = pathname.startsWith(item.href)
//                           const Icon = item.icon
//                           return (
//                             <SidebarMenuSubItem key={item.name}>
//                               <SidebarMenuSubButton
//                                 asChild
//                                 isActive={isActive}
//                                 className={cn(
//                                   "text-white hover:bg-white/10 dark:hover:bg-white/5 transition-all",
//                                   isActive && "!bg-white/20 dark:!bg-white/15 data-[active=true]:!text-white shadow-sm"
//                                 )}
//                               >
//                                 <Link href={item.href}>
//                                   <Icon className="!text-white" />
//                                   <span className="text-white">{item.name}</span>
//                                 </Link>
//                               </SidebarMenuSubButton>
//                             </SidebarMenuSubItem>
//                           )
//                         })}
//                       </SidebarMenuSub>
//                     </CollapsibleContent>
//                   </Collapsible>
//                 </SidebarMenuItem>
//               )}
//               {filteredBottomNavigation.length > 0 && (
//                 <>
//                   <Separator className="bg-white/20 dark:bg-white/10 my-2" />
//                   {filteredBottomNavigation.map((item) => {
//                 const isActive = pathname === item.href
//                 const Icon = item.icon
//                 return (
//                   <SidebarMenuItem key={item.name}>
//                     <SidebarMenuButton
//                       asChild
//                       isActive={isActive}
//                       tooltip={item.name}
//                       className={cn(
//                         "text-white hover:bg-white/10 dark:hover:bg-white/5 transition-all",
//                         isActive && "!bg-white/20 dark:!bg-white/15 data-[active=true]:!text-white shadow-sm"
//                       )}
//                     >
//                       <Link href={item.href}>
//                         <Icon className="text-white" />
//                         <span className="text-white">{item.name}</span>
//                       </Link>
//                     </SidebarMenuButton>
//                   </SidebarMenuItem>
//                   )
//                 })}
//                 </>
//               )}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//       </SidebarContent>

//       {/* Footer avec déconnexion */}
//       <SidebarFooter>
//         <Separator className="bg-white/20 dark:bg-white/10 mb-2" />
//         <SidebarMenu>
//           <SidebarMenuItem>
//             <SidebarMenuButton 
//               onClick={handleLogout} 
//               tooltip="Déconnexion"
//               className="text-white hover:bg-red-500/20 dark:hover:bg-gray-400/10 hover:text-white transition-all cursor-pointer"
//             >
//               <LogOut className="text-white "/>
//               <span className="text-white ">Déconnexion</span>
//             </SidebarMenuButton>
//           </SidebarMenuItem>
//         </SidebarMenu>
//       </SidebarFooter>
//     </Sidebar>
//   )
// }

