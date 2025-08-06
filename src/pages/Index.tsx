import { Button } from "@/components/ui/button";

const Index = () => {
  const handleBookDemo = () => {
    window.open('https://calendly.com/mitali-scankart/new-meeting', '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="gradient-hero min-h-screen flex flex-col">
        {/* Header */}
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
              onClick={handleBookDemo}
              variant="outline" 
              className="border-primary text-primary hover:bg-primary hover:text-white transition-smooth"
            >
              Book Demo
            </Button>
          </div>
        </header>

        {/* Main Hero Content */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="max-w-6xl mx-auto text-center">
            {/* Hero Text */}
            <div className="mb-16">
              <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-6 leading-tight">
                AI Voice Agent
                <span className="block gradient-primary bg-clip-text text-transparent">
                  That Never Sleeps
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
                Intelligent voice calling system that handles customer interactions, 
                schedules appointments, and grows your business 24/7
              </p>
            </div>

            {/* Demo Video Section */}
            <div className="mb-12">
              <div className="relative max-w-4xl mx-auto">
                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-strong">
                  {/* Video Container */}
                  <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-medium aspect-video">
                    {/* Placeholder for demo video - replace with your actual video */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                      <div className="text-center">
                        <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </div>
                        <p className="text-white text-lg font-medium">Demo Video</p>
                        <p className="text-gray-300 text-sm mt-2">Click to watch ScanKart in action</p>
                      </div>
                    </div>
                    
                    {/* Uncomment and replace with your actual video */}
                    {/* 
                    <video 
                      controls 
                      className="w-full h-full object-cover"
                      poster="/path-to-your-video-thumbnail.jpg"
                    >
                      <source src="/path-to-your-demo-video.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                    */}
                  </div>
                  
                  {/* Video Caption */}
                  <p className="text-center text-muted-foreground mt-4 text-sm">
                    See how ScanKart AI transforms customer interactions
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="space-y-6">
              <Button 
                onClick={handleBookDemo}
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
          </div>
        </div>

        {/* Features Grid */}
        <div className="px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl shadow-soft">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-heading font-semibold mb-3">24/7 Availability</h3>
                <p className="text-muted-foreground">Never miss a call. Your AI agent works around the clock.</p>
              </div>

              <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl shadow-soft">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-heading font-semibold mb-3">Intelligent Responses</h3>
                <p className="text-muted-foreground">Advanced AI that understands context and provides natural conversations.</p>
              </div>

              <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl shadow-soft">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-heading font-semibold mb-3">Instant Setup</h3>
                <p className="text-muted-foreground">Get your AI voice agent up and running in minutes, not days.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;