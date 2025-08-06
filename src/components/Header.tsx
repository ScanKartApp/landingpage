import { Button } from "@/components/ui/button";

interface HeaderProps {
  onBookDemo: () => void;
}

const Header = ({ onBookDemo }: HeaderProps) => {
  return (
    <header className="w-full px-6 py-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <span className="text-2xl font-heading font-bold text-foreground">ScanKart</span>
        </div>
        <Button 
          onClick={onBookDemo}
          variant="outline" 
          className="border-primary text-primary hover:bg-primary hover:text-white transition-smooth"
        >
          Book Demo
        </Button>
      </div>
    </header>
  );
};

export default Header;