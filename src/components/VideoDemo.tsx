const VideoDemo = () => {
  return (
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
  );
};

export default VideoDemo;