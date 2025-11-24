import { useEffect } from 'react';

const LinkedInFeed = () => {
  useEffect(() => {
    const scriptId = 'elfsight-platform-script';
    
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.src = 'https://elfsightcdn.com/platform.js';
      script.async = true;
      script.id = scriptId;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="linkedin-feed-section" style={{ padding: '50px 0' }}>
      <div className="container">
        <div className="elfsight-app-398ed6fb-a96c-4dc9-9e36-2ba4d7f2bd51" data-elfsight-app-lazy></div>
      </div>
    </div>
  );
};

export default LinkedInFeed;

