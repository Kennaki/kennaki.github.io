(() => {
  const footer = document.querySelector("footer");
  if (!footer) return;

  const wrapper = document.createElement("div");
  wrapper.setAttribute("aria-label", "今日访问量和累计访问量");
  wrapper.style.cssText = "margin:12px auto 24px;text-align:center";

  const counter = new Image();
  counter.src = "https://hitscounter.dev/api/hit?url=https%3A%2F%2Fkennaki.github.io&label=%E8%AE%BF%E9%97%AE%E9%87%8F&icon=eye-fill&color=%23175c86&style=flat&tz=Asia%2FShanghai";
  counter.alt = "今日访问量和累计访问量";
  counter.loading = "eager";
  counter.decoding = "async";
  wrapper.appendChild(counter);

  footer.insertAdjacentElement("afterend", wrapper);
})();
