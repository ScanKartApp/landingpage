import { Button } from "@/components/ui/button";

interface CTASectionProps {
  onBookDemo: () => void;
}

const CTASection = ({ onBookDemo }: CTASectionProps) => {
  return (
    <div className="space-y-6 mb-10">
      <Button 
        onClick={onBookDemo}
        size="lg"
        className="gradient-button hover:shadow-medium transition-all duration-300 px-12 py-6 text-lg font-semibold rounded-xl hover:scale-105 transform"
      >
        Book a Demo
        <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </Button>
      
      <div className="text-sm text-muted-foreground">
        ✓ Free 30-minute consultation &nbsp;&nbsp; ✓ Custom AI voice setup &nbsp;&nbsp; ✓ No commitment required
      </div>
    </div>
  );
};

export default CTASection;