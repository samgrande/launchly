(() => {
  if (window.__homepageThemeBridge) return;
  window.__homepageThemeBridge = true;

  document.addEventListener(
    "click",
    (event) => {
      const theme = event.target.closest?.("#theme");
      if (!theme) return;

      const toggle = theme.querySelector("svg.cursor-pointer");
      if (!toggle || toggle === event.target || toggle.contains(event.target)) return;

      toggle.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window }));
    },
    true,
  );
})();

(() => {
  if (window.__homepageFavicon) return;
  window.__homepageFavicon = true;

  const href =
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIGlkPSJidW5ueSIgeD0iMCIgeT0iMCIgZW5hYmxlLWJhY2tncm91bmQ9Im5ldyAwIDAgNTEyIDUxMiIgdmVyc2lvbj0iMS4xIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE0Ny40NSw5OC4xYzYuOS0xNC44MywxNi4xMS0yMS44OCwyNy4zOC0yMC45OGMyMy44OSwxLjkyLDM1LjIsMzYuMzMsNDAuNDcsNjQuODYgICAgYzUuMjUsMjguNDEsNS41OSw1Ni44NSw1LjU4LDY0LjQ5Yy0zLjQ3LDEuMjktNy4xOSwyLjk0LTExLjA5LDUuMDJjMC41MS03LjI5LDEuMDQtMTguMjMsMC44MS0zMC4xOCAgICBjLTAuNTYtMjguNjctNS4yMi00OC4zNy0xMy44NC01OC41NGMtNC4zOC01LjE2LTkuNzUtNy45Ni0xNS45Ny04LjNjLTYuMjUtMC4zNS0xNC44OSwxLjY5LTIwLjU5LDEzLjM0ICAgIGMtMTMuMDMsMjYuNjctMS43MSw4OS40MiwxNS40LDExMi4zN2MtMi43OCwzLjMzLTUuNTUsNi45NS04LjI5LDEwLjg4QzEzNS43MSwyMTEuNzIsMTI5LjQ3LDEzNi43MiwxNDcuNDUsOTguMXoiPjwvcGF0aD48cGF0aCBmaWxsPSIjZmZiNmJiIiBkPSJNMTgyLjM4LDIzMi42MWMtMTQuNDctMjEuNC0yNC4yMi03OC4wNC0xMy4yNy0xMDAuNDZjMy41OS03LjM0LDguMDctNy45NywxMS4xMy03LjggICAgYzMuNDUsMC4xOSw2LjM4LDEuNzcsOC45Niw0LjgyYzE0LjA1LDE2LjU4LDEyLjE4LDY4LjI2LDEwLjEyLDg4LjhDMTkzLjgyLDIyMS44NSwxODguMTEsMjI2LjY2LDE4Mi4zOCwyMzIuNjF6Ij48L3BhdGg+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTM1OC40OCwzOTYuMDVjLTEyLjk1LDIzLjk1LTQxLjgsMzcuMDQtODUuNzYsMzguOWgtMzUuMDhjLTQzLjk2LTEuODYtNzIuODItMTQuOTUtODUuNzYtMzguOSAgICBjLTguNzgtMTYuMjQtMTAuNC0zNy4zNC00LjgzLTYyLjczYzQuNTEtMjAuNTYsMTMuNzgtNDMuMjUsMjYuMTEtNjMuOWMxMy40My0yMi41MSwzMC4wOS0zOC43Niw0OC4xNi00Ny4wMSAgICBjMTMuMTgtNi4wMiwyMi43Ny01Ljc4LDIzLjM1LTUuNzVjMC4xOCwwLjAxLDAuMjcsMC4wMSwwLjQ2LDAuMDFoMjAuMWMwLjE3LDAsMC4zMy0wLjAxLDAuNDktMC4wMiAgICBjMC4zOS0wLjAyLDM4LjgzLTEuOTMsNzEuNDgsNTIuNzdjMTIuMzIsMjAuNjUsMjEuNiw0My4zNSwyNi4xMSw2My45QzM2OC44OCwzNTguNzEsMzY3LjI2LDM3OS44MSwzNTguNDgsMzk2LjA1eiI+PC9wYXRoPjxwYXRoIGZpbGw9IiNmZmI2YmIiIGQ9Ik0zMjIuNzksMTI5LjE3YzIuNTktMy4wNSw1LjUyLTQuNjMsOC45Ni00LjgyYzMuMDUtMC4xNyw3LjU0LDAuNDUsMTEuMTMsNy44ICAgIGMxMS4xMywyMi43NywwLjg5LDgwLjg2LTEzLjk2LDEwMS40NWMtNS40NC01Ljc2LTEwLjg3LTEwLjQ4LTE2LjEzLTE0LjM1QzMxMC42OSwxOTkuNjcsMzA4LjQzLDE0Ni4xMiwzMjIuNzksMTI5LjE3eiI+PC9wYXRoPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0zNDMuNzksMjUyLjE1Yy0yLjcxLTMuOTUtNS40NC03LjYtOC4xOS0xMC45NWMxNy41NS0yMi4wMywyOS40My04Ni4zMiwxNi4xOS0xMTMuMzkgICAgYy01LjctMTEuNjUtMTQuMzQtMTMuNjktMjAuNTktMTMuMzRjLTYuMjIsMC4zNS0xMS42LDMuMTQtMTUuOTcsOC4zYy04LjYyLDEwLjE3LTEzLjI4LDI5Ljg3LTEzLjg0LDU4LjU0ICAgIGMtMC4yNCwxMi40OCwwLjM1LDIzLjg1LDAuODgsMzEuMTJjLTMuOTEtMi4xOS03LjY1LTMuOTQtMTEuMTUtNS4zM2MtMC4wMy02LjU1LDAuMTctMzUuODUsNS41OC02NS4xMSAgICBjNS4yOC0yOC41MywxNi41OC02Mi45Myw0MC40Ny02NC44NmMxMS4yNy0wLjkxLDIwLjQ4LDYuMTUsMjcuMzgsMjAuOThDMzgyLjcsMTM3LjA4LDM3Ni4xNywyMTMuMTMsMzQzLjc5LDI1Mi4xNXoiPjwvcGF0aD48ZWxsaXBzZSBjeD0iMzA1LjY4IiBjeT0iMzQ5LjM4IiByeD0iMTYuODgiIHJ5PSIxNy44NCIgZmlsbD0iIzAwMDAwMCI+PC9lbGxpcHNlPjxlbGxpcHNlIGN4PSIyMDYuMzIiIGN5PSIzNDkuMzgiIHJ4PSIxNi44OCIgcnk9IjE3Ljg0IiBmaWxsPSIjMDAwMDAwIj48L2VsbGlwc2U+PHBhdGggZD0iTTI1OC44OSwzNTcuMjNoLTUuOThjLTAuODctMC4wNC02LjAxLTAuMTEtOS4zMiwyLjkzYy0xLjY3LDEuNTMtMi41OSwzLjYxLTIuNjcsNi4wMmMtMC4yOCw4LjI1LDEwLjUzLDE0LjU2LDExLjkyLDE1LjM0ICAgIGMwLjMyLDAuMTksMC42NSwwLjM1LDEsMC40OXY4Ljc5YzAsMS4zNywxLjExLDIuNDgsMi40OCwyLjQ4YzEuMzcsMCwyLjQ4LTEuMTEsMi40OC0yLjQ4di05LjA2YzAuMTctMC4xMiwwLjMzLTAuMjQsMC40OC0wLjM5ICAgIGMyLjIyLTEuMjksMTEuODgtNy4zNiwxMS42MS0xNS4xNmMtMC4wOC0yLjQxLTEuMDEtNC40OS0yLjY3LTYuMDJDMjY0LjksMzU3LjEyLDI1OS43NiwzNTcuMiwyNTguODksMzU3LjIzeiIgZmlsbD0iIzAwMDAwMCI+PC9wYXRoPjxwYXRoIGZpbGw9IiNmZmI2YmIiIGQ9Ik0yNTYuNTMsMzc3LjJsLTAuNCwwLjIybC0wLjA3LDAuMDljLTAuMjItMC4wNS0wLjUyLTAuMTYtMC43Mi0wLjI4bC0wLjA2LTAuMDQgICAgYy0yLjQ5LTEuMzgtOS41Ni02LjM0LTkuNC0xMC44NWMwLjA0LTEuMDksMC4zNy0xLjg5LDEuMDYtMi41M2MxLjQ4LTEuMzYsNC4yMy0xLjY0LDUuNDktMS42NGMwLjExLDAsMC4yMiwwLDAuMzEsMC4wMWw2LjIyLDAgICAgbDAuMTIsMGMxLjA3LTAuMDUsNC4yLDAuMTUsNS44MSwxLjY0YzAuNjgsMC42MywxLjAyLDEuNDMsMS4wNiwyLjUzQzI2Ni4wOSwzNzAuODMsMjU5LjAyLDM3NS44MSwyNTYuNTMsMzc3LjJ6Ij48L3BhdGg+PHBhdGggZD0iTTM3OC4wMyw5MS44M2MtOS41Mi0yMC40NS0yNC40NS0zMC45NC00Mi4wNS0yOS41MmMtMTUuMjQsMS4yMy0yNy44NSwxMC40MS0zNy41LDI3LjNjLTcuMSwxMi40My0xMi42MywyOS4yMS0xNi40Myw0OS44NyAgIGMtNC44NSwyNi4zNC01LjY4LDUyLjAxLTUuNzgsNjMuM2MtNS45Ny0xLjEtMTAuMDItMS4wNC0xMS4yMi0wLjk4aC0xOS43M2MtMS4wOS0wLjA1LTQuNTEtMC4xLTkuNTksMC43MSAgIGMtMC4xMi0xMS40My0wLjk3LTM2Ljg5LTUuNzgtNjMuMDJjLTMuOC0yMC42Ni05LjMzLTM3LjQ0LTE2LjQzLTQ5Ljg3Yy05LjY1LTE2Ljg5LTIyLjI2LTI2LjA4LTM3LjUtMjcuMyAgIGMtMTcuNi0xLjQyLTMyLjUyLDkuMDctNDIuMDUsMjkuNTJjLTEwLjQsMjIuMzQtMTMuOSw1NS42MS05LjM2LDg4Ljk5YzQuNjYsMzQuMjYsMTYuOCw2My42MywzNC4zNiw4My4zOSAgIGMtMTIuNDIsMjEuMzQtMjEuNzcsNDQuNjUtMjYuNDQsNjUuOTJjLTYuMzYsMjguOTctNC4yNSw1My41Myw2LjI3LDcyLjk5YzE1LjYzLDI4LjkxLDQ4LjczLDQ0LjYyLDk4LjM4LDQ2LjY5ICAgYzAuMSwwLDAuMjEsMC4wMSwwLjMxLDAuMDFoMzUuMzljMC4xLDAsMC4yMSwwLDAuMzEtMC4wMWM0OS42NS0yLjA3LDgyLjc1LTE3Ljc4LDk4LjM4LTQ2LjY5YzEwLjUyLTE5LjQ2LDEyLjYzLTQ0LjAyLDYuMjctNzIuOTkgICBjLTQuNTktMjAuOTEtMTMuNzEtNDMuNzgtMjUuODEtNjQuODJjMTguMS0xOS43NiwzMC42Mi00OS41OCwzNS4zNy04NC40OUMzOTEuOTMsMTQ3LjQ0LDM4OC40MywxMTQuMTcsMzc4LjAzLDkxLjgzeiBNMTQ3LjQ1LDk4LjEgICBjNi45LTE0LjgzLDE2LjExLTIxLjg4LDI3LjM4LTIwLjk4YzIzLjg5LDEuOTIsMzUuMiwzNi4zMyw0MC40Nyw2NC44NmM1LjI1LDI4LjQxLDUuNTksNTYuODUsNS41OCw2NC40OSAgIGMtMy40NywxLjI5LTcuMTksMi45NC0xMS4wOSw1LjAyYzAuNTEtNy4yOSwxLjA0LTE4LjIzLDAuODEtMzAuMThjLTAuNTYtMjguNjctNS4yMi00OC4zNy0xMy44NC01OC41NCAgIGMtNC4zOC01LjE2LTkuNzUtNy45Ni0xNS45Ny04LjNjLTYuMjUtMC4zNS0xNC44OSwxLjY5LTIwLjU5LDEzLjM0Yy0xMy4wMywyNi42Ny0xLjcxLDg5LjQyLDE1LjQsMTEyLjM3ICAgYy0yLjc4LDMuMzMtNS41NSw2Ljk1LTguMjksMTAuODhDMTM1LjcxLDIxMS43MiwxMjkuNDcsMTM2LjcyLDE0Ny40NSw5OC4xeiBNMTgyLjM4LDIzMi42MWMtMTQuNDctMjEuNC0yNC4yMi03OC4wNC0xMy4yNy0xMDAuNDYgICBjMy41OS03LjM0LDguMDctNy45NywxMS4xMy03LjhjMy40NSwwLjE5LDYuMzgsMS43Nyw4Ljk2LDQuODJjMTQuMDUsMTYuNTgsMTIuMTgsNjguMjYsMTAuMTIsODguOCAgIEMxOTMuODIsMjIxLjg1LDE4OC4xMSwyMjYuNjYsMTgyLjM4LDIzMi42MXogTTM1OC40OCwzOTYuMDVjLTEyLjk1LDIzLjk1LTQxLjgsMzcuMDQtODUuNzYsMzguOWgtMzUuMDggICBjLTQzLjk2LTEuODYtNzIuODItMTQuOTUtODUuNzYtMzguOWMtOC43OC0xNi4yNC0xMC40LTM3LjM0LTQuODMtNjIuNzNjNC41MS0yMC41NiwxMy43OC00My4yNSwyNi4xMS02My45ICAgYzEzLjQzLTIyLjUxLDMwLjA5LTM4Ljc2LDQ4LjE2LTQ3LjAxYzEzLjE4LTYuMDIsMjIuNzctNS43OCwyMy4zNS01Ljc1YzAuMTgsMC4wMSwwLjI3LDAuMDEsMC40NiwwLjAxaDIwLjEgICBjMC4xNywwLDAuMzMtMC4wMSwwLjQ5LTAuMDJjMC4zOS0wLjAyLDM4LjgzLTEuOTMsNzEuNDgsNTIuNzdjMTIuMzIsMjAuNjUsMjEuNiw0My4zNSwyNi4xMSw2My45ICAgQzM2OC44OCwzNTguNzEsMzY3LjI2LDM3OS44MSwzNTguNDgsMzk2LjA1eiBNMzIyLjc5LDEyOS4xN2MyLjU5LTMuMDUsNS41Mi00LjYzLDguOTYtNC44MmMzLjA1LTAuMTcsNy41NCwwLjQ1LDExLjEzLDcuOCAgIGMxMS4xMywyMi43NywwLjg5LDgwLjg2LTEzLjk2LDEwMS40NWMtNS40NC01Ljc2LTEwLjg3LTEwLjQ4LTE2LjEzLTE0LjM1QzMxMC42OSwxOTkuNjcsMzA4LjQzLDE0Ni4xMiwzMjIuNzksMTI5LjE3eiAgICBNMzQzLjc5LDI1Mi4xNWMtMi43MS0zLjk1LTUuNDQtNy42LTguMTktMTAuOTVjMTcuNTUtMjIuMDMsMjkuNDMtODYuMzIsMTYuMTktMTEzLjM5Yy01LjctMTEuNjUtMTQuMzQtMTMuNjktMjAuNTktMTMuMzQgICBjLTYuMjIsMC4zNS0xMS42LDMuMTQtMTUuOTcsOC4zYy04LjYyLDEwLjE3LTEzLjI4LDI5Ljg3LTEzLjg0LDU4LjU0Yy0wLjI0LDEyLjQ4LDAuMzUsMjMuODUsMC44OCwzMS4xMiAgIGMtMy45MS0yLjE5LTcuNjUtMy45NC0xMS4xNS01LjMzYy0wLjAzLTYuNTUsMC4xNy0zNS44NSw1LjU4LTY1LjExYzUuMjgtMjguNTMsMTYuNTgtNjIuOTMsNDAuNDctNjQuODYgICBjMTEuMjctMC45MSwyMC40OCw2LjE1LDI3LjM4LDIwLjk4QzM4Mi43LDEzNy4wOCwzNzYuMTcsMjEzLjEzLDM0My43OSwyNTIuMTV6IE0zMjIuNTYsMzQ5LjM4YzAsOS44NS03LjU2LDE3Ljg0LTE2Ljg4LDE3Ljg0ICAgYy05LjMyLDAtMTYuODgtNy45OS0xNi44OC0xNy44NGMwLTkuODUsNy41Ni0xNy44NCwxNi44OC0xNy44NEMzMTUuMDEsMzMxLjU0LDMyMi41NiwzMzkuNTMsMzIyLjU2LDM0OS4zOHogTTIyMy4yLDM0OS4zOCAgIGMwLDkuODUtNy41NiwxNy44NC0xNi44OCwxNy44NGMtOS4zMiwwLTE2Ljg4LTcuOTktMTYuODgtMTcuODRjMC05Ljg1LDcuNTYtMTcuODQsMTYuODgtMTcuODQgICBDMjE1LjY0LDMzMS41NCwyMjMuMiwzMzkuNTMsMjIzLjIsMzQ5LjM4eiBNMjU4Ljg5LDM1Ny4yM2gtNS45OGMtMC44Ny0wLjA0LTYuMDEtMC4xMS05LjMyLDIuOTNjLTEuNjcsMS41My0yLjU5LDMuNjEtMi42Nyw2LjAyICAgYy0wLjI4LDguMjUsMTAuNTMsMTQuNTYsMTEuOTIsMTUuMzRjMC4zMiwwLjE5LDAuNjUsMC4zNSwxLDAuNDl2OC43OWMwLDEuMzcsMS4xMSwyLjQ4LDIuNDgsMi40OGMxLjM3LDAsMi40OC0xLjExLDIuNDgtMi40OCAgIHYtOS4wNmMwLjE3LTAuMTIsMC4zMy0wLjI0LDAuNDgtMC4zOWMyLjIyLTEuMjksMTEuODgtNy4zNiwxMS42MS0xNS4xNmMtMC4wOC0yLjQxLTEuMDEtNC40OS0yLjY3LTYuMDIgICBDMjY0LjksMzU3LjEyLDI1OS43NiwzNTcuMiwyNTguODksMzU3LjIzeiBNMjU2LjUzLDM3Ny4ybC0wLjQsMC4yMmwtMC4wNywwLjA5Yy0wLjIyLTAuMDUtMC41Mi0wLjE2LTAuNzItMC4yOGwtMC4wNi0wLjA0ICAgYy0yLjQ5LTEuMzgtOS41Ni02LjM0LTkuNC0xMC44NWMwLjA0LTEuMDksMC4zNy0xLjg5LDEuMDYtMi41M2MxLjQ4LTEuMzYsNC4yMy0xLjY0LDUuNDktMS42NGMwLjExLDAsMC4yMiwwLDAuMzEsMC4wMWw2LjIyLDAgICBsMC4xMiwwYzEuMDctMC4wNSw0LjIsMC4xNSw1LjgxLDEuNjRjMC42OCwwLjYzLDEuMDIsMS40MywxLjA2LDIuNTNDMjY2LjA5LDM3MC44MywyNTkuMDIsMzc1LjgxLDI1Ni41MywzNzcuMnoiIGZpbGw9IiMwMDAwMDAiPjwvcGF0aD48L3N2Zz4K";

  const targetHref = `${href}#homepage-bunny-v2`;
  const iconSelector = 'link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="mask-icon"], link[rel="manifest"]';
  let ownLink = null;

  const apply = () => {
    const links = [...document.querySelectorAll(iconSelector)];
    const clean =
      ownLink &&
      document.head.contains(ownLink) &&
      ownLink.getAttribute("href") === targetHref &&
      links.length === 1 &&
      links[0] === ownLink;
    if (clean) return;

    for (const link of links) link.remove();

    const link = document.createElement("link");
    link.rel = "shortcut icon";
    link.type = "image/svg+xml";
    link.sizes = "any";
    link.dataset.favicon = "bunny";
    link.href = targetHref;
    document.head.appendChild(link);
    ownLink = link;
  };

  apply();
  new MutationObserver(apply).observe(document.head, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["rel", "href", "type", "sizes"],
  });
})();

