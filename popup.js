const regionSelect = document.getElementById('regionSelect');
const saveBtn = document.getElementById('saveBtn');
const statusDiv = document.getElementById('status');

chrome.storage.local.get(['spoofIp'], (result) => {
  if (result.spoofIp) {
    regionSelect.value = result.spoofIp;
  }
});

saveBtn.addEventListener('click', async () => {
  const selectedIp = regionSelect.value;
  await chrome.storage.local.set({ spoofIp: selectedIp });

  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [1, 2, 3]
  });

  if (selectedIp) {
    const domains = ['*://*.xboxlive.com/*', '*://*.xbox.com/*', '*://*.gamepass.com/*'];
    const rules = domains.map((domain, index) => ({
      id: index + 1,
      priority: 1,
      action: {
        type: 'modifyHeaders',
        requestHeaders: [
          { header: 'X-Forwarded-For', operation: 'set', value: selectedIp }
        ]
      },
      condition: {
        urlFilter: domain,
        resourceTypes: ['xmlhttprequest', 'main_frame', 'sub_frame']
      }
    }));

    await chrome.declarativeNetRequest.updateDynamicRules({ addRules: rules });
    statusDiv.textContent = 'Region active! Reloading...';
  } else {
    statusDiv.textContent = 'Bypass disabled. Reloading...';
  }

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0] && tabs[0].url && tabs[0].url.includes('xbox.com')) {
      chrome.tabs.reload(tabs[0].id);
    }
  });
});