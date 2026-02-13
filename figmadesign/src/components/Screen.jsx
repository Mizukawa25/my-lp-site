import { Sidebar } from "./sidebar";
import { TopPage } from "./TopPage";
import "./style.css";

export const Screen = () => {
  return (
    <div className="screen">
      <Sidebar />
      <TopPage />
    </div>
  );
};
