import React, { useState, useEffect } from 'react';
import { Lock, PlayCircle, Search, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AnimatedHeader = ({ text }) => {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <motion.h3
      variants={container}
      initial="hidden"
      animate="show"
      className="text-4xl md:text-6xl font-black tracking-tighter uppercase font-['Bebas_Neue'] flex flex-wrap gap-4 mb-2 drop-shadow-md"
    >
      {words.map((word, wIndex) => {
        const isYellow = word.toUpperCase() === "LIBRARY";
        return (
          <div key={wIndex} className="flex whitespace-nowrap">
            {word.split("").map((letter, lIndex) => (
              <motion.span 
                key={lIndex} 
                variants={item} 
                className={`inline-block drop-shadow-lg ${isYellow ? 'text-yellow-400' : 'text-white'}`}
              >
                {letter}
              </motion.span>
            ))}
          </div>
        );
      })}
    </motion.h3>
  );
};

const MOCK_VIDEOS = [
  { id: 1, title: "Full Body Fat Burn Workout", duration: "30:00", difficulty: "Intermediate", category: "Fat Loss", trainerName: "Rahul Fitness", isPremium: true, thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80", videoUrl: "https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4" },
  { id: 2, title: "Beginner Core Foundation", duration: "15:00", difficulty: "Beginner", category: "Yoga", trainerName: "Priya Sharma", isPremium: false, thumbnail: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80", videoUrl: "https://videos.pexels.com/video-files/3206411/3206411-hd_1920_1080_25fps.mp4" },
  { id: 3, title: "Advanced Hypertrophy Arms", duration: "45:00", difficulty: "Advanced", category: "Muscle Gain", trainerName: "Vikram Singh", isPremium: true, thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80", videoUrl: "https://videos.pexels.com/video-files/3195304/3195304-hd_1920_1080_25fps.mp4" },
  { id: 4, title: "HIIT Cardio Blast", duration: "20:00", difficulty: "Intermediate", category: "HIIT", trainerName: "Arjun Reddy", isPremium: true, thumbnail: "https://images.unsplash.com/photo-1554344485-84617157ccf7?w=800&q=80", videoUrl: "https://videos.pexels.com/video-files/853759/853759-hd_1920_1080_25fps.mp4" }
];

export default function VideoLibrary() {
  const [videos, setVideos] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);
  const [isSubscribed, setIsSubscribed] = useState(false); // Global Subscription State
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    // In production, this would be an axios.get('/api/videos') call
    setVideos(MOCK_VIDEOS);
  }, []);

  const handlePlayRequest = (video) => {
    if (video.isPremium && !isSubscribed) {
      alert("This is a premium workout tier. Subscribe to Apex Protocol to unlock streaming.");
      return;
    }
    setActiveVideo(video);
  };

  const filteredVideos = filter === 'All' ? videos : videos.filter(v => v.category === filter);

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 font-sans">
      
      {/* Header & Dev Toggle */}
      <div className="flex justify-between items-end mb-12 pb-6 border-b border-zinc-800">
        <div>
          <AnimatedHeader text="Premium Library" />
          <p className="text-zinc-400 mt-2">Unlimited Access to Top Indian Coaches</p>
        </div>
        <button 
          onClick={() => setIsSubscribed(!isSubscribed)}
          className={`px-4 py-2 rounded font-bold text-sm border-2 ${isSubscribed ? 'border-green-500 bg-green-500/10 text-green-400' : 'border-zinc-700 bg-zinc-900 text-zinc-400'}`}
        >
          Dev Auth Toggle: {isSubscribed ? '✅ Active Sub' : '❌ Unsubscribed'}
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
        {['All', 'Fat Loss', 'Muscle Gain', 'Yoga', 'HIIT'].map(cat => (
          <button 
            key={cat} onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${filter === cat ? 'bg-yellow-400 text-black' : 'bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-yellow-400'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Netflix-Style Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 ml:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredVideos.map((video) => {
          const isLocked = video.isPremium && !isSubscribed;
          
          return (
            <motion.div 
              key={video.id}
              whileHover={{ scale: isLocked ? 1 : 1.03 }}
              className="relative rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 cursor-pointer group"
              onClick={() => handlePlayRequest(video)}
            >
              <div className="aspect-video relative">
                <img src={video.thumbnail} alt={video.title} className={`w-full h-full object-cover transition-all ${isLocked ? 'blur-sm brightness-50' : 'group-hover:brightness-110'}`} />
                
                {/* Duration Badge */}
                <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded font-mono">{video.duration}</span>
                
                {/* Locked Overlay Mask */}
                {isLocked && (
                  <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
                    <Lock className="w-10 h-10 text-yellow-400 mb-2 drop-shadow-lg" />
                    <button className="bg-yellow-400 text-black px-4 py-2 rounded-md font-bold text-sm shadow-[0_0_15px_rgba(255,204,0,0.4)]">
                      Subscribe to Watch
                    </button>
                  </div>
                )}

                {/* Play Button Overlay (Unlocked) */}
                {!isLocked && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                    <PlayCircle className="w-16 h-16 text-yellow-400 drop-shadow-xl" />
                  </div>
                )}
              </div>

              {/* Video Meta Info */}
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-green-400 bg-green-400/10 px-2 py-0.5 rounded">{video.category}</span>
                  {video.isPremium && <span className="text-xs font-bold text-yellow-400 flex items-center gap-1">PREMIUM</span>}
                </div>
                <h3 className="font-bold text-lg mb-1 line-clamp-1">{video.title}</h3>
                <div className="flex items-center text-zinc-400 text-sm gap-2">
                  <span>{video.trainerName}</span>
                  <span>•</span>
                  <span>{video.difficulty}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Video Player Portal Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
          >
            <div className="w-full max-w-5xl">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold font-['Bebas_Neue'] tracking-wide">{activeVideo.title} <span className="text-zinc-500 text-lg">({activeVideo.trainerName})</span></h2>
                <button onClick={() => setActiveVideo(null)} className="text-zinc-400 hover:text-white font-bold text-xl px-4">&times; CLOSE</button>
              </div>
              <div className="rounded-xl overflow-hidden border border-zinc-800 shadow-2xl bg-black">
                <video controls autoPlay className="w-full aspect-video" src={activeVideo.videoUrl}>
                  Your browser does not support HTML5 streaming natively.
                </video>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
