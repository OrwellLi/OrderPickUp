import { useState } from "react";
import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger } from "@/components/ui/sidebar";
import { Store, Coffee, Settings, BarChart3 } from "lucide-react";
import ShopsManagement from "@/components/admin/ShopsManagement";
import MenuManagement from "@/components/admin/MenuManagement";

type AdminView = "shops" | "menu" | "stats" | "settings";

export default function Admin() {
  const [currentView, setCurrentView] = useState<AdminView>("shops");

  const menuItems = [
    { key: "shops" as AdminView, label: "Мои кофейни", icon: Store },
    { key: "menu" as AdminView, label: "Меню", icon: Coffee },
    { key: "stats" as AdminView, label: "Статистика", icon: BarChart3 },
    { key: "settings" as AdminView, label: "Настройки", icon: Settings },
  ];

  const style = {
    "--sidebar-width": "16rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <Sidebar>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Панель владельца</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.key}>
                      <SidebarMenuButton
                        onClick={() => setCurrentView(item.key)}
                        isActive={currentView === item.key}
                        data-testid={`nav-${item.key}`}
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className="flex flex-col flex-1">
          <header className="flex items-center gap-2 p-4 border-b">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <h1 className="text-xl font-bold">Coffee Pickup - Админ панель</h1>
          </header>

          <main className="flex-1 overflow-auto p-6">
            {currentView === "shops" && <ShopsManagement />}
            {currentView === "menu" && <MenuManagement />}
            {currentView === "stats" && (
              <div className="text-center py-12 text-muted-foreground">
                Статистика в разработке
              </div>
            )}
            {currentView === "settings" && (
              <div className="text-center py-12 text-muted-foreground">
                Настройки в разработке
              </div>
            )}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
