// SVG imports - ファイルが追加されたらコメントを外してください
// import image from "./image.svg";
// import vector2 from "./vector-2.svg";
// import vector3 from "./vector-3.svg";
// import vector4 from "./vector-4.svg";
// import vector5 from "./vector-5.svg";
// import vector6 from "./vector-6.svg";
// import vector7 from "./vector-7.svg";
// import vector8 from "./vector-8.svg";
// import vector9 from "./vector-9.svg";
// import vector10 from "./vector-10.svg";
// import vector11 from "./vector-11.svg";
// import vector12 from "./vector-12.svg";
// import vector13 from "./vector-13.svg";
// import vector14 from "./vector-14.svg";
// import vector15 from "./vector-15.svg";
// import vector16 from "./vector-16.svg";
// import vector17 from "./vector-17.svg";
// import vector18 from "./vector-18.svg";
// import vector19 from "./vector-19.svg";
// import vector20 from "./vector-20.svg";
// import vector21 from "./vector-21.svg";
// import vector22 from "./vector-22.svg";
// import vector23 from "./vector-23.svg";
// import vector24 from "./vector-24.svg";
// import vector25 from "./vector-25.svg";
// import vector26 from "./vector-26.svg";
// import vector27 from "./vector-27.svg";
// import vector from "./vector.svg";

import "./sidebar.css";

export const Sidebar = ({ className, footerClassName }) => {
  return (
    <div className={`sidebar ${className || ''}`}>
      <div className="sidebar-header">
        <button className="button">
          {/* <img className="img" alt="Img" src={image} /> */}

          <div className="text-wrapper">
            バス配車予約
            <br />
            管理画面
          </div>
        </button>
      </div>

      <div className="sidebar-content">
        <div className="sidebar-menu">
          <div className="sidebar-menu-button">
            <div className="icon">
              {/* <img className="vector" alt="Vector" src={vector} />
              <img className="vector-2" alt="Vector" src={vector2} />
              <img className="vector-3" alt="Vector" src={vector3} />
              <img className="vector-4" alt="Vector" src={vector4} /> */}
            </div>

            <div className="div">ダッシュボード</div>
          </div>

          <div className="sidebar-menu-button-2">
            <div className="icon">
              {/* <img className="vector-5" alt="Vector" src={vector12} />
              <img className="vector-6" alt="Vector" src={vector13} /> */}
            </div>

            <div className="div">見積もり管理</div>
          </div>

          <div className="sidebar-menu-button-2">
            <div className="icon">
              {/* <img className="vector-7" alt="Vector" src={vector14} />
              <img className="vector-8" alt="Vector" src={vector15} />
              <img className="vector-9" alt="Vector" src={vector16} /> */}
            </div>

            <div className="div">配車管理（確定）</div>
          </div>

          <div className="sidebar-menu-button-2">
            <div className="icon">
              {/* <img className="vector-10" alt="Vector" src={vector5} />
              <img className="vector-11" alt="Vector" src={vector6} />
              <img className="vector-12" alt="Vector" src={vector7} />
              <img className="vector-13" alt="Vector" src={vector8} />
              <img className="vector-14" alt="Vector" src={vector9} />
              <img className="vector-15" alt="Vector" src={vector10} />
              <img className="vector-16" alt="Vector" src={vector11} /> */}
            </div>

            <div className="div">バス情報管理</div>
          </div>

          <div className="sidebar-menu-button-2">
            <div className="icon">
              {/* <img className="vector-8" alt="Vector" src={vector17} />
              <img className="vector-17" alt="Vector" src={vector18} />
              <img className="vector-18" alt="Vector" src={vector19} />
              <img className="vector-19" alt="Vector" src={vector20} />
              <img className="vector-20" alt="Vector" src={vector21} /> */}
            </div>

            <div className="div">配車情報出力</div>
          </div>

          <div className="sidebar-menu-button-2">
            <div className="icon">
              {/* <img className="vector-21" alt="Vector" src={vector24} />
              <img className="vector-22" alt="Vector" src={vector25} />
              <img className="vector-23" alt="Vector" src={vector26} />
              <img className="vector-24" alt="Vector" src={vector27} /> */}
            </div>

            <div className="div">ユーザー管理</div>
          </div>
        </div>

        <div className="frame">
          <div className="frame-2">
            <div className="icon">
              {/* <img className="vector-25" alt="Vector" src={vector22} />
              <img className="vector-26" alt="Vector" src={vector23} /> */}
            </div>

            <div className="app">
              <div className="text-wrapper-2">管理者太郎</div>
            </div>
          </div>

          <div className={`footer ${footerClassName || ''}`}>
            <div className="text-wrapper-3">Version: 1.1</div>

            <p className="copyright-nori">
              Copyright © 2025 nori-nori.
              <br />
              All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