(() => {
  if (window.__homepageGreeting) return;
  window.__homepageGreeting = true;

  const greetingFor = (hour) => {
    if (hour >= 5 && hour < 12) return "Good morning";
    if (hour >= 12 && hour < 18) return "Good afternoon";
    return "Good night";
  };

  const apply = () => {
    const datetimes = [...document.querySelectorAll("#information-widgets-right .information-widget-datetime")];
    if (!datetimes.length) return;
    // Identify clock vs date by the widget text size, not DOM order: moving
    // the date into the greeting row changes the order on later runs.
    const clock = datetimes.find((node) => node.querySelector("span")?.className.includes("text-xl")) || datetimes[0];
    const dateWidget = datetimes.find((node) => node !== clock);
    clock.classList.add("launchly-clock");
    clock.classList.remove("launchly-date");
    if (dateWidget) {
      dateWidget.classList.add("launchly-date");
      dateWidget.classList.remove("launchly-clock");
    }

    const right = document.querySelector("#information-widgets-right");
    let greeting = right?.querySelector(".homepage-greeting") || clock.querySelector(":scope > .homepage-greeting");
    if (!greeting) {
      greeting = document.createElement("div");
      greeting.className = "homepage-greeting";
      clock.prepend(greeting);
    }

    // Greeting and date share one row above the clock.
    if (right && dateWidget) {
      let row = right.querySelector(":scope > .greeting-date-row");
      if (!row) {
        row = document.createElement("div");
        row.className = "greeting-date-row";
        right.insertBefore(row, clock);
      }
      if (greeting.parentElement !== row) row.appendChild(greeting);
      if (dateWidget.parentElement !== row) row.appendChild(dateWidget);
    }

    const text = greetingFor(new Date().getHours());
    if (greeting.textContent !== text) greeting.textContent = text;
  };

  apply();
  setInterval(apply, 60_000);

  const root = document.querySelector("#inner_wrapper") || document.body;
  if (root) new MutationObserver(apply).observe(root, { childList: true, subtree: true });
})();

