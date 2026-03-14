/**
 * 手写简易版 Axios
 * @param {Object} config --对象 { url, method, params, data }
 */
function myAxios(config) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    // 1. 处理查询参数 (params) ,如果有拼接到 URL
    if (config.params) {
      const paramsObj = new URLSearchParams(config.params);
      const queryString = paramsObj.toString();
      config.url += `?${queryString}`;
    }

    // 2. 初始化请求
    xhr.open(config.method || "GET", config.url);

    // 3. 监听请求完成 (loadend 包含成功和失败)
    xhr.addEventListener("loadend", () => {
      // 判断状态码是否在 2xx 范围内
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(JSON.parse(xhr.response)); // 成功：解析并返回数据
      } else {
        reject(new Error(xhr.response)); // 失败：抛出错误
      }
    });

    // 4. 处理请求体数据 (data)
    if (config.data) {
      const jsonStr = JSON.stringify(config.data);
      // 设置Content-Type
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.send(jsonStr);
    } else {
      // 无请求体直接发送
      xhr.send();
    }
  });
}
