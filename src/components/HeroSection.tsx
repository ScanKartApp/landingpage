const HeroSection = () => {
  return (
    <div className="mb-16">
      <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-2 leading-tight">
        AI Voice Agent
      </h1>
      <div
        style={{
          height: "4px",
          width: "200px",
          margin: "16px auto",
          borderRadius: "2px",
          background: "linear-gradient(90deg, #F8B6B6 0%, #F8D6B6 100%)"
        }}
      />
      <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
        Intelligent voice calling system that handles customer interactions, 
        schedules appointments, and grows your business 24/7
      </p>
    </div>
  );
};

export default HeroSection;