import { createBrowserRouter } from "react-router";
import { Layout } from "./components/layout/Layout";
import { Home } from "./pages/Home";
import { Team } from "./pages/Team";
import { PlayerProfile } from "./pages/PlayerProfile";
import { Fixtures } from "./pages/Fixtures";
import { MatchDetail } from "./pages/MatchDetail";
import { Standings } from "./pages/Standings";
import { Tournaments } from "./pages/Tournaments";
import { News } from "./pages/News";
import { NewsArticle } from "./pages/NewsArticle";
import { Media } from "./pages/Media";
import { Fans } from "./pages/Fans";
import { Shop } from "./pages/Shop";
import { Tickets } from "./pages/Tickets";
import { Club } from "./pages/Club";
import { History } from "./pages/History";
import { Sponsors } from "./pages/Sponsors";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "team", Component: Team },
      { path: "team/player/:id", Component: PlayerProfile },
      { path: "fixtures", Component: Fixtures },
      { path: "fixtures/:id", Component: MatchDetail },
      { path: "standings", Component: Standings },
      { path: "tournaments", Component: Tournaments },
      { path: "news", Component: News },
      { path: "news/:id", Component: NewsArticle },
      { path: "media", Component: Media },
      { path: "fans", Component: Fans },
      { path: "shop", Component: Shop },
      { path: "tickets", Component: Tickets },
      { path: "club", Component: Club },
      { path: "club/history", Component: History },
      { path: "sponsors", Component: Sponsors },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
