"use strict";

var app = {
  chars: [
    "Chúc mừng 8/3",
    "Ngày Quốc tế Phụ nữ",
    "Rạng rỡ",
    "Hạnh phúc",
    "Bình an",
    "Luôn được yêu thương",
    "Giữ mãi nụ cười",
    "Tỏa sáng theo cách riêng",
    "Vững vàng và dịu dàng",
    "Thật nhiều niềm vui",
    "Như hoa tháng ba",
    "Bạn xứng đáng với điều tuyệt vời nhất",
    "Yêu thương trọn vẹn mỗi ngày",
  ],

  init: function () {
    app.container = document.createElement("div");
    app.container.className = "animation-container";
    document.body.appendChild(app.container);
    var isMobile = window.innerWidth <= 640;
    window.setInterval(app.add, isMobile ? 1800 : 1000);
  },

  add: function () {
    var element = document.createElement("span");
    app.container.appendChild(element);
    app.animate(element);
  },

  animate: function (element) {
    var character = app.chars[Math.floor(Math.random() * app.chars.length)];
    var isMobile = window.innerWidth <= 640;
    var duration = Math.floor(Math.random() * 15) + 1;
    var offset = Math.floor(Math.random() * (50 - duration * 2)) + 3;
    var size = isMobile ? 11 + Math.max(0, 11 - duration) : 10 + (15 - duration);
    element.style.cssText = "right:" + offset + "vw; font-size:" + size + "px;animation-duration:" + duration + "s";
    element.innerHTML = character;
    window.setTimeout(app.remove, duration * 1000, element);
  },

  remove: function (element) {
    element.parentNode.removeChild(element);
  },
};

document.addEventListener("DOMContentLoaded", app.init);
