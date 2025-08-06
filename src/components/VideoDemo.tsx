const VideoDemo = () => {
  return (
    <div className="mb-12">
      <div className="relative max-w-4xl mx-auto">
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-strong">
          {/* Video Container */}
          <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-medium aspect-video flex items-center justify-center">
            <iframe
              src="https://drive.google.com/file/d/1JhDvRqlHyVJOxj3gsgOXY6p8w-Om4iF4/preview"
              width="100%"
              height="100%"
              allow="autoplay"
              title="Demo Video"
              style={{ minHeight: 340, border: 0, borderRadius: '1rem', width: '100%' }}
            />
          </div>
          {/* Video Caption */}
          <p className="text-center text-muted-foreground mt-4 text-sm">
            See how CIRA AI transforms customer interactions
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoDemo;