import axios from "axios";

// 创建 Axios 实例
// 区分开发和生产环境
const DEV_BASE_URL = "http://localhost:8101";
const PROD_BASE_URL = "http://xx.xx.xx.xx";
const myAxios = axios.create({
  baseURL: DEV_BASE_URL,
  timeout: 60000,
  withCredentials: true,
});

// 创建请求拦截器
myAxios.interceptors.request.use(
  function (config) {
    // 请求执行前执行
    return config;
  },
  function (error) {
    // 处理请求错误
    return Promise.reject(error);
  },
);

// 创建响应拦截器
myAxios.interceptors.response.use(
    function (response) {
        const { data } = response;

        if (data.code === 40100) {
            const url = response.request.responseURL;
            console.log("【拦截器】检测到未登录", data);
            if (!url.includes("user/get/login") && !window.location.pathname.includes("/user/login")) {
                // 触发一个全局事件
                const event = new CustomEvent("unauthorized", {
                    detail: {
                        redirectUrl: `/user/login?redirect=${encodeURIComponent(window.location.href)}`
                    }
                });
                window.dispatchEvent(event);
            }
        } else if (data.code !== 0) {
            throw new Error(data.message ?? "服务器错误");
        }

        return data;
    },
    function (error) {
        return Promise.reject(error);
    }
);

export default myAxios;
