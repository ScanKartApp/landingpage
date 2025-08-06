import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import logo from '../assets/logo.png';
interface HeaderProps {
  onBookDemo: () => void;
}

const Header = ({ onBookDemo }: HeaderProps) => {
  const [showVideo, setShowVideo] = useState(false);
  return (
    <header className="w-full px-6 py-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <img src={logo} alt="CIRA Logo" className="w-10 h-10" />
          <span
            className="text-2xl font-bold"
            style={{
              fontFamily: "'Exo', sans-serif",
              background: "linear-gradient(90deg, #F8B6B6 0%, #F8D6B6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block"
            }}
          >
            CIRA
          </span>
        </div>
        <Button
          onClick={() => {
            onBookDemo();
            setShowVideo(true);
          }}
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