(() => {
  if (window.__homepageGoogleIcons) return;
  window.__homepageGoogleIcons = true;

  const icons = {
    FileBrowser: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" class="material-service-icon" aria-hidden="true" focusable="false"><path fill="currentColor" d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h240l80 80h320q33 0 56.5 23.5T880-640v400q0 33-23.5 56.5T800-160H160Zm0-80h640v-400H447l-80-80H160v480Zm0 0v-480 480Z"></path></svg>`,
    Jellyfin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" class="material-service-icon" aria-hidden="true" focusable="false"><path fill="currentColor" d="m160-800 80 160h120l-80-160h80l80 160h120l-80-160h80l80 160h120l-80-160h120q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800Zm0 240v320h640v-320H160Zm0 0v320-320Z"></path></svg>`,
    qBittorrent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" class="material-service-icon" aria-hidden="true" focusable="false"><path fill="currentColor" d="M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z"></path></svg>`,
    Syncthing: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" class="material-service-icon" aria-hidden="true" focusable="false"><path fill="currentColor" d="M160-160v-80h110l-16-14q-52-46-73-105t-21-119q0-111 66.5-197.5T400-790v84q-72 26-116 88.5T240-478q0 45 17 87.5t53 78.5l10 10v-98h80v240H160Zm400-10v-84q72-26 116-88.5T720-482q0-45-17-87.5T650-648l-10-10v98h-80v-240h240v80H690l16 14q49 49 71.5 106.5T800-482q0 111-66.5 197.5T560-170Z"></path></svg>`,
    "Uptime Kuma": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" class="material-service-icon" aria-hidden="true" focusable="false"><path fill="currentColor" d="M80-600v-120q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v120h-80v-120H160v120H80Zm80 440q-33 0-56.5-23.5T80-240v-120h80v120h640v-120h80v120q0 33-23.5 56.5T800-160H160Zm261-125.5q10-5.5 15-16.5l124-248 44 88q5 11 15 16.5t21 5.5h240v-80H665l-69-138q-5-11-15-15.5t-21-4.5q-11 0-21 4.5T524-658L400-410l-44-88q-5-11-15-16.5t-21-5.5H80v80h215l69 138q5 11 15 16.5t21 5.5q11 0 21-5.5ZM480-480Z"></path></svg>`,
  };

  const apply = () => {
    for (const item of document.querySelectorAll("li.service[data-name]")) {
      const markup = icons[item.dataset.name];
      const icon = item.querySelector(".service-icon");
      if (!markup || !icon) continue;
      if (icon.querySelector(":scope > .material-service-icon")) continue;

      icon.innerHTML = markup;
      const link = icon.closest("a");
      if (link) link.setAttribute("aria-label", `${item.dataset.name} icon`);
    }
  };

  apply();
  const root = document.querySelector("#inner_wrapper") || document.body;
  if (root) new MutationObserver(apply).observe(root, { childList: true, subtree: true });
})();

(() => {
  if (window.__homepageColorPalette) return;
  window.__homepageColorPalette = true;

  const palette = ["slate", "red", "amber", "green", "teal", "blue", "violet", "pink"];
  const allowed = new Set(palette);
  const themeNames = {
    slate: "Slate Koi",
    red: "Red Crabs",
    amber: "Amber Butterflies",
    green: "Green Frogs",
    teal: "Teal Cranes",
    blue: "Blue Jellyfish",
    violet: "Violet Dragonflies",
    pink: "Pink Butterflies",
  };

  const apply = () => {
    const picker = document.querySelector("#color > div > div.absolute");
    const grid = picker?.querySelector(":scope > div > div");
    if (!grid) return;

    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Theme");

    for (const button of grid.querySelectorAll(":scope > button")) {
      const swatch = button.querySelector(":scope > div[title]");
      const name = [...(swatch?.classList || [])]
        .find((className) => className.startsWith("theme-"))
        ?.slice("theme-".length);
      if (!name) continue;

      const selected = swatch.classList.contains("border-2");
      const visible = allowed.has(name) || selected;
      const label = themeNames[name] || name.charAt(0).toUpperCase() + name.slice(1);

      let labelNode = button.querySelector(".theme-swatch-label");
      if (!labelNode) {
        labelNode = document.createElement("span");
        labelNode.className = "theme-swatch-label";
        button.appendChild(labelNode);
      }
      if (labelNode.textContent !== label) labelNode.textContent = label;

      button.classList.toggle("theme-palette-hidden", !visible);
      button.classList.toggle("theme-color-selected", selected);
      button.dataset.colorName = name;
      button.style.order = String(allowed.has(name) ? palette.indexOf(name) : 99);
      button.title = `Theme: ${label}`;
      swatch.title = label;
      button.setAttribute("aria-label", `Theme: ${label}${selected ? " (selected)" : ""}`);

      if (selected) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    }
  };

  apply();
  const root = document.querySelector("#inner_wrapper") || document.body;
  if (root) new MutationObserver(apply).observe(root, { childList: true, subtree: true });

  document.addEventListener(
    "click",
    (event) => {
      if (!event.target.closest?.("#color")) return;
      requestAnimationFrame(apply);
    },
    true,
  );
})();

