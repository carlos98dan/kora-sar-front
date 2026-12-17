export interface NavigationItem {
  label: string;
  icon: string;
  to: string;
}

export interface NavigationMenu {
  subtitle: string;
  items: NavigationItem[];
}
