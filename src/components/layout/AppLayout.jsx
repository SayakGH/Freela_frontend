import Sidebar from './Sidebar';
import Topbar from './Topbar';

function AppLayout({ children }) {
  return (
    <div className="min-h-screen" style={{ background: '#0f0f1a' }}>
      <Sidebar />
      <Topbar />
      {/* Main content area offset by sidebar width and topbar height */}
      <main
        style={{
          marginLeft: '240px',
          paddingTop: '64px',
          minHeight: '100vh',
        }}
      >
        <div className="p-8 animate-in">
          {children}
        </div>
      </main>

      {/* Ambient background glows */}
      <div
        className="ambient-glow"
        style={{
          width: '600px',
          height: '600px',
          background: 'rgba(99, 102, 241, 0.04)',
          top: '-100px',
          right: '10%',
        }}
      />
      <div
        className="ambient-glow"
        style={{
          width: '400px',
          height: '400px',
          background: 'rgba(67, 56, 202, 0.04)',
          bottom: '10%',
          left: '30%',
        }}
      />
    </div>
  );
}

export default AppLayout;
