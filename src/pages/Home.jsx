import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)] p-6">
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl gap-12">
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Order Food <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Instantly</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-md">
            Experience the future of food delivery with our Antigravity themed platform. Fresh, hot, and out of this world fast.
          </p>
          <Link to="/menu" className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-full font-bold text-lg shadow-lg shadow-purple-500/30 transition-all hover:-translate-y-1 hover:animate-glow">
            Explore Menu
          </Link>
        </div>
        <div className="flex-1 relative">
          <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full"></div>
          <img 
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" 
            alt="Delicious Burger" 
            className="relative z-10 w-full max-w-lg mx-auto rounded-full shadow-[0_0_50px_rgba(168,85,247,0.3)] animate-[spin_30s_linear_infinite] hover:animate-[spin_10s_linear_infinite]"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
