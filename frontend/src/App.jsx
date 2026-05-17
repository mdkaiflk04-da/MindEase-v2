/**
 * App.jsx - Root component with simple client-side routing.
 * Add new pages here by adding routes.
 */

import ChatPage      from "./pages/ChatPage";
import DashboardPage from "./pages/DashboardPage";

export default function App() {
  const path = window.location.pathname;

  if (path === "/dashboard") return <DashboardPage />;
  return <ChatPage />;
}