(() => {
  if (window.__homepageDashboardV2) return;
  window.__homepageDashboardV2 = true;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const CPU_MAX_POINTS = 30;
  const QBT_MAX_POINTS = 30;
  const NOTES_API = "/api/notes";
  const apiHeaders = (extra = {}) => {
    const headers = { ...extra };
    try {
      const token = localStorage.getItem("launchly-api-token");
      if (token) headers["x-launchly-token"] = token;
    } catch {}
    return headers;
  };
  const NOTES_KEY = "homepageNotesV1";
  const cpuHistory = [];
  const downloadHistory = [];
  let searchInput = null;
  let searchEmpty = null;
  let lastUpdated = new Date();
  let notesWidget = null;
  let notesTimer = 0;
  let notesSaving = false;
  let notesQueued = false;
  let notesLoaded = false;
  let notesTouched = false;
  let notesDirty = false;

  const q = (selector, root = document) => root.querySelector(selector);
  const qa = (selector, root = document) => [...root.querySelectorAll(selector)];

  const clockLabel = (date = new Date()) =>
    new Intl.DateTimeFormat(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(date);

  const createSvg = (className) => {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 120 24");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.classList.add(className);
    const area = document.createElementNS(SVG_NS, "path");
    area.classList.add("sparkline-area");
    const line = document.createElementNS(SVG_NS, "path");
    line.classList.add("sparkline-line");
    svg.append(area, line);
    return svg;
  };

  const drawSparkline = (svg, values, options = {}) => {
    if (!svg) return;
    const line = q(".sparkline-line", svg);
    const area = q(".sparkline-area", svg);
    if (!line || !area) return;

    if (!values.length) {
      svg.dataset.empty = "true";
      line.removeAttribute("d");
      area.removeAttribute("d");
      return;
    }

    const width = 120;
    const height = 24;
    const pad = 2;
    const min = options.min ?? Math.min(...values);
    const max = options.max ?? Math.max(...values, 1);
    const span = Math.max(max - min, 1);
    const points = values.length === 1 ? [values[0], values[0]] : values;
    const step = width / Math.max(points.length - 1, 1);
    const coords = points.map((value, index) => {
      const x = index * step;
      const y = height - pad - ((Math.max(min, Math.min(max, value)) - min) / span) * (height - pad * 2);
      return [x, y];
    });
    const d = coords.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
    const first = coords[0];
    const last = coords[coords.length - 1];
    line.setAttribute("d", d);
    area.setAttribute("d", `${d} L${last[0].toFixed(2)},${height} L${first[0].toFixed(2)},${height} Z`);
    svg.dataset.empty = "false";
  };

  const parsePercent = (value) => {
    const match = String(value).match(/-?\d+(?:\.\d+)?/);
    if (!match) return null;
    const parsed = Number.parseFloat(match[0]);
    return Number.isFinite(parsed) ? Math.max(0, Math.min(100, parsed)) : null;
  };

  const parseSpeed = (value) => {
    const match = String(value).match(/([\d.]+)\s*([KMGTP]?i?B)\/s/i);
    if (!match) return 0;
    const amount = Number.parseFloat(match[1]);
    if (!Number.isFinite(amount)) return 0;
    const unit = match[2].toLowerCase();
    const powers = {
      b: 1,
      kb: 1e3,
      mb: 1e6,
      gb: 1e9,
      tb: 1e12,
      kib: 1024,
      mib: 1024 ** 2,
      gib: 1024 ** 3,
      tib: 1024 ** 4,
    };
    return amount * (powers[unit] || 1);
  };

  const serviceCard = (name) => q(`li.service[data-name="${name}"] .service-card`);

  const getServiceHref = (card) => q(".service-title a[href]", card)?.getAttribute("href") || "";

  const ensureToolbar = () => {
    const style = q("#style");
    if (!style) return;
    style.classList.add("dashboard-toolbar");

    if (!q(".last-updated", style)) {
      const status = document.createElement("div");
      status.className = "last-updated";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      status.innerHTML = "<span>Last updated</span><time></time>";
      style.prepend(status);
    }

    const time = q(".last-updated time", style);
    if (time) {
      time.dateTime = lastUpdated.toISOString();
      const label = clockLabel(lastUpdated);
      if (time.textContent !== label) time.textContent = label;
    }

    const colorButton = q("#color > div > button");
    if (colorButton) {
      colorButton.dataset.tooltip = "Change theme";
      colorButton.setAttribute("aria-label", "Change theme");
    }

    const refresh = q("#revalidate");
    if (refresh) {
      refresh.dataset.tooltip = "Refresh data";
      refresh.setAttribute("role", "button");
      refresh.setAttribute("tabindex", "0");
      refresh.setAttribute("aria-label", "Refresh dashboard data");

      if (!refresh.dataset.boundRefresh) {
        refresh.dataset.boundRefresh = "true";
        const stamp = () => {
          lastUpdated = new Date();
          const timeNode = q(".last-updated time");
          if (timeNode) {
            timeNode.dateTime = lastUpdated.toISOString();
            timeNode.textContent = clockLabel(lastUpdated);
          }
        };
        refresh.addEventListener("click", () => window.setTimeout(stamp, 900));
        refresh.addEventListener("keydown", (event) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          refresh.click();
        });
      }
    }
  };

  const ensureServicePanels = () => {
    for (const panel of qa(".services-group > div")) {
      panel.style.setProperty("display", "contents", "important");
    }
  };

  const ensureServiceHitareas = () => {
    for (const item of qa(":is(#layout-groups, #services) li.service[data-name]")) {
      const card = q(".service-card", item);
      const href = card && getServiceHref(card);
      if (!card || !href) continue;

      for (const link of qa(".service-title a", card)) {
        link.setAttribute("tabindex", "-1");
        link.setAttribute("aria-hidden", "true");
      }

      if (q(":scope > .service-hitarea", card)) continue;
      const hitarea = document.createElement("a");
      hitarea.className = "service-hitarea";
      hitarea.href = href;
      hitarea.target = "_blank";
      hitarea.rel = "noreferrer";
      hitarea.setAttribute("aria-label", `Open ${item.dataset.name}`);
      card.appendChild(hitarea);
    }
  };

  const ensureSearch = () => {
    const widgets = q("#widgets-wrap");
    const services = q(":is(#layout-groups, #services)");
    if (!widgets || !services) return;

    let tools = q(".hero-utilities", widgets);
    if (!tools) {
      tools = document.createElement("div");
      tools.className = "hero-utilities";
      tools.innerHTML = `
        <label class="hero-search">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"></path>
          </svg>
          <input type="search" placeholder="Search services" aria-label="Search services" autocomplete="off" spellcheck="false" aria-controls="layout-groups">
          <kbd aria-hidden="true">/</kbd>
        </label>
      `;
      const resourceContainer = qa(":scope > .widget-container", widgets).find((node) =>
        q(".information-widget-resource", node),
      );
      widgets.insertBefore(tools, resourceContainer || widgets.firstChild);
    }

    const resourceContainer = qa(":scope > .widget-container", widgets).find((node) =>
      q(".information-widget-resource", node),
    );
    if (resourceContainer) resourceContainer.classList.add("hero-resources");

    searchInput = q("input", tools);
    if (searchInput && !searchInput.dataset.boundSearch) {
      searchInput.dataset.boundSearch = "true";
      searchInput.addEventListener("input", () => applySearch(searchInput.value));
      searchInput.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          searchInput.value = "";
          applySearch("");
          searchInput.blur();
          return;
        }
        if (event.key !== "Enter") return;
        const first = qa(":is(#layout-groups, #services) li.service:not(.search-hidden) .service-title a[href]")[0];
        if (first) window.open(first.href, "_blank", "noopener,noreferrer");
      });
    }

    if (!q(".search-empty", services)) {
      searchEmpty = document.createElement("div");
      searchEmpty.className = "search-empty";
      searchEmpty.setAttribute("role", "status");
      searchEmpty.hidden = true;
      services.appendChild(searchEmpty);
    } else {
      searchEmpty = q(".search-empty", services);
    }

    if (!window.__homepageSearchShortcut) {
      window.__homepageSearchShortcut = true;
      document.addEventListener("keydown", (event) => {
        const target = event.target;
        const typing =
          target instanceof HTMLElement && (target.matches("input, textarea, select") || target.isContentEditable);
        if (typing) return;
        if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey) {
          event.preventDefault();
          searchInput?.focus();
        }
        if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
          event.preventDefault();
          searchInput?.focus();
        }
      });
    }

    if (searchInput?.value) applySearch(searchInput.value);
  };

  const applySearch = (rawQuery) => {
    const services = q(":is(#layout-groups, #services)");
    if (!services) return;
    const query = rawQuery.trim().toLowerCase();
    let visible = 0;

    for (const item of qa("li.service", services)) {
      const matches = !query || item.innerText.toLowerCase().includes(query);
      item.classList.toggle("search-hidden", !matches);
      if (matches) visible += 1;
    }

    services.classList.toggle("is-searching", Boolean(query));
    if (searchEmpty) {
      searchEmpty.hidden = !query || visible > 0;
      if (query && visible === 0) searchEmpty.textContent = `No services match “${rawQuery.trim()}”.`;
    }
  };

  const addMetaRow = (container, label, value, options = {}) => {
    const row = document.createElement("div");
    row.className = "meta-row";
    const name = document.createElement("span");
    name.className = "meta-label";
    name.textContent = label;
    const data = document.createElement("span");
    data.className = "meta-value";
    data.textContent = value;
    if (options.idle) data.classList.add("is-idle");
    if (options.status) data.dataset.status = options.status;
    if (options.title) data.title = options.title;
    row.append(name, data);
    container.appendChild(row);
  };

  const ensureServiceContent = () => {
    const jellyfin = serviceCard("Jellyfin");
    if (jellyfin) {
      const detail = q(":scope > .flex.flex-col.pb-1", jellyfin);
      if (detail && /no active streams/i.test(detail.textContent)) {
        if (!detail.classList.contains("service-empty-wrap")) {
          detail.classList.add("service-empty-wrap");
          const empty = document.createElement("div");
          empty.className = "service-empty-state";
          empty.textContent = "No active streams";
          detail.replaceChildren(empty);
        }
      }
    }

    const filebrowser = serviceCard("FileBrowser");
    if (filebrowser && !q(".service-meta", filebrowser)) {
      const meta = document.createElement("div");
      meta.className = "service-meta";
      addMetaRow(meta, "Sources", "Your files", { idle: true, title: "FileBrowser sources" });
      addMetaRow(meta, "Access", "Self-hosted", { idle: true, title: "FileBrowser" });
      filebrowser.appendChild(meta);
    }

    const syncthing = serviceCard("Syncthing");
    if (syncthing && !q(".service-meta", syncthing)) {
      const meta = document.createElement("div");
      meta.className = "service-meta";
      addMetaRow(meta, "Folder status", "Idle", { idle: true, title: "Folder status: no recent activity" });
      addMetaRow(meta, "Last sync", "No recent sync", { idle: true, title: "No recent sync data" });
      syncthing.appendChild(meta);
    }

    const qbittorrent = serviceCard("qBittorrent");
    if (qbittorrent && !q(".sparkline-block", qbittorrent)) {
      const block = document.createElement("div");
      block.className = "sparkline-block";
      const head = document.createElement("div");
      head.className = "sparkline-head";
      const label = document.createElement("span");
      label.textContent = "Download speed";
      const current = document.createElement("strong");
      const download = blockByLabel(qbittorrent, "download");
      current.textContent = q(".service-block-value", download || document)?.textContent.trim() || "0 B/s";
      head.append(label, current);
      const svg = createSvg("sparkline-svg");
      block.append(head, svg);
      qbittorrent.appendChild(block);
    }
  };

  const ensureResourceCards = () => {
    const cards = qa(".information-widget-resource");
    const labels = ["CPU", "RAM", "Disk"];
    cards.forEach((card, index) => {
      const label = labels[index] || "Resource";
      card.dataset.resource = label.toLowerCase();
      const topRow = q(":scope > div > div:first-child", card);
      const labelNode = topRow?.lastElementChild;
      if (labelNode) {
        labelNode.classList.add("resource-label");
        if (labelNode.textContent.trim() !== label) labelNode.textContent = label;
      }

      const valueNode = q(".resource-value", card);
      if (valueNode) {
        const aria = `${label}: ${valueNode.textContent.trim()}`;
        if (card.getAttribute("aria-label") !== aria) card.setAttribute("aria-label", aria);
      }

      const inner = q(":scope > div", card);
      if (inner && !q(".resource-sparkline", inner)) {
        const spark = createSvg("resource-sparkline");
        spark.dataset.empty = "true";
        inner.appendChild(spark);
      }
    });
  };

  const blockByLabel = (card, text) => {
    if (!card) return null;
    return qa(".service-block", card).find(
      (block) => q(".service-block-label", block)?.textContent.trim().toLowerCase() === text,
    );
  };

  const applySemanticStatus = () => {
    const uptime = serviceCard("Uptime Kuma");
    if (!uptime) return;

    for (const block of qa(".service-block", uptime)) {
      const label = q(".service-block-label", block)?.textContent.trim().toLowerCase() || "";
      const raw = q(".service-block-value", block)?.textContent.trim() || "";
      let status = "";

      if (label === "sites up") status = Number.parseInt(raw, 10) > 0 ? "good" : "warn";
      else if (label === "sites down") {
        const down = Number.parseInt(raw, 10);
        status = Number.isFinite(down) && down === 0 ? "good" : "bad";
      } else if (label === "uptime") {
        const value = Number.parseFloat(raw);
        status =
          Number.isFinite(value) && value >= 99.5 ? "good" : Number.isFinite(value) && value >= 95 ? "warn" : "bad";
      } else if (label === "avg. response" || label === "avg response") {
        const ms = Number.parseFloat(raw);
        status = Number.isFinite(ms) && ms <= 500 ? "good" : Number.isFinite(ms) && ms <= 1500 ? "warn" : "bad";
      }

      if (status && block.dataset.status !== status) block.dataset.status = status;
      else if (!status && block.dataset.status) delete block.dataset.status;
    }
  };

  const readHistory = () => {
    const cpu = qa(".information-widget-resource")[0];
    const cpuValue = q(".resource-value", cpu || document);
    const cpuSample = parsePercent(cpuValue?.textContent || "");
    if (cpuSample !== null) cpuHistory.push(cpuSample);
    while (cpuHistory.length > CPU_MAX_POINTS) cpuHistory.shift();

    const qbittorrent = serviceCard("qBittorrent");
    const downloadBlock = blockByLabel(qbittorrent, "download");
    const downloadValue = q(".service-block-value", downloadBlock || document);
    downloadHistory.push(parseSpeed(downloadValue?.textContent || "0 B/s"));
    while (downloadHistory.length > QBT_MAX_POINTS) downloadHistory.shift();

    const cpuSpark = q(".information-widget-resource .resource-sparkline", q("#information-widgets"));
    drawSparkline(cpuSpark, cpuHistory, { min: 0, max: 100 });

    const qbtCard = serviceCard("qBittorrent");
    const qbtBlock = q(".sparkline-block", qbtCard);
    const qbtSpark = q(".sparkline-svg", qbtBlock);
    const qbtCurrent = q(".sparkline-head strong", qbtBlock);
    const downloadText = downloadValue?.textContent.trim() || "0 B/s";
    const downloadSpeed = parseSpeed(downloadText);
    const seedBlock = blockByLabel(qbtCard, "seed");
    const activeTransfer =
      downloadSpeed > 0 || (seedBlock && parseSpeed(q(".service-block-value", seedBlock)?.textContent || "0 B/s") > 0);
    if (qbtCurrent) qbtCurrent.textContent = downloadText;
    if (qbtBlock) qbtBlock.style.display = activeTransfer || downloadHistory.some((v) => v > 0) ? "" : "none";
    drawSparkline(qbtSpark, downloadHistory, { min: 0, max: Math.max(...downloadHistory, 1) });
  };

  const notesStoreLocal = (value) => {
    try {
      if (value) localStorage.setItem(NOTES_KEY, value);
      else localStorage.removeItem(NOTES_KEY);
    } catch {}
  };

  const notesWordLabel = (value) => {
    const count = value.trim() ? value.trim().split(/\s+/).length : 0;
    return `${count} ${count === 1 ? "word" : "words"}`;
  };

  const notesStatus = (text, tone = "saved") => {
    const node = notesWidget?.querySelector("[data-notes-status]");
    if (!node) return;
    if (node.textContent !== text) node.textContent = text;
    if (node.dataset.tone !== tone) node.dataset.tone = tone;
  };

  const updateNotesMeta = () => {
    const input = notesWidget?.querySelector("[data-notes-input]");
    const meta = notesWidget?.querySelector("[data-notes-meta]");
    if (!input || !meta) return;
    const label = notesWordLabel(input.value);
    if (meta.textContent !== label) meta.textContent = label;
  };

  const handleNotesInput = () => {
    const input = notesWidget?.querySelector("[data-notes-input]");
    if (!input) return;
    notesTouched = true;
    notesDirty = true;
    notesStoreLocal(input.value);
    updateNotesMeta();
    notesStatus("Writing...", "saving");
    scheduleNotesSave();
  };

  const pasteNotes = async () => {
    const input = notesWidget?.querySelector("[data-notes-input]");
    if (!input || document.body.classList.contains("dashboard-edit")) return;
    try {
      if (!navigator.clipboard?.readText) throw new Error("clipboard unavailable");
      const text = await navigator.clipboard.readText();
      if (!text) {
        notesStatus("Clipboard empty", "offline");
        return;
      }
      const max = Number(input.maxLength) || 20000;
      const focused = document.activeElement === input;
      const start = focused ? (input.selectionStart ?? input.value.length) : input.value.length;
      const end = focused ? (input.selectionEnd ?? start) : start;
      const room = Math.max(0, max - (input.value.length - (end - start)));
      const pasted = text.slice(0, room);
      if (!pasted) {
        notesStatus("Note full", "offline");
        return;
      }
      input.focus();
      if (typeof input.setRangeText === "function") {
        input.setRangeText(pasted, start, end, "end");
      } else {
        input.value = input.value.slice(0, start) + pasted + input.value.slice(end);
        input.selectionStart = input.selectionEnd = start + pasted.length;
      }
      handleNotesInput();
      notesStatus("Pasted", "saved");
    } catch {
      input.focus();
      notesStatus("Press Ctrl+V", "offline");
    }
  };

  const saveNotes = async () => {
    const input = notesWidget?.querySelector("[data-notes-input]");
    if (!input) return;
    const notes = input.value;
    notesStoreLocal(notes);
    if (!notesLoaded) return;
    if (notesSaving) {
      notesQueued = true;
      return;
    }
    notesSaving = true;
    notesStatus("Saving...", "saving");
    try {
      const response = await fetch(NOTES_API, {
        method: "PUT",
        headers: apiHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ notes }),
      });
      if (!response.ok) throw new Error("save failed");
      if (input.value === notes) notesDirty = false;
      notesStatus("Saved", "saved");
    } catch {
      notesStatus("Saved locally", "offline");
    } finally {
      notesSaving = false;
      if (notesQueued) {
        notesQueued = false;
        saveNotes();
      }
    }
  };

  const scheduleNotesSave = () => {
    clearTimeout(notesTimer);
    notesTimer = window.setTimeout(saveNotes, 650);
  };

  const flushNotes = () => {
    const input = notesWidget?.querySelector("[data-notes-input]");
    if (!input || !notesLoaded || !notesDirty) return;
    const notes = input.value;
    notesStoreLocal(notes);
    try {
      fetch(NOTES_API, {
        method: "PUT",
        headers: apiHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ notes }),
        keepalive: true,
      });
    } catch {}
  };

  const loadNotes = async () => {
    const input = notesWidget?.querySelector("[data-notes-input]");
    if (!input) return;
    let local = "";
    try {
      local = localStorage.getItem(NOTES_KEY) || "";
    } catch {}
    let serverNotes = "";
    if (local) {
      input.value = local;
      updateNotesMeta();
    }
    try {
      const response = await fetch(NOTES_API, { cache: "no-store", headers: apiHeaders() });
      if (!response.ok) throw new Error("read failed");
      const data = await response.json();
      serverNotes = typeof data?.notes === "string" ? data.notes : "";
      if (!notesTouched) {
        if (serverNotes || !local) input.value = serverNotes;
        notesStoreLocal(serverNotes);
      }
      notesStatus("Saved", "saved");
    } catch {
      notesStatus(local ? "Saved locally" : "Local only", "offline");
    } finally {
      notesLoaded = true;
      updateNotesMeta();
      if (!notesTouched && local && !serverNotes) scheduleNotesSave();
      if (notesTouched) scheduleNotesSave();
    }
  };

  const ensureNotesWidget = () => {
    let widget = q("#notes-widget");
    if (!widget) {
      widget = document.createElement("section");
      widget.id = "notes-widget";
      widget.className = "notes-widget dashboard-item";
      widget.dataset.layoutId = "notes:main";
      widget.innerHTML = `
        <div class="notes-card">
          <div class="notes-head">
            <div class="notes-heading">
              <span class="notes-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 3h14a2 2 0 0 1 2 2v10l-6 6H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/>
                  <path d="M15 21v-6h6M8 8h8M8 12h5"/>
                </svg>
              </span>
              <div class="notes-heading-text">
                <h3 class="notes-title">Notes</h3>
                <span class="notes-subtitle">write</span>
              </div>
            </div>
            <span class="notes-status" data-notes-status data-tone="saving">Loading...</span>
          </div>
          <textarea class="notes-input" data-notes-input maxlength="20000" placeholder='(¬_¬")' spellcheck="true" aria-label="Notes"></textarea>
          <div class="notes-foot">
            <span class="notes-meta" data-notes-meta>0 words</span>
            <button class="notes-paste" type="button" data-notes-paste aria-label="Paste from clipboard">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M16 4h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1"/>
                <rect x="9" y="2" width="6" height="4" rx="1"/>
              </svg>
              <span>Paste</span>
            </button>
          </div>
        </div>
      `;
      const input = q("[data-notes-input]", widget);
      input.addEventListener("input", handleNotesInput);
      q("[data-notes-paste]", widget)?.addEventListener("click", pasteNotes);
      notesWidget = widget;
      loadNotes();
    } else {
      notesWidget = widget;
    }

    const grid = q("#dashboard-grid");
    const services = q(":is(#layout-groups, #services)");
    if (grid) {
      if (widget.parentElement !== grid) {
        grid.insertBefore(widget, services && services.parentElement === grid ? services : null);
      }
    } else if (services && widget.parentElement !== services.parentElement) {
      services.parentElement.insertBefore(widget, services);
    }
  };

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushNotes();
  });
  window.addEventListener("pagehide", flushNotes);

  const apply = () => {
    ensureServicePanels();
    ensureToolbar();
    ensureSearch();
    ensureServiceHitareas();
    ensureServiceContent();
    ensureResourceCards();
    ensureNotesWidget();
    applySemanticStatus();
  };

  const stampUpdate = () => {
    lastUpdated = new Date();
    const timeNode = q(".last-updated time");
    if (!timeNode) return;
    timeNode.dateTime = lastUpdated.toISOString();
    timeNode.textContent = clockLabel(lastUpdated);
  };

  const autoRefresh = () => {
    if (document.hidden) return;
    if (document.body?.classList.contains("dashboard-edit") || document.body?.classList.contains("dashboard-dragging"))
      return;
    const active = document.activeElement;
    if (active && (active.matches("input, textarea, select") || active.isContentEditable)) return;
    window.dispatchEvent(new Event("focus"));
    window.setTimeout(stampUpdate, 1500);
  };

  window.__homepageAutoRefresh = autoRefresh;

  apply();
  window.setTimeout(readHistory, 1200);
  window.setInterval(readHistory, 12_000);
  window.setInterval(apply, 60_000);
  window.setInterval(autoRefresh, 60_000);

  const root = q("#inner_wrapper") || document.body;
  let scheduled = false;
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      apply();
    });
  };
  new MutationObserver(schedule).observe(root, { childList: true, subtree: true });
})();

