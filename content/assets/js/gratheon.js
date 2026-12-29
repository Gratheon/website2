(function () {
  function setLatestDownloadLinks() {
    var macLink = document.querySelector('[data-latest-release="mac"]');
    var windowsLink = document.querySelector('[data-latest-release="windows"]');
    var linuxLink = document.querySelector('[data-latest-release="linux"]');
    if (!macLink && !windowsLink && !linuxLink) return;

    var fallbackUrl = 'https://github.com/Gratheon/web-app/releases/latest';
    var keys = {
      mac: 'latestMacArmUrl',
      windows: 'latestWindowsUrl',
      linux: 'latestLinuxUrl'
    };

    function applyCached() {
      try {
        if (macLink && localStorage.getItem(keys.mac)) macLink.href = localStorage.getItem(keys.mac);
        if (windowsLink && localStorage.getItem(keys.windows)) windowsLink.href = localStorage.getItem(keys.windows);
        if (linuxLink && localStorage.getItem(keys.linux)) linuxLink.href = localStorage.getItem(keys.linux);
      } catch (_) {}
    }

    applyCached();

    fetch('https://api.github.com/repos/Gratheon/web-app/releases?per_page=1')
      .then(function (response) {
        if (!response.ok) throw new Error('GitHub API error: ' + response.status);
        return response.json();
      })
      .then(function (data) {
        if (!data || !data.length || !data[0].assets) throw new Error('No release assets found');
        data[0].assets.forEach(function (asset) {
          var name = String(asset.name || '').toLowerCase();
          var url = asset.browser_download_url;
          if (!url) return;
          if (name.endsWith('.dmg') && name.includes('aarch64') && macLink) {
            macLink.href = url;
            try { localStorage.setItem(keys.mac, url); } catch (_) {}
          } else if (name.endsWith('.msi') && windowsLink) {
            windowsLink.href = url;
            try { localStorage.setItem(keys.windows, url); } catch (_) {}
          } else if (name.endsWith('.appimage') && linuxLink) {
            linuxLink.href = url;
            try { localStorage.setItem(keys.linux, url); } catch (_) {}
          }
        });
      })
      .catch(function () {
        if (macLink && macLink.getAttribute('href') === '#') macLink.href = fallbackUrl;
        if (windowsLink && windowsLink.getAttribute('href') === '#') windowsLink.href = fallbackUrl;
        if (linuxLink && linuxLink.getAttribute('href') === '#') linuxLink.href = fallbackUrl;
      });
  }

  function setupPricingBillingToggle() {
    var wrapper = document.querySelector('.pricing-page-wrapper');
    var switchInput = document.querySelector('.billing-switch-input');
    if (!wrapper || !switchInput) return;

    function updateBillingPeriod() {
      // WHY: pricing cards should show exactly one billing period at a time.
      // WHAT: a page-level class lets CSS swap monthly and yearly price groups together.
      var isYearly = switchInput.checked;
      wrapper.classList.toggle('is-yearly', isYearly);
      switchInput.setAttribute('aria-checked', isYearly ? 'true' : 'false');
    }

    updateBillingPeriod();
    switchInput.addEventListener('change', updateBillingPeriod);
  }

  function setupPricingDataLinks() {
    var container = document.querySelector('.pricing-container');
    var plan = container && container.querySelector('.pricing-card.professional');
    var devices = container ? Array.from(container.querySelectorAll('.pricing-device')) : [];
    if (!plan || !devices.length || !window.ResizeObserver) return;

    var svgNamespace = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNamespace, 'svg');
    svg.setAttribute('class', 'pricing-data-links');
    svg.setAttribute('aria-hidden', 'true');
    var links = devices.map(function (device) {
      var paths = ['base', 'flow'].map(function (layer) {
        var path = document.createElementNS(svgNamespace, 'path');
        path.setAttribute('class', 'pricing-data-link-' + layer);
        svg.appendChild(path);
        return path;
      });
      return { device: device, paths: paths };
    });
    container.appendChild(svg);

    function layoutBox(element) {
      return {
        center: element.offsetLeft + element.offsetWidth / 2,
        top: element.offsetTop,
        bottom: element.offsetTop + element.offsetHeight
      };
    }

    function linkPath(startX, startY, busY, endX, endY) {
      var distance = endX - startX;
      if (Math.abs(distance) < 1) return 'M' + startX + ' ' + startY + 'V' + endY;
      var direction = Math.sign(distance);
      var radius = Math.min(16, Math.abs(distance) / 2);
      return 'M' + startX + ' ' + startY +
        'V' + (busY + radius) +
        'Q' + startX + ' ' + busY + ' ' + (startX + direction * radius) + ' ' + busY +
        'H' + (endX - direction * radius) +
        'Q' + endX + ' ' + busY + ' ' + endX + ' ' + (busY - radius) +
        'V' + endY;
    }

    function drawLinks() {
      var planBox = layoutBox(plan);
      var boxes = links.map(function (link) {
        return { paths: link.paths, box: layoutBox(link.device) };
      });
      var stacked = boxes.length > 1 && boxes[1].box.top >= boxes[0].box.bottom;
      var ordered = stacked ? boxes : boxes.slice().sort(function (a, b) {
        return a.box.center - b.box.center;
      });
      var farthest = Math.max.apply(null, boxes.map(function (item) {
        return Math.abs(item.box.center - planBox.center);
      }));

      ordered.forEach(function (item, index) {
        var box = item.box;
        var isFarthest = Math.abs(box.center - planBox.center) === farthest;
        var target = stacked && index > 0 ? ordered[index - 1].box : planBox;
        var endX = stacked ? target.center : planBox.center + (index - (ordered.length - 1) / 2) * 32;
        var busY = box.top - (isFarthest ? 52 : 28);
        var definition = linkPath(box.center, box.top + 8, busY, endX, target.bottom - 8);
        item.paths.forEach(function (path) { path.setAttribute('d', definition); });
      });
    }

    var observer = new ResizeObserver(drawLinks);
    [container, plan].concat(devices).forEach(function (element) { observer.observe(element); });
    drawLinks();
  }

  document.addEventListener('DOMContentLoaded', function () {
    setLatestDownloadLinks();
    setupPricingBillingToggle();
    setupPricingDataLinks();
  });
})();
