export interface NavigationItem {
  label: string;
  icon: string;
  to: string;
}

export interface NavigationMenu {
  subtitle: string;
  homeTo: string;
  items: NavigationItem[];
}
