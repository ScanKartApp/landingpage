const HeroSection = () => {
  return (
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
  );
};

export default HeroSection;