(() => {
  if (window.__homepageBootLoader) return;
  window.__homepageBootLoader = true;

  const MIN_MS = 1200;
  const MAX_MS = 5000;
  const started = performance.now();
  let done = false;

  const isReady = () => {
    const cards = document.querySelectorAll(":is(#layout-groups, #services) li.service .service-card").length;
    const values = document.querySelectorAll(
      ":is(#layout-groups, #services) .service-block-value, :is(#layout-groups, #services) .resource-value",
    ).length;
    return cards >= 3 && values >= 3;
  };

  const finish = () => {
    if (done) return;
    const elapsed = performance.now() - started;
    if (!isReady() && elapsed < MAX_MS) return;
    if (elapsed < MIN_MS && isReady()) {
      window.setTimeout(finish, MIN_MS - elapsed);
      return;
    }
    done = true;
    document.documentElement.dataset.bootReady = "true";
  };

  const start = () => {
    const poll = window.setInterval(() => {
      if (!isReady()) return;
      window.clearInterval(poll);
      finish();
    }, 120);
    window.setTimeout(() => {
      window.clearInterval(poll);
      finish();
    }, MAX_MS);
  };

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start, { once: true });
})();

(() => {
  if (window.__homepageAsciiBackground) return;
  window.__homepageAsciiBackground = true;

  window.ASCII_BG_CONFIG = {
    opacity: 0.15,
    speed: 1,
    animals: ["butterflies", "crabs", "cranes", "dragonflies", "frogs", "jellyfish", "koi"],
    animal: "theme",
    density: 0.45,
    maxPerAnimal: 6,
    cell: 12,
    fps: 9,
    trails: false,
  };

  if (!document.querySelector('link[data-ascii-background="true"]')) {
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "/launchly/ascii/ascii-bg.css?v=12";
    stylesheet.dataset.asciiBackground = "true";
    document.head.appendChild(stylesheet);
  }

  if (!document.querySelector('script[data-ascii-background="true"]')) {
    const script = document.createElement("script");
    script.src = "/launchly/ascii/ascii-bg.js?v=12";
    script.defer = true;
    script.dataset.asciiBackground = "true";
    document.head.appendChild(script);
  }
})();

