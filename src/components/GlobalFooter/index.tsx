import React from "react";
import "./index.css";

/**
 * 全局底部栏组件
 * @constructor
 */
export default function GlobalFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="global-footer">
      <div>© {currentYear} 面试刷题平台</div>
        <div>
            参考网站：{" "}
            <a href="https://mianshiya.com" target="_blank" rel="noopener noreferrer">
                面试鸭
            </a>
        </div>
    </div>
  );
}
