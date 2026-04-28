import { useApp, AppProvider } from "./context.jsx";
import { AuthScreen } from "./components/auth/AuthScreen.jsx";
import { Sidebar } from "./components/layout/Sidebar.jsx";
import { WelcomeScreen } from "./components/layout/WelcomeScreen.jsx";
import { GroupDetail } from "./components/groups/GroupDetail.jsx";
import { LoadingScreen } from "./components/ui/Loading.jsx";

function App() {
  const { user, authLoading, selectedGroup } = useApp();

  if (authLoading) return <LoadingScreen />;
  if (!user) return <AuthScreen />;

  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        {selectedGroup ? <GroupDetail group={selectedGroup} /> : <WelcomeScreen />}
      </main>
    </div>
  );
}

export default function AppWrapper() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  );
}