(() => {
  if (window.__homepageDashboardEditLoader) return;
  window.__homepageDashboardEditLoader = true;

  if (!document.querySelector('link[data-dashboard-edit="true"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/launchly/editmode/dashboard-edit.css?v=29";
    link.dataset.dashboardEdit = "true";
    document.head.appendChild(link);
  }

  if (!document.querySelector('script[data-dashboard-edit="true"]')) {
    const script = document.createElement("script");
    script.src = "/launchly/editmode/dashboard-edit.js?v=28";
    script.defer = true;
    script.dataset.dashboardEdit = "true";
    document.head.appendChild(script);
  }
})();

(() => {
  if (window.__launchlyServiceTouches) return;
  window.__launchlyServiceTouches = true;
  const REGISTRY = [
    {
      names: ["Pi-hole", "Pihole"],
      icon: "M480-80 160-200v-280q0-160 160-280 80-60 160-60t160 60q160 120 160 280v280L480-80Zm0-80 240-90v-230q0-120-120-210-60-45-120-45t-120 45q-120 90-120 210v230l240 90Z",
      spark: "blocked %",
      sparkLabel: "Blocked %",
      emptyLabels: ["queries", "blocked"],
      emptyText: "No queries yet",
      status: [["blocked %", "pos-good"]],
    },
    {
      names: ["AdGuard Home", "AdGuard"],
      icon: "M480-80 160-200v-280q0-160 160-280 80-60 160-60t160 60q160 120 160 280v280L480-80Zm0-80 240-90v-230q0-120-120-210-60-45-120-45t-120 45q-120 90-120 210v230l240 90Z",
      spark: "queries",
      sparkLabel: "Queries",
      emptyLabels: ["queries", "blocked"],
      emptyText: "No queries yet",
      status: [],
    },
    {
      names: ["Plex"],
      icon: "M320-200v-560l440 280-440 280Z",
      spark: "active streams",
      sparkLabel: "Active Streams",
      emptyLabels: ["active streams"],
      emptyText: "No active streams",
      status: [["active streams", "pos-good"]],
    },
    {
      names: ["Emby"],
      icon: "M320-200v-560l440 280-440 280Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["movies", "series"],
      emptyText: "Library empty",
      status: [],
    },
    {
      names: ["Sonarr"],
      icon: "M160-160q-33 0-56.5-23.5T80-240v-400q0-33 23.5-56.5T160-720h640q33 0 56.5 23.5T880-640v400q0 33-23.5 56.5T800-160H160Zm0-80h640v-400H160v400Z",
      spark: "queued",
      sparkLabel: "Queued",
      emptyLabels: ["wanted", "queued"],
      emptyText: "Queue empty",
      status: [
        ["wanted", "pos-bad"],
        ["queued", "pos-good"],
      ],
    },
    {
      names: ["Radarr"],
      icon: "M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm80-80h80v-160h-80v160Zm0-240h80v-160h-80v160Zm400 240h80v-160h-80v160Zm0-240h80v-160h-80v160ZM400-240h160v-480H400v480Z",
      spark: "queued",
      sparkLabel: "Queued",
      emptyLabels: ["wanted", "missing", "queued"],
      emptyText: "Queue empty",
      status: [["missing", "pos-bad"]],
    },
    {
      names: ["Prowlarr"],
      icon: "M784-176 576-384q-30 24-68 36t-80 12q-117 0-198.5-81.5T148-616q0-117 81.5-198.5T428-896q117 0 198.5 81.5T708-616q0 42-12 80t-36 68l208 208-84 84ZM428-336q116 0 198-82t82-198q0-116-82-198t-198-82q-116 0-198 82t-82 198q0 116 82 198t198 82Z",
      spark: "queries",
      sparkLabel: "Queries",
      emptyLabels: ["grabs", "queries"],
      emptyText: "No indexer activity",
      status: [
        ["fail grabs", "pos-bad"],
        ["fail queries", "pos-bad"],
      ],
    },
    {
      names: ["Bazarr"],
      icon: "M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm80-160h240v-80H240v80Zm400 0h80v-80h-80v80ZM240-400h160v-80H240v80Zm240 0h240v-80H480v80Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["missing episodes", "missing movies"],
      emptyText: "No missing subtitles",
      status: [
        ["missing episodes", "pos-bad"],
        ["missing movies", "pos-bad"],
      ],
    },
    {
      names: ["Lidarr"],
      icon: "M400-120q-50 0-85-35t-35-85q0-50 35-85t85-35q21 0 39 6.5t33 18.5v-460h280v80H552v360q0 50-35 85t-82 35h-35Zm0-80q17 0 28.5-11.5T440-240q0-17-11.5-28.5T400-280q-17 0-28.5 11.5T360-240q0 17 11.5 28.5T400-200Z",
      spark: "queued",
      sparkLabel: "Queued",
      emptyLabels: ["wanted", "queued"],
      emptyText: "Queue empty",
      status: [["wanted", "pos-bad"]],
    },
    {
      names: ["Portainer"],
      icon: "M480-80 120-280v-400l360-200 360 200v400L480-80Zm0-92 280-156v-304L480-788 200-632v304l280 156Zm-40-68v-280l-200-112v280l200 112Zm80 0 200-112v-280l-200 112v280Z",
      spark: "running",
      sparkLabel: "Running",
      emptyLabels: ["running", "total"],
      emptyText: "No containers",
      status: [
        ["stopped", "pos-bad"],
        ["running", "pos-good"],
      ],
    },
    {
      names: ["Docker"],
      icon: "M480-80 120-280v-400l360-200 360 200v400L480-80Zm0-92 280-156v-304L480-788 200-632v304l280 156Zm-40-68v-280l-200-112v280l200 112Zm80 0 200-112v-280l-200 112v280Z",
      spark: "cpu",
      sparkLabel: "Cpu",
      emptyLabels: [],
      emptyText: null,
      status: [],
    },
    {
      names: ["Nextcloud"],
      icon: "M280-160q-83 0-141.5-58.5T80-360q0-75 48-129t122-66q13-83 76-136.5T480-745q83 0 145 53t76 137q74 12 122 66t48 129q0 83-58.5 141.5T720-160H280Zm0-80h440q50 0 85-35t35-85q0-48-32.5-81.5T725-480h-72l-12-60q-10-52-49-88.5T480-665q-54 0-93 36.5T338-540l-12 60h-72q-50 2-82 35.5T140-360q0 50 35 85t85 35h20Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["files"],
      emptyText: "No files yet",
      status: [],
    },
    {
      names: ["Immich"],
      icon: "M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm80-80h480l-160-200-120 150-80-100-120 150Zm440-320q33 0 56.5-23.5T760-640q0-33-23.5-56.5T680-720q-33 0-56.5 23.5T600-640q0 33 23.5 56.5T680-560Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["photos", "videos"],
      emptyText: "No photos yet",
      status: [],
    },
    {
      names: ["Home Assistant"],
      icon: "M480-120 120-440v-40h80v-320h240v200h80v-200h240v320h80v40L480-120Zm0-108 200-178v-314H520v200H440v-200H280v314l200 178Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: [],
      emptyText: null,
      status: [],
    },
    {
      names: ["Deluge"],
      icon: "M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z",
      spark: "download",
      sparkLabel: "Download",
      emptyLabels: ["leech", "seed"],
      emptyText: "No active torrents",
      status: [],
    },
    {
      names: ["Transmission"],
      icon: "M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z",
      spark: "download",
      sparkLabel: "Download",
      emptyLabels: ["leech", "seed"],
      emptyText: "No active torrents",
      status: [],
    },
    {
      names: ["SABnzbd"],
      icon: "M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z",
      spark: "rate",
      sparkLabel: "Rate",
      emptyLabels: ["queue"],
      emptyText: "Queue empty",
      status: [],
    },
    {
      names: ["NZBGet"],
      icon: "M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z",
      spark: "rate",
      sparkLabel: "Rate",
      emptyLabels: ["remaining"],
      emptyText: "Queue empty",
      status: [],
    },
    {
      names: ["Grafana"],
      icon: "M160-160v-640h80v560h560v80H160Zm160-160v-200h80v200h-80Zm160 0v-320h80v320h-80Zm160 0v-120h80v120h-80Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["dashboards"],
      emptyText: "No dashboards",
      status: [["alerts triggered", "pos-bad"]],
    },
    {
      names: ["Beszel"],
      icon: "M160-160v-640h80v560h560v80H160Zm160-160v-200h80v200h-80Zm160 0v-320h80v320h-80Zm160 0v-120h80v120h-80Z",
      spark: "cpu",
      sparkLabel: "Cpu",
      emptyLabels: [],
      emptyText: null,
      status: [["up", "pos-good"]],
    },
    {
      names: ["Prometheus"],
      icon: "M160-160v-640h80v560h560v80H160Zm160-160v-200h80v200h-80Zm160 0v-320h80v320h-80Zm160 0v-120h80v120h-80Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["total targets"],
      emptyText: "No targets",
      status: [
        ["targets down", "pos-bad"],
        ["targets up", "pos-good"],
      ],
    },
    {
      names: ["Vaultwarden"],
      icon: "M240-80q-33 0-56.5-23.5T160-160v-320q0-33 23.5-56.5T240-560h40v-80q0-83 58.5-141.5T480-840q83 0 141.5 58.5T680-640v80h40q33 0 56.5 23.5T800-480v320q0 33-23.5 56.5T720-80H240Zm240-160q33 0 56.5-23.5T560-320q0-33-23.5-56.5T480-400q-33 0-56.5 23.5T400-320q0 33 23.5 56.5T480-240ZM360-560h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: [],
      emptyText: null,
      status: [],
    },
    {
      names: ["Paperless-ngx", "Paperless"],
      icon: "M240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h320l240 240v480q0 33-23.5 56.5T720-80H240Zm80-80h320v-240h240v320H320Zm0 0v-720h200v200h200v520H320Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["inbox", "total"],
      emptyText: "Inbox zero",
      status: [["inbox", "pos-bad"]],
    },
    {
      names: ["Audiobookshelf"],
      icon: "M240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h480v720H280v80h440v80H240Zm40-160h360v-560H280v560Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["books", "podcasts"],
      emptyText: "Library empty",
      status: [],
    },
    {
      names: ["Calibre-Web", "CalibreWeb"],
      icon: "M240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h480v720H280v80h440v80H240Zm40-160h360v-560H280v560Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["books"],
      emptyText: "Library empty",
      status: [],
    },
    {
      names: ["Kavita"],
      icon: "M240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h480v720H280v80h440v80H240Zm40-160h360v-560H280v560Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["series", "files"],
      emptyText: "Library empty",
      status: [],
    },
    {
      names: ["Tailscale"],
      icon: "M480-440q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM200-80q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35Zm560 0q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM440-480h80v160h-80v-160Zm-160 240-56-56 160-160 56 56-160 160Zm400 0-160-160 56-56 160 160-56 56Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: [],
      emptyText: null,
      status: [],
    },
    {
      names: ["WireGuard", "wg-easy", "WireGuard Easy"],
      icon: "M480-80 160-200v-280q0-160 160-280 80-60 160-60t160 60q160 120 160 280v280L480-80Zm0-80 240-90v-230q0-120-120-210-60-45-120-45t-120 45q-120 90-120 210v230l240 90Z",
      spark: "connected",
      sparkLabel: "Connected",
      emptyLabels: ["connected", "total"],
      emptyText: "No peers connected",
      status: [["connected", "pos-good"]],
    },
    {
      names: ["Nginx Proxy Manager", "NPM"],
      icon: "M480-440q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM200-80q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35Zm560 0q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM440-480h80v160h-80v-160Zm-160 240-56-56 160-160 56 56-160 160Zm400 0-160-160 56-56 160 160-56 56Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["total"],
      emptyText: "No proxy hosts",
      status: [["disabled", "pos-bad"]],
    },
    {
      names: ["Traefik"],
      icon: "M480-440q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM200-80q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35Zm560 0q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM440-480h80v160h-80v-160Zm-160 240-56-56 160-160 56 56-160 160Zm400 0-160-160 56-56 160 160-56 56Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["routers", "services"],
      emptyText: "No routers",
      status: [],
    },
    {
      names: ["Caddy"],
      icon: "M480-440q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM200-80q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35Zm560 0q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM440-480h80v160h-80v-160Zm-160 240-56-56 160-160 56 56-160 160Zm400 0-160-160 56-56 160 160-56 56Z",
      spark: "current requests",
      sparkLabel: "Current Requests",
      emptyLabels: ["upstreams"],
      emptyText: "No upstreams",
      status: [["failed requests", "pos-bad"]],
    },
    {
      names: ["Cloudflared", "Cloudflare Tunnel"],
      icon: "M280-160q-83 0-141.5-58.5T80-360q0-75 48-129t122-66q13-83 76-136.5T480-745q83 0 145 53t76 137q74 12 122 66t48 129q0 83-58.5 141.5T720-160H280Zm0-80h440q50 0 85-35t35-85q0-48-32.5-81.5T725-480h-72l-12-60q-10-52-49-88.5T480-665q-54 0-93 36.5T338-540l-12 60h-72q-50 2-82 35.5T140-360q0 50 35 85t85 35h20Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: [],
      emptyText: null,
      status: [],
    },
    {
      names: ["Gitea"],
      icon: "m320-240-240-240 240-240 56 56-184 184 184 184-56 56Zm320 0-56-56 184-184-184-184 56-56 240 240-240 240Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["repositories"],
      emptyText: "No repositories",
      status: [["issues", "pos-bad"]],
    },
    {
      names: ["GitLab"],
      icon: "m320-240-240-240 240-240 56 56-184 184 184 184-56 56Zm320 0-56-56 184-184-184-184 56-56 240 240-240 240Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["projects"],
      emptyText: "No projects",
      status: [],
    },
    {
      names: ["Jenkins"],
      icon: "M160-520q-33 0-56.5-23.5T80-600v-160q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v160q0 33-23.5 56.5T800-520H160Zm0-80h640v-160H160v160Zm0 480q-33 0-56.5-23.5T80-200v-160q0-33 23.5-56.5T160-440h640q33 0 56.5 23.5T880-360v160q0 33-23.5 56.5T800-120H160Zm0-80h640v-160H160v160Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: [],
      emptyText: null,
      status: [],
    },
    {
      names: ["Drone"],
      icon: "M160-520q-33 0-56.5-23.5T80-600v-160q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v160q0 33-23.5 56.5T800-520H160Zm0-80h640v-160H160v160Zm0 480q-33 0-56.5-23.5T80-200v-160q0-33 23.5-56.5T160-440h640q33 0 56.5 23.5T880-360v160q0 33-23.5 56.5T800-120H160Zm0-80h640v-160H160v160Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: [],
      emptyText: null,
      status: [],
    },
    {
      names: ["TrueNAS"],
      icon: "M160-120q-33 0-56.5-23.5T80-200v-560q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v560q0 33-23.5 56.5T800-120H160Zm80-80h480v-560H240v560Zm160-80h160v-80H400v80Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: [],
      emptyText: null,
      status: [["alerts", "pos-bad"]],
    },
    {
      names: ["Unraid"],
      icon: "M160-120q-33 0-56.5-23.5T80-200v-560q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v560q0 33-23.5 56.5T800-120H160Zm80-80h480v-560H240v560Zm160-80h160v-80H400v80Z",
      spark: "cpu",
      sparkLabel: "Cpu",
      emptyLabels: [],
      emptyText: null,
      status: [],
    },
    {
      names: ["Proxmox", "Proxmox VE"],
      icon: "M160-520q-33 0-56.5-23.5T80-600v-160q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v160q0 33-23.5 56.5T800-520H160Zm0-80h640v-160H160v160Zm0 480q-33 0-56.5-23.5T80-200v-160q0-33 23.5-56.5T160-440h640q33 0 56.5 23.5T880-360v160q0 33-23.5 56.5T800-120H160Zm0-80h640v-160H160v160Z",
      spark: null,
      sparkLabel: null,
      emptyLabels: ["vms", "lxc"],
      emptyText: "No guests",
      status: [],
    },
  ];
  const norm = (s) =>
    String(s || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  const byName = new Map();
  for (const e of REGISTRY) for (const n of e.names) byName.set(norm(n), e);
  const histories = new Map();
  const parseNum = (v) => {
    const m = String(v)
      .replace(/,/g, "")
      .match(/-?\d+(?:\.\d+)?/);
    return m ? Number.parseFloat(m[0]) : null;
  };
  const parseSpeed = (v) => {
    const m = String(v).match(/([\d.]+)\s*([KMGTP]?i?B)\/s/i);
    if (!m) return parseNum(v);
    const p = { b: 1, kb: 1e3, mb: 1e6, gb: 1e9, kib: 1024, mib: 1024 ** 2, gib: 1024 ** 3 };
    return Number.parseFloat(m[1]) * (p[m[2].toLowerCase()] || 1);
  };
  const blocks = (card) =>
    [...card.querySelectorAll(".service-block")].map((b) => ({
      node: b,
      label: b.querySelector(".service-block-label")?.textContent.trim().toLowerCase() || "",
      value: b.querySelector(".service-block-value")?.textContent.trim() || "",
    }));
  const draw = (svg, values) => {
    const line = svg.querySelector(".sparkline-line");
    const area = svg.querySelector(".sparkline-area");
    if (!line || !area || !values.length) return;
    const pts = values.length === 1 ? [values[0], values[0]] : values;
    const max = Math.max(...pts, 1);
    const coords = pts.map((v, i) => [(i * 120) / (pts.length - 1), 22 - (v / max) * 20]);
    const d = coords.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
    line.setAttribute("d", d);
    area.setAttribute("d", `${d} L120,24 L0,24 Z`);
    svg.dataset.empty = "false";
  };
  const apply = () => {
    for (const item of document.querySelectorAll("li.service[data-name]")) {
      const entry = byName.get(norm(item.dataset.name));
      const card = item.querySelector(".service-card");
      if (!entry || !card) continue;
      const icon = item.querySelector(".service-icon");
      if (icon && entry.icon && !icon.querySelector(":scope > .material-service-icon")) {
        icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" class="material-service-icon" aria-hidden="true" focusable="false"><path fill="currentColor" d="${entry.icon}"></path></svg>`;
      }
      const bs = blocks(card);
      if (!bs.length) continue; // widget data absent: icon only, degrade gracefully
      for (const [label, mode] of entry.status || []) {
        const b = bs.find((x) => x.label === label);
        const v = b && parseNum(b.value);
        if (!b || v === null) continue;
        b.node.dataset.status = mode === "pos-bad" ? (v > 0 ? "bad" : "good") : v > 0 ? "good" : "bad";
      }
      if (entry.emptyText && entry.emptyLabels?.length) {
        const vals = entry.emptyLabels.map((l) => bs.find((x) => x.label === l));
        if (vals.every((b) => b && parseNum(b.value) === 0) && !card.querySelector(".service-empty-state")) {
          const empty = document.createElement("div");
          empty.className = "service-empty-state launchly-empty";
          empty.textContent = entry.emptyText;
          card.appendChild(empty);
        }
      }
      if (entry.spark) {
        const b = bs.find((x) => x.label === entry.spark);
        const v = b && parseSpeed(b.value);
        if (b && v !== null) {
          let block = card.querySelector(".sparkline-block.launchly-spark");
          if (!block) {
            block = document.createElement("div");
            block.className = "sparkline-block launchly-spark";
            block.innerHTML = `<div class="sparkline-head"><span></span><strong></strong></div><svg viewBox="0 0 120 24" preserveAspectRatio="none" class="sparkline-svg" aria-hidden="true"><path class="sparkline-area"></path><path class="sparkline-line"></path></svg>`;
            block.querySelector("span").textContent = entry.sparkLabel || entry.spark;
            card.appendChild(block);
          }
          const key = norm(item.dataset.name);
          const hist = histories.get(key) || [];
          if (hist[hist.length - 1] !== v || hist.length < 2) hist.push(v);
          while (hist.length > 30) hist.shift();
          histories.set(key, hist);
          block.querySelector("strong").textContent = b.value;
          draw(block.querySelector("svg"), hist);
        }
      }
    }
  };
  apply();
  setInterval(apply, 12_000);
  const root = document.querySelector("#inner_wrapper") || document.body;
  let scheduled = false;
  new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      apply();
    });
  }).observe(root, { childList: true, subtree: true });
})();
